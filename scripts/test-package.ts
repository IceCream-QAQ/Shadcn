import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { appendFile, copyFile, cp, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { $ } from "bun"
import tailwind from "@tailwindcss/postcss"
import { chromium } from "playwright-core"
import postcss from "postcss"
import manifest from "../package.json"
import { testInteractions } from "./test-interactions"
import { checkMediaControls } from "./test-media-components"
import { checkCoreCapabilities } from "./test-core-capabilities"
import { checkRemainingApi } from "./test-remaining-api"
import { checkLocalization } from "./test-localization"
import { checkPresetRendering } from "./test-preset-rendering"
import { checkButtonAndOverlayControls } from "./test-button-and-overlay-controls"
import { checkTypedControls } from "./test-typed-controls"

const consumer = await mkdtemp(join(tmpdir(), "shadcn-vue-consumer-"))
const archive = `${manifest.name.replace(/^@/, "").replace("/", "-")}-${manifest.version}.tgz`

async function installConsumer() {
  await cp("examples/consumer", consumer, { recursive: true })
  await copyFile(archive, join(consumer, archive))
  const devDependencies: Record<string, string> = {}
  for (const name of ["vite", "@vitejs/plugin-vue", "typescript", "vue-tsc", "@types/web-bluetooth"])
    devDependencies[name] = (await Bun.file(`node_modules/${name}/package.json`).json()).version
  await writeFile(join(consumer, "package.json"), JSON.stringify({
    name: "independent-vue-consumer", private: true, type: "module",
    dependencies: { [manifest.name]: "file:./" + archive, vue: (await Bun.file("node_modules/vue/package.json").json()).version },
    devDependencies,
  }))
  await $`bun install`.cwd(consumer).quiet()
  const installed = join(consumer, "node_modules", manifest.name)
  const installedManifest = await Bun.file(join(installed, "package.json")).json()
  assert.equal(installedManifest.name, manifest.name)
  assert.equal(installedManifest.version, manifest.version)
  assert(await Bun.file(join(installed, installedManifest.exports["./web-types.json"])).exists(), "the package must include its WebStorm index")
  assert(!existsSync(join(installed, "src")), "the consumer should only receive published files")
  assert(!existsSync(join(consumer, "node_modules/tailwindcss")), "standalone consumers need no Tailwind compiler")
  await copyFile("tests/fixtures/GlobalInputs.vue", join(consumer, "GlobalInputs.vue"))
  await copyFile("tests/fixtures/PresetControls.vue", join(consumer, "PresetControls.vue"))
  await copyFile("tests/fixtures/InteractionModes.vue", join(consumer, "InteractionModes.vue"))
  await copyFile("tests/fixtures/PresentationControls.vue", join(consumer, "PresentationControls.vue"))
  await copyFile("tests/fixtures/SlotLayouts.vue", join(consumer, "SlotLayouts.vue"))
  await copyFile("tests/fixtures/SelectOptions.vue", join(consumer, "SelectOptions.vue"))
  await copyFile("tests/fixtures/CollectionLayouts.vue", join(consumer, "CollectionLayouts.vue"))
  await copyFile("tests/fixtures/CompactComponents.vue", join(consumer, "CompactComponents.vue"))
  await copyFile("tests/fixtures/MediaControls.vue", join(consumer, "MediaControls.vue"))
  await copyFile("tests/fixtures/CoreCapabilities.vue", join(consumer, "CoreCapabilities.vue"))
  await copyFile("tests/fixtures/RemainingApi.vue", join(consumer, "RemainingApi.vue"))
  await copyFile("tests/fixtures/LocaleControls.vue", join(consumer, "LocaleControls.vue"))
  await copyFile("tests/fixtures/ButtonAndOverlayControls.vue", join(consumer, "ButtonAndOverlayControls.vue"))
  await copyFile("tests/fixtures/TypedControls.vue", join(consumer, "TypedControls.vue"))
  await copyFile("tests/fixtures/downloaded-theme.json", join(consumer, "saved-theme.json"))
  await writeFile(join(consumer, "optional-theme.ts"), [
    'import "@icecreamqaq/shadcn/themes.css"',
    'import { applyThemePreset, createThemePreset } from "@icecreamqaq/shadcn/themes"',
    'import savedTheme from "./saved-theme.json"',
    'applyThemePreset(location.search === "?new-york" ? createThemePreset("new-york") : savedTheme)',
  ].join("\n"))
  await appendFile(join(consumer, "main.ts"), [
    '', 'import { ref } from "vue"', 'import ShadcnVue from "@icecreamqaq/shadcn/plugin"', 'import GlobalInputs from "./GlobalInputs.vue"',
    'if (location.search === "?theme" || location.search === "?new-york") void import("./optional-theme")',
    'const probe = document.createElement("section")', 'document.body.append(probe)',
    'createApp(GlobalInputs).use(ShadcnVue).mount(probe)', '',
    'if (location.search === "?presets") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./PresetControls.vue").then(({ default: Demo }) => createApp(Demo).use(ShadcnVue).mount(section))',
    '}',
    'if (location.search === "?interactions") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./InteractionModes.vue").then(({ default: Demo }) => createApp(Demo).use(ShadcnVue).mount(section))',
    '}',
    'if (location.search === "?media-controls") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./MediaControls.vue").then(({ default: Demo }) => createApp(Demo).mount(section))',
    '}',
    'if (location.search === "?core-capabilities") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./CoreCapabilities.vue").then(({ default: Demo }) => createApp(Demo).mount(section))',
    '}',
    'if (location.search === "?remaining-api") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./RemainingApi.vue").then(({ default: Demo }) => createApp(Demo).mount(section))',
    '}',
    'if (location.search === "?locale") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  const locale = ref("zh-CN")',
    '  void import("./LocaleControls.vue").then(({ default: Demo }) => createApp(Demo).provide("fixture-language", locale).use(ShadcnVue, { locale }).mount(section))',
    '}',
    'if (location.search === "?button-overlays") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./ButtonAndOverlayControls.vue").then(({ default: Demo }) => createApp(Demo).mount(section))',
    '}',
    'if (location.search === "?typed-controls") {',
    '  const section = document.body.appendChild(document.createElement("section"))',
    '  void import("./TypedControls.vue").then(({ default: Demo }) => createApp(Demo).mount(section))',
    '}',
  ].join("\n"))
  await writeFile(join(consumer, "contract.test.ts"), [
    'import type { GlobalComponents } from "vue"',
    'import type { Component, VNode } from "vue"',
    'import type {} from "@icecreamqaq/shadcn/plugin"',
    'import { SButton, SChartContainer, SInput, STextarea, Button, type ButtonVariants, type DisplayAble, type ValueAble } from "@icecreamqaq/shadcn"',
    'import { SButton as SubpathButton } from "@icecreamqaq/shadcn/button"',
    'import { SRadioButton, SRadioGroup } from "@icecreamqaq/shadcn/radio-group"',
    'import { SCheckboxButton, SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"',
    'import { SCheckboxGroup as CheckboxFamilyGroup } from "@icecreamqaq/shadcn/checkbox"',
    'import type { OptionLabel, SOption, SOptionGroup } from "@icecreamqaq/shadcn/select"',
    'import { enUS, type LocalePack, type LocalePackInput, type ShadcnOptions } from "@icecreamqaq/shadcn/config-provider"',
    'const partial: LocalePackInput = { name: "fr-FR", messages: { total: count => count, cancel: null }, reka: { paginationPage: ({ page }) => String(page) } }',
    'const language: ShadcnOptions = { locale: () => partial }',
    'const complete: LocalePack = enUS',
    'const total: string = complete.messages.total("1")',
    '// @ts-expect-error Supplied entries must still match their message signatures.',
    'const badLocale: LocalePackInput = { name: "fr-FR", messages: { total: "Total" } }',
    'type Assert<T extends true> = T',
    'type PrivateLayouts = "SAttachmentTrigger" | "SCardFooter" | "SFormControl" | "SPinInputSlot" | "SMessageScrollerViewport" | "SInputGroup"',
    'type ClosedGlobalSurface = Assert<Extract<PrivateLayouts, keyof GlobalComponents> extends never ? true : false>',
    'type ClosedRootSurface = Assert<Extract<PrivateLayouts, keyof typeof import("@icecreamqaq/shadcn")> extends never ? true : false>',
    'type ClosedFieldSurface = Assert<"SFieldError" extends keyof typeof import("@icecreamqaq/shadcn/field") ? false : true>',
    'const values: ValueAble<number>[] = [1, () => 2, Promise.resolve(3), async () => 4]',
    '// @ts-expect-error An async factory must resolve to the requested value type.',
    'const wrongValue: ValueAble<number> = async () => "four"',
    'const choice: InstanceType<typeof SOption>["$props"] = { label: async () => "Lazy", value: Symbol() }',
    'const slottedChoice: InstanceType<typeof SOption>["$props"] = { value: 0 }',
    'const slottedGroup: InstanceType<typeof SOptionGroup>["$props"] = {}',
    '// @ts-expect-error The option value is required with either label syntax.',
    'const missingValue: InstanceType<typeof SOption>["$props"] = {}',
    'type DisplaySources = Assert<(ValueAble<string> | ValueAble<Component> | ValueAble<VNode> | ValueAble<VNode[]>) extends DisplayAble ? true : false>',
    'type SelectLabelAlias = Assert<DisplayAble extends OptionLabel ? true : false>',
    '// @ts-expect-error An array label must contain VNodes.',
    'const invalidArrayLabel: DisplayAble = Promise.resolve(["text"])',
    '// @ts-expect-error A promised option group label must resolve to text, a component or a VNode.',
    'const invalidGroup: InstanceType<typeof SOptionGroup>["$props"] = { label: Promise.resolve(42) }',
    'type Same = Assert<typeof SubpathButton extends typeof SButton ? true : false>',
    'type Legacy = Assert<typeof SButton extends typeof Button ? true : false>',
    'type GlobalInput = Assert<GlobalComponents["SInput"] extends typeof SInput ? true : false>',
    'type CheckboxSubpaths = Assert<typeof CheckboxFamilyGroup extends typeof SCheckboxGroup ? true : false>',
    'type GlobalChoiceButtons = Assert<{ SRadioButton: typeof SRadioButton; SCheckboxButton: typeof SCheckboxButton; SCheckboxGroup: typeof SCheckboxGroup } extends Pick<GlobalComponents, "SRadioButton" | "SCheckboxButton" | "SCheckboxGroup"> ? true : false>',
    'const periods: InstanceType<typeof SRadioGroup>["$props"] = { type: "button", modelValue: 0, options: [{ value: 0, label: async () => "Daily" }] }',
    'type FieldProps = Parameters<typeof SCheckboxGroup<number>>[0]',
    'const columns: FieldProps = { type: "button", modelValue: [0], options: [{ value: 0, label: "Name" }], "onUpdate:modelValue": (values: number[]) => values }',
    '// @ts-expect-error A checkbox group takes an array of selected values.',
    'const invalidColumns: FieldProps = { type: "button", modelValue: 1 }',
    'type InputProps = InstanceType<typeof SInput>["$props"]',
    'type TextareaProps = InstanceType<typeof STextarea>["$props"]',
    'type RichPrefix = Assert<DisplayAble extends InputProps["prefix"] ? true : false>',
    'type StrictAddon = Assert<42 extends TextareaProps["bottom"] ? false : true>',
    'const inputProps: InputProps = { type: "number", min: 1, step: 2, prefix: async () => "USD" }',
    'const textareaProps: TextareaProps = { rows: 3, maxlength: 120, top: "Memo", bottom: Promise.resolve("Count") }',
    'type TextareaControl = Parameters<NonNullable<InstanceType<typeof STextarea>["$slots"]["control"]>>[0]',
    'type TypedControl = Assert<TextareaControl["controlProps"]["modelValue"] extends string | number ? true : false>',
    'type ChartSlot = InstanceType<typeof SChartContainer>["$slots"]["default"]',
    'type ChartSlotId = Assert<Parameters<ChartSlot>[0]["id"] extends string ? true : false>',
    'type AcceptsOutline = Assert<"outline" extends ButtonVariants["variant"] ? true : false>',
    'type ButtonProps = InstanceType<typeof SButton>["$props"]',
    'const native: ButtonProps = { type: "submit", form: "save", title: "Save", "aria-label": "Save", onClick: (e: MouseEvent) => e.preventDefault() }',
    'const nativeSubpath: InstanceType<typeof SubpathButton>["$props"] = native',
    '// @ts-expect-error A button only supports native button types.',
    'const badType: ButtonProps = { type: "text" }',
    '// @ts-expect-error A click listener does not receive a keyboard event.',
    'const badClick: ButtonProps = { onClick: (event: KeyboardEvent) => event.key }',
    '// @ts-expect-error Forwarding native attributes must not allow arbitrary names.',
    'const misspelled: ButtonProps = { titile: "Save" }',
    '// @ts-expect-error A component with resolved declaration files must reject this prop value.',
    'type RejectsInvalidSize = Assert<"huge" extends ButtonProps["size"] ? true : false>',
    '// @ts-expect-error A missing variant must be rejected.',
    'type RejectsUnknown = Assert<"unknown" extends ButtonVariants["variant"] ? true : false>',
  ].join("\n"))
  await $`bun run vue-tsc --noEmit`.cwd(consumer).quiet()
  await copyFile("tests/fixtures/TypedCollections.vue", join(consumer, "TypedCollections.vue"))
  await writeFile(join(consumer, "strict-templates.json"), JSON.stringify({
    extends: "./tsconfig.json", include: ["ButtonAndOverlayControls.vue", "TypedCollections.vue", "TypedControls.vue"], vueCompilerOptions: { strictTemplates: true },
  }))
  await $`bun run vue-tsc --noEmit -p strict-templates.json`.cwd(consumer)
  // Check public subpaths independently of the root's chart dependencies and global plugin.
  await writeFile(join(consumer, "subpaths.ts"), [
    'export { SStepper } from "@icecreamqaq/shadcn/stepper"',
    'export { SSelect, SOption } from "@icecreamqaq/shadcn/select"',
    'export { SCombobox } from "@icecreamqaq/shadcn/combobox"',
    'export { STabs, STabPane, type TabScope, type TabItem } from "@icecreamqaq/shadcn/tabs"',
    'export { SProgress } from "@icecreamqaq/shadcn/progress"',
    'export { SPagination } from "@icecreamqaq/shadcn/pagination"',
    'export { STable, createTableColumn, isTableFieldCell } from "@icecreamqaq/shadcn/table"',
    'export { SDataTable } from "@icecreamqaq/shadcn/data-table"',
  ].join("\n"))
  await $`bun run tsc --noEmit --strict --skipLibCheck false --target ESNext --module ESNext --moduleResolution Bundler --types web-bluetooth subpaths.ts`.cwd(consumer)
  await $`bun run tsc --noEmit --strict --skipLibCheck --target ES2022 --module NodeNext contract.test.ts`.cwd(consumer).quiet()
  // Check the on-demand entry in a separate program so /plugin cannot augment Vue here.
  await writeFile(join(consumer, "on-demand.test.ts"), [
    'import type { GlobalComponents } from "vue"',
    'import type { SCheckboxGroup } from "@icecreamqaq/shadcn"',
    'import type { SCheckboxGroup as SubpathGroup } from "@icecreamqaq/shadcn/checkbox-group"',
    'type Assert<T extends true> = T',
    'type Names = Extract<keyof typeof import("@icecreamqaq/shadcn"), `S${Capitalize<string>}`>',
    'type LocalOnly = Assert<Extract<Names, keyof GlobalComponents> extends never ? true : false>',
    'type Props = Parameters<typeof SCheckboxGroup<number>>[0]',
    'type SubpathProps = Parameters<typeof SubpathGroup<number>>[0]',
    'type SameProps = Assert<[Props, SubpathProps] extends [SubpathProps, Props] ? true : false>',
  ].join("\n"))
  await $`bun run tsc --noEmit --strict --skipLibCheck --target ES2022 --module NodeNext on-demand.test.ts`.cwd(consumer).quiet()
  const check = `import assert from "node:assert/strict";
    import { createSSRApp, h } from "vue"; import { renderToString } from "vue/server-renderer";
    import { SButton, Button } from "@icecreamqaq/shadcn"; import { SButton as Subpath } from "@icecreamqaq/shadcn/button";
    assert.equal(SButton, Subpath); assert.equal(SButton, Button);
    await assert.rejects(import("@icecreamqaq/shadcn/input-group"), { code: "ERR_MODULE_NOT_FOUND" });
    assert.match(await renderToString(createSSRApp(() => h(SButton))), /sv:inline-flex/);`
  await $`node --input-type=module -e ${check}`.cwd(consumer).quiet()
  await $`bun run vite build`.cwd(consumer).quiet()
}

async function testBrowser() {
  const assets = new Map<string, ReturnType<typeof Bun.file>>()
  for (const file of new Bun.Glob("**/*").scanSync({ cwd: join(consumer, "dist"), onlyFiles: true }))
    assets.set("/" + file, Bun.file(join(consumer, "dist", file)))
  const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch(request) {
    const path = new URL(request.url).pathname
    const asset = assets.get(path === "/" ? "/index.html" : path)
    return asset ? new Response(asset) : new Response(null, { status: 404 })
  } })
  try {
    const browser = await chromium.launch({
      executablePath: process.env.CHROME_PATH,
      channel: process.env.CHROME_PATH || existsSync(chromium.executablePath()) ? undefined : "chrome",
    })
    try {
      const page = await browser.newPage()
      const errors: string[] = []
      page.on("pageerror", error => errors.push(error.message))
      await page.goto(server.url.href)
      const pascal = page.getByRole("textbox", { name: "PascalCase input" })
      const kebab = page.getByRole("textbox", { name: "Kebab-case input" })
      await pascal.fill("from PascalCase")
      assert.equal(await kebab.inputValue(), "from PascalCase")
      await kebab.fill("from kebab-case")
      assert.equal(await pascal.inputValue(), "from kebab-case")
      const trigger = page.getByRole("button", { name: "编辑通知", exact: true })
      await trigger.waitFor()
      assert(await trigger.evaluate(el => el.classList.contains("sv:inline-flex")))
      assert.equal(await page.locator("html").getAttribute("data-sv-style"), null)
      assert(await trigger.evaluate(async el =>
        getComputedStyle(el).fontFamily.includes("SV Inter") && (await document.fonts.load('16px "SV Inter"', "Nova")).length === 1))
      const overrideInput = page.getByRole("textbox", { name: "Override input" })
      assert.deepEqual(await overrideInput.evaluate(el => [getComputedStyle(el).height, getComputedStyle(el).paddingLeft]), ["40px", "24px"])
      const nativeButtonsMatch = await page.evaluate(() => {
        const frame = document.createElement("iframe")
        const probe = document.createElement("button")
        document.body.append(frame, probe)
        const reference = frame.contentDocument!.createElement("button")
        frame.contentDocument!.body.append(reference)
        const a = getComputedStyle(probe), b = frame.contentWindow!.getComputedStyle(reference)
        const equal = a.padding === b.padding && a.borderStyle === b.borderStyle && a.fontFamily === b.fontFamily
        frame.remove()
        probe.remove()
        return equal
      })
      assert(nativeButtonsMatch, "loading the library changed an unrelated native button")

      const host = await postcss([tailwind({ optimize: false })]).process(
        '@import "tailwindcss" source(none); @theme { --spacing: 1rem; --color-primary: #ff00ff; } @source inline("flex px-8 bg-primary");',
        { from: resolve("tests/host.css") },
      )
      for (const order of ["before", "after"]) {
        const dimensions = await trigger.evaluate((button, { css, order }) => {
          document.querySelector("#host-styles")?.remove()
          const style = document.createElement("style")
          style.id = "host-styles"
          style.textContent = css
          if (order === "before") document.head.prepend(style)
          else document.head.append(style)
          const probe = document.createElement("button")
          probe.className = "flex px-8 bg-primary"
          document.body.append(probe)
          const hostStyle = getComputedStyle(probe)
          const libraryStyle = getComputedStyle(button)
          const values = [hostStyle.display, hostStyle.paddingLeft, hostStyle.backgroundColor,
            libraryStyle.display, libraryStyle.paddingLeft, libraryStyle.height, libraryStyle.backgroundColor]
          probe.remove()
          return values
        }, { css: host.css, order })
        // CardFooter is a flex container, so the browser blockifies its inline-flex item.
        assert.deepEqual(dimensions.slice(0, 6), ["flex", "128px", "rgb(255, 0, 255)", "flex", "10px", "32px"])
        assert.notEqual(dimensions[2], dimensions[6])
      }

      const lightColor = await trigger.evaluate(el => getComputedStyle(el).backgroundColor)
      await page.getByRole("switch", { name: "深色外观" }).click()
      await page.waitForFunction(light => getComputedStyle(document.querySelector('[aria-haspopup="dialog"]')!).backgroundColor !== light, lightColor)
      await trigger.click()
      const dialog = page.getByRole("dialog")
      await dialog.waitFor()
      assert(await dialog.evaluate(el => !document.querySelector("#app")!.contains(el) && getComputedStyle(el).position === "fixed"))
      await page.keyboard.press("Escape")
      await dialog.waitFor({ state: "hidden" })
      await trigger.click()
      await dialog.getByRole("switch", { name: "邮件通知" }).click()
      await dialog.getByRole("button", { name: "保存" }).click()
      await dialog.waitFor({ state: "hidden" })
      await page.getByText("已关闭", { exact: true }).waitFor()
      await page.getByText("通知设置已保存", { exact: true }).waitFor()
      assert.equal(await page.locator("[data-sonner-toaster]").evaluate(el => getComputedStyle(el).position), "fixed")
      await page.goto(server.url.href + "?new-york")
      await page.locator('html[data-sv-style="new-york"][data-sv-palette="original"]').waitFor()
      assert.deepEqual(await trigger.evaluate(async el => {
        await Promise.all(el.getAnimations().map(animation => animation.finished))
        return [getComputedStyle(el).height, getComputedStyle(el).paddingLeft]
      }), ["36px", "16px"])
      // Load the workbench download through the package's public API. This
      // button also serves as a DialogTrigger through Reka's as-child slot.
      await page.goto(server.url.href + "?theme")
      await page.locator('html[data-sv-style="lyra"]').waitFor()
      await trigger.waitFor()
      const themed = await trigger.evaluate(async button => {
        await Promise.all(button.getAnimations().map(animation => animation.finished))
        const css = getComputedStyle(button)
        return [css.backgroundColor, css.borderTopLeftRadius, css.fontSize, css.fontFamily, css.height]
      })
      assert.deepEqual(themed.slice(0, 3), ["rgb(18, 120, 92)", "17px", "15px"])
      assert(themed[3].includes("Georgia"))
      assert(Math.abs(parseFloat(themed[4]) - 36.8) < .1)
      assert(await page.evaluate(async () => {
        const faces = await document.fonts.load('16px "SV Playfair Display"', "Theme")
        return faces.length === 1 && faces[0].status === "loaded"
      }))
      await page.getByRole("switch", { name: "深色外观" }).click()
      await page.mouse.move(0, 0)
      await page.waitForFunction(() => getComputedStyle(document.querySelector('[aria-haspopup="dialog"]')!).backgroundColor === "rgb(136, 204, 255)")
      await trigger.click()
      await dialog.waitFor()
      assert.equal(await dialog.evaluate(el => getComputedStyle(el).borderTopLeftRadius), "17px")
      assert.deepEqual(errors, [])
      await testInteractions(page, server.url.href)
      await page.goto(server.url.href + "?media-controls")
      await checkMediaControls(page)
      await page.goto(server.url.href + "?core-capabilities")
      await checkCoreCapabilities(page)
      await page.goto(server.url.href + "?remaining-api")
      await checkRemainingApi(page)
      await page.goto(server.url.href + "?locale")
      await checkLocalization(page)
      await page.goto(server.url.href + "?typed-controls")
      await checkTypedControls(page)
      await page.goto(server.url.href + "?button-overlays")
      await checkButtonAndOverlayControls(page)
      await checkPresetRendering(page, server.url.href)
      assert.deepEqual(errors, [])
    } finally {
      await browser.close()
    }
  } finally {
    server.stop(true)
  }
}

try {
  await installConsumer()
  await testBrowser()
  console.log("Packed consumer passed TypeScript, Node SSR, Vite production build and browser checks.")
} finally {
  await rm(consumer, { recursive: true, force: true })
}
