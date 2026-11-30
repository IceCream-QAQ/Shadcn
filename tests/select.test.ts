import { expect, test } from "bun:test"
import { Comment, createSSRApp, defineComponent, Fragment, h, type Component, type FunctionalComponent, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as select from "@icecreamqaq/shadcn/select"
import type { DisplayAble } from "@icecreamqaq/shadcn"
import { SOption, SOptionGroup, SSelect } from "@icecreamqaq/shadcn/select"

test("Select exposes only the root and its two option declarations", () => {
  expect(Object.keys(select).sort()).toEqual(["Option", "OptionGroup", "SOption", "SOptionGroup", "SSelect", "Select"])
})

test("declarative option labels use the named slot, shorthand, then property during SSR", async () => {
  let overriddenCalls = 0
  const overridden = async () => { overriddenCalls++; return "unused property" }
  const app = createSSRApp(() => h(SSelect, { multiple: true, modelValue: [0, "short", "raw", "fallback"] }, () => [
    h(SOption, { value: 0, label: overridden }, {
      label: ({ value }: { value: number }) => [h("b", String(value)), h("small", " units")],
      default: () => "unused default",
    }),
    h(SOptionGroup, null, {
      label: () => h("strong", "Group heading"),
      default: () => [
        h(SOption, { value: "short", label: overridden }, {
          label: () => h(Fragment, null, [h(Comment), " "]),
          default: ({ value }: { value: string }) => h("i", value),
        }),
        h(SOption, { value: "raw" }, ["Raw ", h("em", "body")]),
        h(SOption, { value: "fallback", label: async () => "Property fallback" }, { label: () => [] }),
      ],
    }),
  ]))
  const html = await renderToString(app)
  for (const part of ["<b>0</b><small> units</small>", "<i>short</i>", "Raw <em>body</em>", "Property fallback"])
    expect(html).toContain(part)
  expect(html).not.toContain("unused default")
  expect(overriddenCalls).toBe(0)
})

test("selected labels render strings, components, VNodes and VNode arrays in all four ValueAble forms during SSR", async () => {
  const component: Component = defineComponent({ render: () => h("strong", "Component") })
  const node = h("em", "VNode")
  const nodes = [h("i", "City"), h("small", "Code")]
  const labels: DisplayAble[] = [
    "Text", () => "Text", Promise.resolve("Text"), async () => "Text",
    component, () => component, Promise.resolve(component), async () => component,
    node, () => node, Promise.resolve(node), async () => node,
    nodes, () => nodes, Promise.resolve(nodes), async () => nodes,
  ]
  const values = labels.map((_, i) => i)
  for (const declared of [true, false]) {
    const options = labels.map((label, value) => ({ label, value }))
    const app = createSSRApp(() => h(SSelect, {
      multiple: true, modelValue: values, ariaLabel: "Types", placeholder: "Choose",
      options: declared ? undefined : [{ label: "Group", options }],
    }, declared ? () => h(SOptionGroup, { label: "Group" }, () => h(Fragment, null, options.map(option => h(SOption, option)))) : undefined))
    const html = await renderToString(app)
    expect(html).toMatch(/<button\b[^>]*aria-label="Types"/)
    expect(html.match(/<strong>Component<\/strong>/g)).toHaveLength(4)
    expect(html.match(/<em>VNode<\/em>/g)).toHaveLength(4)
    expect(html.match(/<i>City<\/i><small>Code<\/small>/g)).toHaveLength(4)
    expect(html.match(/Text/g)).toHaveLength(4)
    expect(html).not.toContain("[object ")
  }
})

test("single selection preserves arbitrary values, including single arrays and falsy values", async () => {
  const values = [false, 0, "", null, Symbol("id"), [1, 2], () => 3, { id: 1 }, 12n]
  const app = createSSRApp(() => h("main", values.map((value, i) =>
    h(SSelect, { modelValue: value, placeholder: "Empty" }, () => h(SOption, { value, label: "Option-" + i })))))
  const html = await renderToString(app)
  for (const i of values.keys()) expect(html).toContain("Option-" + i)
  expect(html).not.toContain(">Empty<")
  const by = await renderToString(createSSRApp(() => h(SSelect, { modelValue: { id: 1 }, by: "id" },
    () => h(SOption, { label: "Same ID", value: { id: 1 } }))))
  expect(by).toContain("Same ID")
})

test("invalid direct children and nested groups are skipped without mounting their descendants", async () => {
  let mounts = 0
  const Foreign = defineComponent({ setup: () => { mounts++; return () => h("div", "Foreign content") } })
  const option = () => h(SOption, { value: "hidden", label: "Hidden" })
  const children = (): VNode[] => [
    h("div", [option()]), h(Foreign),
    h(SOptionGroup, null, {
      label: option,
      default: () => [h(SOptionGroup, { label: "Inner" }, option), h("section", [option()])],
    }),
  ]
  const warnings: string[] = []
  const app = createSSRApp(() => h(SSelect, { defaultValue: "hidden", placeholder: "Choose an option" }, children))
  app.config.warnHandler = message => { warnings.push(message) }
  const html = await renderToString(app)
  expect(mounts).toBe(0)
  expect(html).toContain("Choose an option")
  expect(html).not.toContain("Hidden")
  expect(warnings.some(w => w.includes("<s-select> only accepts"))).toBe(true)
  expect(warnings.some(w => w.includes("<s-option-group> only accepts"))).toBe(true)
})

test("functional component labels retain Vue's render context and async getters are shared", async () => {
  const Label: FunctionalComponent = (_props, { attrs }) => h("b", attrs.title ?? "Functional label")
  let calls = 0
  const load = async () => { calls++; return Label }
  const html = await renderToString(createSSRApp(() => h(SSelect, { multiple: true, modelValue: [1, 2, 3],
    options: [{ value: 1, label: Label }, { value: 2, label: load }, { value: 3, label: load }] })))
  expect(html.match(/<b>Functional label<\/b>/g)).toHaveLength(3)
  expect(calls).toBe(1)
})

test("opaque option values match by identity and ordinary object values retain structural matching", async () => {
  const first = Promise.resolve("first"), second = Promise.resolve("second")
  const options = [{ value: first, label: "First promise" }, { value: second, label: "Second promise" },
    { value: { id: 0 }, label: "Object zero" }]
  const html = await renderToString(createSSRApp(() => h(SSelect, { multiple: true, modelValue: [second, { id: 0 }], options })))
  expect(html).toContain("Second promise")
  expect(html).toContain("Object zero")
  expect(html).not.toContain("First promise")
})
