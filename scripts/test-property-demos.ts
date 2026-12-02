import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import type { Browser, Locator, Page } from "playwright-core"
import { compileScript, compileTemplate, parse } from "vue/compiler-sfc"
import { sampleCode, type PropertyPart, type Samples } from "../docs/property-demos/runtime"
import { sections } from "../docs/catalog"
import { featured } from "../docs/property-demos/featured"
import { readPublicApi } from "../docs/.vitepress/public-api"

const slugs = sections.flatMap(section => section.slugs)
const declarations = readPublicApi(fileURLToPath(new URL("../dist/types", import.meta.url)), slugs)

function partsFor(slug: string): PropertyPart[] {
  return JSON.parse(readFileSync(new URL("../docs/.vitepress/generated/property-catalog/" + slug + ".json", import.meta.url), "utf8"))
}

export async function checkPropertyLinks(page: Page, slug: string) {
  const parts = partsFor(slug)
  const entries = parts.flatMap(part => part.entries)
  const cards = page.locator(".property-card")
  assert.deepEqual(parts.flatMap(p => p.entries.map(e => p.owner + "." + e.name)),
    Object.entries(featured[slug] ?? {}).flatMap(([owner,names]) => names.map(name => owner + "." + name)))
  const ui = await cards.evaluateAll(elements => elements.map(card => {
    const radios = [...card.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
    return { anchor:card.querySelector("h3")?.id, name:radios[0]?.name,
      choices:radios.map(radio => radio.labels?.[0]?.textContent?.trim()), checked:radios.filter(radio => radio.checked).length }
  }))
  assert.deepEqual(ui.map(card => card.anchor), entries.map(e => e.anchor), slug + " must show all its cards in reading order")
  assert.equal(new Set(ui.map(card => card.name)).size, ui.length, slug + " shares a radio group between cards")
  ui.forEach((card, i) => {
    assert.deepEqual(card.choices, entries[i].choices)
    assert(card.choices.length >= 2 && new Set(card.choices).size === card.choices.length, card.anchor)
    assert.equal(card.checked, 1)
  })
  assert.equal(await cards.locator("select").count(), 0)
  const links = await page.locator('.api-sections [data-kind="props"] tbody a').evaluateAll(els => els.map(el => el.getAttribute("href")))
  assert.deepEqual(links.sort(), entries.map(e => "#" + e.anchor).sort(), slug + " has an incorrect example link")
  const documented = await page.locator('.api-sections details[data-part]').evaluateAll(panels => panels.flatMap(panel =>
    [...panel.querySelectorAll('[data-kind="props"] tbody tr')].map(row =>
      panel.getAttribute("data-part") + "." + row.querySelector("td code")?.textContent)))
  const declared = declarations.get(slug)!.components.flatMap(part => part.props.map(p => part.name + "." + p.name))
  assert.deepEqual(documented.sort(), declared.sort(), slug + " API table differs from the package declarations")
}

type Case = { owner: string; prop: string; choice: number }

// Exercise the build output through the same iframe protocol as the documentation.
// Keep one frame per worker so a dialog, autofocus, or a teleported toast stays inside it.
async function renderCases(page: Page, base: string, cases: Case[]) {
  await page.route("**/__property_check__", route => route.fulfill({ contentType: "text/html", body: "<title>属性演示检查</title>" }))
  await page.goto(new URL("__property_check__", base).href)
  return page.evaluate(async cases => {
    const iframe = document.createElement("iframe")
    iframe.width = "800"
    iframe.height = "400"
    let sequence = 0
    type Reply = { kind: string; token?: number; source?: string; message?: string }
    function reply(kind: string, token?: number): Promise<Reply> {
      return new Promise((resolve, reject) => {
        function finish() { clearTimeout(timer); window.removeEventListener("message", listener) }
        function listener(e: MessageEvent) {
          if (e.source !== iframe.contentWindow || e.origin !== location.origin || e.data?.channel !== "sv-property-preview") return
          if (e.data.token !== token || (e.data.kind !== kind && e.data.kind !== "error")) return
          finish()
          resolve(e.data)
        }
        const timer = setTimeout(() => { finish(); reject(new Error("等待示例超时")) }, 30_000)
        window.addEventListener("message", listener)
      })
    }
    const ready = reply("ready")
    iframe.src = new URL("property-preview.html", location.href).href
    document.body.append(iframe)
    await ready
    const failures: string[] = []
    for (const sample of cases) {
      for (const mode of ["composition", "options"]) {
        const token = ++sequence
        const answer = reply("rendered", token)
        iframe.contentWindow!.postMessage({ channel: "sv-property-demo", kind: "render", token, mode, ...sample }, location.origin)
        try {
          const { kind, source, message } = await answer
          if (kind === "error") throw new Error(message)
          if (!source?.startsWith("<template>") || !source.includes(mode === "options" ? "<script>" : "<script setup>"))
            throw new Error("源码与 API 风格不匹配")
          if (!iframe.contentDocument!.querySelector('.property-surface[data-ready="' + token + '"]')?.childElementCount)
            throw new Error("未渲染组件")
        } catch (error) { failures.push(sample.owner + "." + sample.prop + " #" + sample.choice + " " + mode + " " + String(error)) }
      }
    }
    iframe.remove()
    return failures
  }, cases)
}

export async function checkPropertyCatalog(browser: Browser, base: string) {
  const examples = sections.flatMap(section => section.slugs.flatMap(partsFor))
  const entries = new Map(examples.flatMap(({owner,entries}) => entries.map(entry => [entry.anchor,{owner,entry}] as const)))
  const cases = [...entries.values()].flatMap(({owner,entry}) => entry.choices.map((_,choice) => ({owner,prop:entry.name,choice})))
  for (const owner of new Set(examples.map(part => part.owner))) {
    const path = new URL("../docs/.vitepress/generated/properties/" + owner + ".js", import.meta.url)
    const samples: Samples = (await import(path.href)).default
    for (const [name, choices] of Object.entries(samples)) {
      for (const choice of choices) for (const mode of ["composition", "options"] as const) {
        const filename = owner + "-" + name + ".vue"
        const {descriptor,errors} = parse(sampleCode(choice.source, mode), {filename})
        assert.deepEqual(errors, [], filename)
        const script = compileScript(descriptor, {id:"example", inlineTemplate:mode === "composition"})
        if (mode === "options") {
          const template = compileTemplate({id:"example", filename, source:descriptor.template!.content, compilerOptions:{bindingMetadata:script.bindings}})
          assert.deepEqual(template.errors, [], filename)
        }
      }
    }
  }
  const failures: string[] = []
  await Promise.all([0,1,2].map(async worker => {
    const page = await browser.newPage({ reducedMotion: "reduce" })
    page.on("pageerror", err => failures.push(err.message))
    try {
      failures.push(...await renderCases(page, base, cases.filter((_,i) => i % 3 === worker)))
    } finally { await page.close() }
  }))
  assert.deepEqual(failures, [])
  console.log("Verified " + cases.length + " property configurations in both Vue API styles.")
}

export async function checkPropertyInteractions(page: Page, base: string) {
  const cardFor = (anchor: string) => page.locator('.property-card[data-entry="' + anchor + '"]')
  const preview = (card: Locator) => card.frameLocator("iframe")
  async function open(slug: string, anchor: string) {
    await page.goto(new URL("components/" + slug + ".html#" + anchor, base).href)
    const card = cardFor(anchor)
    await preview(card).locator(".property-surface[data-ready]").waitFor()
    return card
  }
  async function choose(card: Locator, label: string) {
    const radio = card.getByRole("radio", {name:label, exact:true})
    if (await radio.isChecked()) return
    const previous = await preview(card).locator(".property-surface").getAttribute("data-ready")
    await radio.check()
    await preview(card).locator('.property-surface[data-ready]:not([data-ready="' + previous + '"])').waitFor()
  }
  const iconCard = await open("alert", "prop-alert-icon")
  const alert = preview(iconCard).getByRole("alert")
  for (const label of ["星形", "完成", "无图标"]) {
    await choose(iconCard, label)
    const layout = await alert.evaluate(el => {
      const title = el.querySelector("[data-slot=alert-title]")!.getBoundingClientRect()
      const description = el.querySelector("[data-slot=alert-description]")!.getBoundingClientRect()
      const icon = el.querySelector("[data-slot=alert-icon]")
      const style = getComputedStyle(el)
      const contentLeft = el.getBoundingClientRect().left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft)
      const range = document.createRange()
      if (icon) range.selectNodeContents(icon)
      return { aligned: Math.abs(title.left - description.left) < 1, inset: title.left - contentLeft,
        gap: icon ? title.left - range.getBoundingClientRect().right : null }
    })
    assert(layout.aligned, label + " should align the title with the description")
    if (label === "无图标") {
      assert.equal(layout.gap, null)
      assert(Math.abs(layout.inset) < 1, "An alert without an icon should use the full content width")
    } else {
      assert(layout.gap !== null && layout.gap > 0, label + " overlaps the alert text")
    }
  }
  const variant = await open("button", "prop-button-variant")
  await choose(variant, "outline")
  await preview(variant).getByRole("button", {name:"保存"}).click()
  const size = cardFor("prop-button-size")
  await size.scrollIntoViewIfNeeded()
  await choose(size, "lg")
  assert(await variant.getByRole("radio",{name:"outline",exact:true}).isChecked())
  assert.match(await preview(variant).locator("output").innerText(), /1/)
  await variant.getByRole("button",{name:"重置此示例"}).click()
  await preview(variant).getByText("已保存 0 次").waitFor()

  const type = await open("radio-group", "prop-radio-group-type")
  const regular = type.getByRole("radio",{name:"radio",exact:true})
  await regular.focus()
  await regular.press("ArrowRight")
  assert(await type.getByRole("radio",{name:"button",exact:true}).isChecked())
  await preview(type).locator('[data-slot="radio-button"]').first().waitFor()
  await preview(type).getByRole("radio",{name:"审核中"}).check()
  assert.equal(await preview(type).getByRole("radio",{checked:true}).count(),1)
  await type.getByRole("button",{name:"源码",exact:true}).click()
  const api = page.getByRole("switch",{name:"使用组合式 API"})
  for (const composition of [true,false]) {
    if ((await api.getAttribute("aria-checked") === "true") !== composition) await api.click()
    const code = type.locator("pre code").filter({hasText:composition ? "<script setup>" : "defineComponent"})
    await code.waitFor()
    const source = await code.innerText()
    assert(source.includes("<s-radio-group") && source.startsWith("<template>"))
    assert(source.includes('const setting = "button"'))
  }
  assert.equal(await page.locator(".property-source").count(),1)
  await page.context().grantPermissions(["clipboard-read","clipboard-write"],{origin:new URL(base).origin})
  const expectedSource = await type.locator("pre code").innerText()
  await type.getByRole("button",{name:"复制源码"}).click()
  await type.getByRole("button",{name:"已复制",exact:true}).waitFor()
  await page.waitForFunction(async expected => (await navigator.clipboard.readText()) === expected, expectedSource)
  await page.goto(new URL("components/radio-group.html#prop-radio-button-name",base).href)
  await page.locator("tr#prop-radio-button-name").waitFor({state:"visible"})

  const limit = await open("checkbox-group","prop-checkbox-group-max")
  const second = preview(limit).getByRole("checkbox",{name:"审核中"})
  await preview(limit).getByRole("checkbox",{name:"草稿"}).click()
  if (await second.isEnabled()) await second.click()
  assert.equal(await preview(limit).getByRole("checkbox",{checked:true}).count(),1)
  await choose(limit,"2")
  await preview(limit).getByRole("checkbox",{name:"草稿"}).click()
  await second.click()
  assert.equal(await preview(limit).getByRole("checkbox",{checked:true}).count(),2)

  await page.goto(new URL("components/input.html#prop-input-aria-label",base).href)
  assert.equal(await page.locator("tr#prop-input-aria-label td code").first().innerText(),"aria-label")
  assert.equal(await cardFor("prop-input-aria-label").count(),0)
  await page.locator('.api-sections a[href="#prop-input-maxlength"]').click()
  const length = cardFor("prop-input-maxlength")
  await preview(length).getByRole("textbox").fill("123456789")
  assert.equal(await preview(length).getByRole("textbox").inputValue(),"1234")

  const cell = await open("table","prop-table-cellSpan")
  await choose(cell,"合并首行")
  await preview(cell).locator('td[colspan="2"]').waitFor()
  await choose(cell,"首列跨两行")
  await preview(cell).locator('td[rowspan="2"]').waitFor()
  const otp = await open("input-otp","prop-input-otp-mask")
  await choose(otp,"开启")
  await preview(otp).getByRole("textbox").fill("0427")
  assert.deepEqual(await preview(otp).locator("[data-slot=input-otp-slot]").allTextContents(),["•","•","•","•"])

  const dialog = await open("dialog","prop-dialog-modal")
  await choose(dialog,"开启")
  await preview(dialog).getByRole("button",{name:"查看详情"}).click()
  await preview(dialog).getByRole("dialog").waitFor()
  await choose(dialog,"关闭")
  assert.equal(await preview(dialog).getByRole("dialog").count(),0)
  await page.setViewportSize({width:390,height:844})
  await dialog.getByRole("button",{name:/切换到手机/}).click()
  await dialog.getByRole("button",{name:/切换到桌面/}).click()
  assert.equal(await preview(dialog).locator("html").evaluate(el=>el.ownerDocument.defaultView!.innerWidth),960)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))

  // Real popups are teleported within the example document. The frame must
  // make room for them and for vertically stacked calendars on narrow pages.
  async function visibleInFrame(card: Locator, selector: string) {
    const anchor = await card.getAttribute("data-entry")
    await page.waitForFunction(({anchor,selector}) => {
      const frame = document.querySelector<HTMLIFrameElement>('[data-entry="'+anchor+'"] iframe')
      const element = frame?.contentDocument?.querySelector(selector)
      if (!frame?.contentWindow || !element) return false
      const rect = element.getBoundingClientRect()
      return rect.height > 0 && rect.left >= -1 && rect.top >= -1 &&
        rect.right <= frame.contentWindow.innerWidth + 1 && rect.bottom <= frame.contentWindow.innerHeight + 1
    }, {anchor,selector})
  }
  const picker = await open("date-picker","prop-date-picker-minValue")
  await preview(picker).locator(".property-surface button").first().click()
  await visibleInFrame(picker,"[data-slot=popover-content]")
  const calendar = await open("calendar","prop-calendar-numberOfMonths")
  await choose(calendar,"2")
  assert.equal(await preview(calendar).locator("[data-slot=calendar-grid]").count(),2)
  await visibleInFrame(calendar,"[data-slot=calendar]")
  const hover = await open("hover-card","prop-hover-card-contentProps")
  await choose(hover,"left")
  await preview(hover).getByRole("button",{name:"查看详情"}).hover()
  await visibleInFrame(hover,"[data-slot=hover-card-content]")
  const message = await open("message","prop-message-align")
  await choose(message,"end")
  assert(await preview(message).locator("[data-slot=message-content]").evaluate(el => {
    const body = [...el.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
    if (!body) return false
    const range = document.createRange()
    range.selectNodeContents(body)
    return Math.abs(el.getBoundingClientRect().right-range.getBoundingClientRect().right)<1
  }), "Plain message text must follow end alignment")
}
