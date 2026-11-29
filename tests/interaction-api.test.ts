import { expect, test } from "bun:test"
import { createSSRApp, defineComponent, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"

test("each writable public model declares its initial-value counterpart", () => {
  const derived = new Set(["SDrawer.openComplete", "SRangeCalendar.validModelValue", "SRangeCalendar.startValue", "SQuestionnaireItem.status"])
  for (const [name, component] of Object.entries(ui)) {
    if (!/^S[A-Z]/.test(name) || !("emits" in Object(component))) continue
    const { props, emits } = component as { props?: Record<string, unknown>; emits: string[] | Record<string, unknown> }
    for (const event of Array.isArray(emits) ? emits : Object.keys(emits ?? {})) {
      if (!event.startsWith("update:")) continue
      const key = event.slice(7)
      if (derived.has(name + "." + key)) continue
      const initial = key === "modelValue" ? "defaultValue" : "default" + key[0].toUpperCase() + key.slice(1)
      expect(Object.hasOwn(props ?? {}, key), name + "." + key).toBe(true)
      expect(Object.hasOwn(props ?? {}, initial), name + "." + initial).toBe(true)
    }
  }
})

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("data columns and conditional declarative columns render in order during SSR", async () => {
  const columns: ui.TableColumnOptions<{ id: number; name: string }>[] = [
    { prop: "id", label: "ID", renderCell: ({ row }) => h("code", String(row.id)) },
  ]
  const html = await render(() => h(ui.STable, { data: [{ id: 7, name: "Ada" }], columns, rowKey: "id" }, {
    default: () => h(Fragment, null, [h(ui.STableColumn, { prop: "name", label: "Name" }, {
      default: ({ row }: { row: { name: string } }) => h("b", row.name),
    })]),
  }))
  expect(html).toContain("<code>7</code>")
  expect(html).toContain("<b>Ada</b>")
  expect(html.indexOf(">ID<")).toBeLessThan(html.indexOf(">Name<"))
})

test("registered components, VNodes, functions and slots render as Vue nodes", async () => {
  const Title = defineComponent({ props: { text: String }, setup: props => () => h("i", props.text) })
  const node = h("strong", "Saved")
  const html = await render(() => h("main", [
    h(ui.SAlert, { title: { component: Title, props: { text: "Registered" } }, description: node }),
    h(ui.SAlert, { title: () => h("u", "Callback") }),
    h(ui.SAlert, { title: "Fallback" }, { title: () => h("em", "Slot") }),
    h(ui.SEmpty, { title: node }),
  ]))
  for (const fragment of ["<i>Registered</i>", "<strong>Saved</strong>", "<u>Callback</u>", "<em>Slot</em>"]) expect(html).toContain(fragment)
  expect(html).not.toContain("Fallback")
  expect(html).not.toContain("[object Object]")
  const registered = createSSRApp(() => h(ui.SEmpty, { action: { component: "TestCaption", props: { text: "Global registration" } } }))
  registered.component("TestCaption", Title)
  expect(await renderToString(registered)).toContain("<i>Global registration</i>")
})

test("grouped selects and nested table columns support both registration styles", async () => {
  const options: ui.SelectEntry[] = [{ label: "Regions", options: [{ value: 0, label: "North" }] }]
  const columns: ui.TableColumnOptions<{ id: number; name: string }>[] = [
    { label: "Details", children: [{ prop: "id", label: "ID" }, { prop: "name", label: "Name" }] },
  ]
  const html = await render(() => h("main", [
    h(ui.SSelect, { defaultValue: 0, options }),
    h(ui.SNativeSelect, { defaultValue: 0, options }),
    h(ui.STable, { data: [], columns }, () => h(ui.STableColumn, { label: "Other" }, {
      columns: () => h(ui.STableColumn, { prop: "name", label: "Alias" }),
    })),
  ]))
  for (const expected of ["North", '<optgroup label="Regions"', 'scope="colgroup" colspan="2"', "Alias", 'colspan="3"']) expect(html).toContain(expected)
})

test("Select and Menu show initial data during SSR and preserve numeric zero", async () => {
  const html = await render(() => h("main", [
    h(ui.SSelect, { options: [{ label: "Zero", value: 0 }], defaultValue: 0 }),
    h(ui.SMenu, { modelValue: 0, defaultExpandedKeys: ["parent"], options: [{ key: "parent", label: "Parent", children: [{ key: 0, label: "Leaf" }] }] }),
    h(ui.SMenu, { defaultValue: "child" }, () => [h(ui.SSubMenu, { value: "group", label: "Group" }, () =>
      h(ui.SMenuItem, { value: "child" }, () => "Declared"))]),
  ]))
  for (const fragment of ["Zero", "Leaf", "Declared", 'aria-expanded="true"', 'aria-current="page"']) expect(html).toContain(fragment)
})
