import { expect, test } from "bun:test"
import { readFileSync, readdirSync } from "node:fs"
import { CalendarDate } from "@internationalized/date"
import { tableFeatures, useTable } from "@tanstack/vue-table"
import postcss from "postcss"
import { createSSRApp, defineComponent, h, resolveComponent } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"
import ShadcnVue from "@icecreamqaq/shadcn/plugin"
import manifest from "../package.json"

// Public entry points for the registry components listed in the README.
const registry = `accordion alert alert-dialog aspect-ratio attachment avatar badge breadcrumb bubble
button button-group calendar card carousel chart checkbox code-block collapsible combobox command
config-provider context-menu dialog drawer dropdown-menu empty field form hover-card image-viewer input input-otp item
kbd label marker menubar message message-scroller native-select navigation-menu number-field pagination
pin-input popover progress questionnaire radio-group range-calendar resizable scroll-area select separator
sheet sidebar skeleton slider sonner spinner stepper switch table tabs tags-input textarea toggle
toggle-group tooltip tour trace upload watermark`.split(/\s+/)

test("all component groups ship with working JavaScript and type entries", async () => {
  const toastRootNames = new Map([
    ["Toaster", "ToastToaster"], ["SToaster", "SToastToaster"], ["toast", "legacyToast"],
  ])
  const groups = [...registry, "checkbox-group", "menu", "data-table", "date-picker", "toast", "typography"].sort()
  expect(readdirSync("dist/components").sort()).toEqual(groups.map(name => name + ".js").sort())
  for (const group of groups) {
    const entry = await import(`@icecreamqaq/shadcn/${group}`)
    expect(Object.keys(entry).length).toBeGreaterThan(0)
    expect(readFileSync(`dist/types/components/${group}/index.d.ts`, "utf8")).toContain("export")
    for (const [name, value] of Object.entries(entry)) {
      const rootName = group === "toast" ? toastRootNames.get(name) ?? name : name
      expect(ui[rootName as keyof typeof ui]).toBe(value)
    }
  }
})

test("the plugin registers every public component under S names in a single app", async () => {
  const hostInput = defineComponent({ render: () => h("input") })
  const originals = Object.entries(ui).filter(([name]) => /^[A-Z][a-z]/.test(name))
  const app = createSSRApp({
    setup() {
      for (const [name, component] of originals) {
        const canonical = "S" + name.replace("OTP", "Otp")
        const kebab = canonical.replace(/\B([A-Z])/g, "-$1").toLowerCase()
        expect(resolveComponent(kebab)).toBe(component)
      }
      return () => null
    },
  })
  app.component("Input", hostInput)
  app.use(ShadcnVue)
  expect(ShadcnVue).toBe(ui.default)
  expect(app.component("Input")).toBe(hostInput)
  expect(createSSRApp({}).component("SInput")).toBeUndefined()
  expect(originals).toHaveLength(128)
  for (const [name, component] of originals) {
    expect(app.component("S" + name)).toBe(component)
    expect(app.component("S" + name.replace("OTP", "Otp"))).toBe(component)
  }
  expect(Object.keys(app._context.components).every(name => name === "Input" || /^S[A-Z]/.test(name))).toBe(true)
  expect(ui.SInput.name).toBe("SInput")
  expect(ui.SInputOtp.name).toBe("SInputOtp")
  await renderToString(app)
})

test("the plain code-block module keeps Shiki's language loaders separate", async () => {
  expect(readFileSync("dist/components/code-block.js", "utf8")).not.toContain("shiki/")
  const code = await import("@icecreamqaq/shadcn/code-block")
  expect(code.highlightCode).toBe(ui.highlightCode)
  const lines = await code.highlightCode("const n = 1", "ts")
  expect(lines?.[0].map(token => token.content).join("")).toBe("const n = 1")
  expect(lines?.[0].some(token => token.htmlStyle?.["--shiki-light"])).toBe(true)
})

test("local and global registrations resolve PascalCase and kebab-case in Vue templates", async () => {
  const template = '<div><SInput model-value="first" /><s-input model-value="second" /></div>'
  const local = createSSRApp({ components: { SInput: ui.SInput }, template })
  const global = createSSRApp({ template }).use(ShadcnVue)
  for (const app of [local, global]) {
    const html = await renderToString(app)
    expect(html.match(/data-slot="input"/g)).toHaveLength(2)
    expect(html).toContain('value="first"')
    expect(html).toContain('value="second"')
  }
})

test("WebStorm indexes the plugin's registered names and public template members", async () => {
  const webTypes = await Bun.file(manifest.exports["./web-types.json"]).json()
  expect(webTypes).toMatchObject({ name: manifest.name, version: manifest.version, framework: "vue" })
  const components: { name: string; source: { symbol: string } }[] = webTypes.contributions.html["vue-components"]
  const app = createSSRApp({}).use(ShadcnVue)
  const registered = Object.keys(app._context.components).sort()
  expect(components.map(component => component.name).sort()).toEqual(registered)
  for (const { name, source } of components) expect(source.symbol).toBe(name)

  // A package-wide Web Types contribution makes local components appear global.
  expect(manifest).not.toHaveProperty("web-types")
  const entry = await Bun.file(manifest.types).text()
  const candidates = [...entry.matchAll(/^export declare const (\w+):/gm)].map(match => match[1])
  expect(candidates.sort()).toEqual(registered)
  const plugin = await Bun.file(manifest.exports["./plugin"].types).text()
  const globals = [...plugin.matchAll(/^\s+(\w+): typeof import\("[^"]+"\)\["(\w+)"\]/gm)]
  expect(globals.map(match => match[1]).sort()).toEqual(registered)
  for (const [, name, binding] of globals) expect(binding).toBe(name)

  expect(components.find(component => component.name === "SInput")).toMatchObject({
    props: expect.arrayContaining([expect.objectContaining({ name: "modelValue" })]),
    js: { events: expect.arrayContaining([{ name: "update:modelValue" }]) },
    slots: expect.arrayContaining([{ name: "prefix" }]),
  })
  expect(components.find(component => component.name === "SOption")).toMatchObject({
    props: expect.arrayContaining([expect.objectContaining({ name: "value", required: true })]),
  })
  for (const name of ["SButton", "SSidebarTrigger", "SCodeBlockCopyButton"]) {
    expect(components.find(component => component.name === name)).toMatchObject({
      props: expect.arrayContaining(["type", "aria-label", "title"].map(name => ({ name, required: false }))),
      js: { events: expect.arrayContaining([{ name: "click" }]) },
    })
  }
  for (const name of ["SSelect", "SCombobox"]) {
    expect(components.find(component => component.name === name)).toMatchObject({
      props: expect.arrayContaining(["id", "title", "aria-label", "ariaLabel", "aria-describedby"].map(name => ({ name, required: false }))),
      js: { events: expect.arrayContaining([{ name: "focus" }, { name: "blur" }]) },
    })
  }
  for (const name of ["SProgress", "SPagination", "STabs"]) {
    expect(components.find(component => component.name === name)).toMatchObject({
      props: expect.arrayContaining([{ name: "aria-label", required: false }]),
    })
  }
})

test("class merging recognises prefixed variants and preserves host classes", async () => {
  expect(ui.cn("sv:px-2 sv:hover:px-2 host px-2", ["sv:px-4", { "sv:hover:px-4": true }]))
    .toBe("host px-2 sv:px-4 sv:hover:px-4")
  const html = await renderToString(createSSRApp(() => h(ui.Button, { size: "sm", class: "sv:h-10 example" }, () => "Save")))
  expect(html).toContain("data-sv-ui")
  expect(html).toContain("sv:h-10 example")
  expect(html).not.toContain("sv:h-8")
})

test("the stylesheet scopes base rules, properties, keyframes and third-party selectors", () => {
  const css = readFileSync("dist/style.css", "utf8")
  const root = postcss.parse(css)
  root.walkAtRules("keyframes", frame => { expect(frame.params).toStartWith("sv-") })
  root.walkAtRules("property", prop => { expect(prop.params).toStartWith("--sv-") })
  expect(css).not.toContain("--tw-")
  expect(css).toContain("--sv-primary")
  root.walkRules(rule => {
    if (rule.parent?.type === "atrule" && rule.parent.name === "keyframes") return
    for (const selector of rule.selectors) {
      if (selector === ":root" || selector === ":host") {
        rule.walkDecls(decl => { expect(decl.prop).toStartWith("--sv-") })
      } else {
        expect(selector).toMatch(/data-sv-ui|\.sv(?:-|\\:)/)
      }
    }
  })
})

test("documented compositions render real values during SSR", async () => {
  const app = defineComponent({
    setup() {
      const table = useTable({
        features: tableFeatures({}),
        data: [{ name: "Ada" }],
        columns: [{ accessorKey: "name", header: "Name" }],
      })
      return () => h("main", [
        h(ui.DatePicker, { modelValue: new CalendarDate(2026, 2, 3), locale: "en-US" }),
        h(ui.DataTable, { table }),
        h(ui.Typography, { variant: "h2" }, () => "Schedule"),
      ])
    },
  })
  const html = await renderToString(createSSRApp(app))
  for (const value of ["February 3, 2026", "Name", "Ada", "<h2", "Schedule"]) expect(html).toContain(value)
})

test("the attachment preview trigger renders a native button", async () => {
  const html = await renderToString(createSSRApp(() => h(ui.SAttachment, { previewable: true, previewProps: { "aria-label": "预览附件" } })))
  expect(html).toMatch(/<button\b[^>]*aria-label="预览附件"[^>]*>/)
  expect(html).toContain('data-slot="attachment-trigger"')
})
