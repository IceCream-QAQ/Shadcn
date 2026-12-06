import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"
import { chromium, type Locator, type Page } from "playwright-core"
import { preview } from "vite"
import { sections } from "../docs/catalog"
import { checkPropertyCatalog, checkPropertyInteractions, checkPropertyLinks } from "./test-property-demos"
import { checkFormVisuals } from "./test-form-visuals"
import { checkDataVisuals } from "./test-data-visuals"
import { checkOverlayVisuals } from "./test-overlay-visuals"

const desktop = { width: 1440, height: 980 }
const phone = { width: 390, height: 844 }
const github = "https://github.com/IceCream-QAQ/Shadcn"

async function checkSourceLink(page: Page, kind: "blob" | "tree", path: string) {
  const source = page.getByRole("link", { name: "在 GitHub 查看源码", exact: true })
  assert.equal(await source.getAttribute("href"), `${github}/${kind}/${process.env.GITHUB_SHA || "deploy/wiki"}/${path}`)
}

async function openDemo(page: Page, base: string, slug: string) {
  const response = await page.goto(new URL(`components/${slug}.html`, base).href, { waitUntil: "domcontentloaded" })
  assert.equal(response?.status(), 200, slug)
  await page.locator(".demo-surface > *").first().waitFor({ state: "attached" })
}

async function checkFrames(page: Page, slug: string) {
  // ClientOnly frames have no live controls in the prerendered HTML.
  await page.waitForFunction(() => [...document.querySelectorAll(".demo-surface")].every(el => el.childElementCount))
  const frames = await page.locator(".demo-surface").evaluateAll(surfaces => surfaces.map(surface => ({
    mounted: [...surface.children].some(child => {
      const { width, height } = child.getBoundingClientRect()
      return width > 0 && height > 0
    }),
    overflow: surface.scrollWidth - surface.clientWidth,
  })))
  assert(frames.length, slug)
  for (const [index, frame] of frames.entries()) {
    assert(frame.mounted, `${slug} example ${index + 1} has no visible content`)
    assert(frame.overflow <= 1, `${slug} example ${index + 1} overflows by ${frame.overflow}px`)
  }
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${slug} overflows the page`)
  return frames.length
}

async function checkCatalog(page: Page, base: string) {
  const slugs = sections.flatMap(section => section.slugs)
  let examples = 0
  for (const slug of slugs) {
    await openDemo(page, base, slug)
    await checkSourceLink(page, "tree", `src/components/${slug}`)
    await checkPropertyLinks(page,slug)
    const api = page.getByRole("switch", { name: "使用组合式 API" })
    for (const mode of ["composition", "options"]) {
      await page.setViewportSize(desktop)
      if (await api.getAttribute("aria-checked") !== String(mode === "composition")) await api.click()
      await page.waitForFunction(style => [...document.querySelectorAll<HTMLElement>(".doc-demo-stage")].every(el => el.dataset.apiStyle === style), mode)
      const count = await checkFrames(page, slug)
      if (mode === "composition") examples += count
      await page.setViewportSize(phone)
      await checkFrames(page, slug)
    }
  }
  console.log(`Verified ${examples} demos across ${slugs.length} pages in both API modes and at phone width.`)
}

async function checkMenuIndicator(item: Locator) {
  await item.waitFor()
  assert(await item.evaluate(el => {
    const mark = el.querySelector("svg")?.getBoundingClientRect()
    const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    while (text.nextNode()) {
      if (!text.currentNode.textContent?.trim()) continue
      const range = document.createRange()
      range.selectNodeContents(text.currentNode)
      const label = range.getBoundingClientRect()
      return !!mark && (mark.right <= label.left || mark.left >= label.right)
    }
    return false
  }), "The menu checkmark overlaps its label")
}

async function checkButtonGroups(page: Page, base: string) {
  await openDemo(page, base, "button-group")
  const zoom = page.getByRole("group", { name: "调整缩放" })
  const seams = await zoom.getByRole("button").evaluateAll(buttons => buttons.slice(1).map((button, index) => {
    const previous = buttons[index]
    const left = getComputedStyle(previous)
    const right = getComputedStyle(button)
    return {
      gap: button.getBoundingClientRect().left - previous.getBoundingClientRect().right,
      corners: [left.borderTopRightRadius, left.borderBottomRightRadius, right.borderTopLeftRadius, right.borderBottomLeftRadius],
      border: parseFloat(left.borderRightWidth) + parseFloat(right.borderLeftWidth),
    }
  }))
  assert.equal(seams.length, 2)
  for (const seam of seams) assert.deepEqual(seam, { gap: 0, corners: ["0px", "0px", "0px", "0px"], border: 1 })
  const ratio = page.getByRole("status", { name: "缩放比例" })
  await zoom.getByRole("button", { name: "放大" }).click()
  assert.equal(await ratio.textContent(), "110%")
  await zoom.getByRole("button", { name: "重置" }).press("Enter")
  assert.equal(await ratio.textContent(), "100%")

  const floors = page.getByRole("group", { name: "切换楼层" })
  const divider = floors.locator("[data-slot=button-group-separator]")
  assert.equal((await divider.boundingBox())?.height, 1)
  await floors.getByRole("button", { name: "上一层" }).click()
  assert(await floors.getByRole("button", { name: "上一层" }).isDisabled())
}

async function checkCatalogTheme(page: Page) {
  const style = (selector: string, property: string) => page.locator(selector).first()
    .evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property)
  const heading = ".spec-typography .type-sample"
  const segment = ".spec-checkbox-group .mini-segment"
  const fill = ".spec-slider .mini-track i"
  const popover = ".spec-popover .pop-label"
  const defaultFont = await style(heading, "font-family")
  const defaultPrimary = await style(fill, "background-color")
  const defaultShadow = await style(popover, "box-shadow")

  await page.getByRole("button", { name: "选择内置风格" }).click()
  await page.locator("button[data-preset=lyra]").click()
  await page.waitForFunction(() => !!document.querySelector<HTMLLinkElement>("link[data-sv-theme-presets]")?.sheet)
  assert.match(await style(".spec-button > :first-child", "font-family"), /JetBrains Mono/)
  assert.match(await style(heading, "font-family"), /JetBrains Mono/)
  assert.equal(await style(segment, "border-top-left-radius"), "0px")
  await page.getByRole("button", { name: /内置配色/ }).click()
  await page.locator("button[data-palette=blue]").click()
  const blue = await style(fill, "background-color")
  assert.notEqual(blue, defaultPrimary)

  await page.getByRole("button", { name: "主参数调节" }).click()
  const editor = page.getByRole("dialog", { name: "风格调色盘" })
  await editor.getByLabel("主题色 HEX", { exact: true }).fill("#123456")
  await editor.getByLabel("浮层背景 HEX", { exact: true }).fill("#fedcba")
  await editor.locator("summary").filter({ hasText: "图表配色" }).click()
  await editor.getByLabel("系列 1 HEX", { exact: true }).fill("#abcdef")
  assert.equal(await style(fill, "background-color"), "rgb(18, 52, 86)")
  assert.equal(await style(popover, "background-color"), "rgb(254, 220, 186)")
  assert.equal(await style(".spec-chart .bars i", "background-color"), "rgb(171, 205, 239)")
  await editor.getByRole("button", { name: "深色", exact: true }).click()
  assert.notEqual(await style(fill, "background-color"), "rgb(18, 52, 86)")
  await editor.getByRole("button", { name: "浅色", exact: true }).click()
  assert.equal(await style(fill, "background-color"), "rgb(18, 52, 86)")

  await editor.getByRole("tab", { name: "圆角" }).click()
  await editor.getByRole("button", { name: "24 px" }).click()
  assert(parseFloat(await style(segment, "border-top-left-radius")) > 0)
  await editor.getByRole("tab", { name: "阴影" }).click()
  await editor.getByRole("button", { name: "明显" }).click()
  assert.notEqual(await style(popover, "box-shadow"), defaultShadow)
  const padding = await style(segment + " span", "padding-left")
  await editor.getByRole("tab", { name: "尺寸" }).click()
  await editor.getByRole("button", { name: "宽松" }).click()
  assert(parseFloat(await style(segment + " span", "padding-left")) > parseFloat(padding))

  await page.getByRole("button", { name: "重置为默认主题" }).click()
  assert.equal(await style(heading, "font-family"), defaultFont)
  assert.equal(await style(fill, "background-color"), defaultPrimary)
  assert.equal(await style(popover, "box-shadow"), defaultShadow)
  await editor.getByRole("button", { name: "关闭风格调色盘" }).click()
}

async function checkEditorTheme(page: Page, base: string) {
  await openDemo(page, base, "input")
  await page.getByRole("button", { name: "主参数调节" }).click()
  const editor = page.getByRole("dialog", { name: "风格调色盘" })
  await editor.getByRole("button", { name: "深色", exact: true }).click()
  await editor.getByLabel("正文 HEX", { exact: true }).fill("#e2369c")
  await page.waitForFunction(() => {
    const input = document.querySelector(".demo-surface input")
    return input && getComputedStyle(input).color === "rgb(226, 54, 156)"
  })
  await editor.getByRole("button", { name: "浅色", exact: true }).click()
  await page.getByRole("button", { name: "重置为默认主题" }).click()
  await editor.getByRole("button", { name: "关闭风格调色盘" }).click()
}

async function checkHome(page: Page, base: string) {
  await page.goto(base)
  const hero = page.locator(".home-hero")
  const scenes = page.locator("#examples .show-masonry > [data-slot=card]")
  const components = page.locator("#components .show-components > [data-slot=card]")
  assert.equal(await scenes.count(), 12)
  assert.equal(await components.count(), 12)
  assert.equal(await scenes.locator("[data-slot=chart]").count(), 3)
  assert.equal(await page.locator(".doc-directory").count(), 0)
  for (const size of [desktop, phone]) {
    await page.setViewportSize(size)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await hero.getByRole("link", { name: "组件目录", exact: true }).press("Enter")
    await page.waitForURL("**/components/")
    await page.getByRole("heading", { level: 1, name: "组件总览" }).waitFor()
    assert.equal(await page.locator(".home-hero").count(), 0)
    assert.equal(await page.locator(".catalog-card").count(), sections.flatMap(s => s.slugs).length)
    await page.goBack()
    await hero.waitFor()
  }

  const goal = scenes.filter({ has: page.getByRole("heading", { name: "每日目标" }) })
  await goal.getByRole("button", { name: "增加目标" }).click()
  const amount = goal.getByRole("spinbutton", { name: "每日活动目标（千卡）" })
  assert.equal(await amount.inputValue(), "360")
  await amount.press("ArrowDown")
  assert.equal(await amount.inputValue(), "350")
  const chart = scenes.filter({ has: page.getByRole("heading", { name: "访问量" }) })
  await chart.getByRole("combobox").click()
  await page.getByRole("option", { name: "近 30 天" }).click()
  await chart.getByText("26–30", { exact: true }).waitFor()
  assert.equal(await chart.getByRole("img").locator("path[unovis-series-key]").count(), 12)
  const chat = page.getByRole("log", { name: "示例对话" })
  await page.getByRole("textbox", { name: "聊天消息" }).fill("来自组件的消息")
  await page.getByRole("button", { name: "发送消息" }).click()
  await chat.locator('[data-slot=bubble][data-align=end]').getByText("来自组件的消息").waitFor()
  const issue = scenes.filter({ has: page.getByRole("heading", { name: "反馈问题" }) })
  await issue.getByRole("combobox", { name: "模块" }).click()
  await page.getByRole("option", { name: "部署" }).click()
  await issue.getByRole("button", { name: "取消" }).click()
  assert.equal(await issue.getByRole("combobox", { name: "模块" }).innerText(), "账单")
  const table = components.filter({ has: page.getByRole("heading", { name: /Table · Data/i }) })
  await table.getByRole("table", { name: "示例付款记录" }).waitFor()
  await table.getByRole("checkbox", { name: "选择 ken99@example.com" }).check()
  const all = table.getByRole("checkbox", { name: "选择本页全部付款" })
  assert.equal(await all.getAttribute("aria-checked"), "mixed")
  await table.getByRole("searchbox").fill("ken99")
  assert.equal(await all.getAttribute("aria-checked"), "true")
  assert.equal(await table.getByRole("status").textContent(), "本页已选 1 / 1 行")

  await hero.getByRole("link", { name: "快速启动" }).click()
  await page.waitForURL("**/guide/getting-started.html")
  await page.setViewportSize(desktop)
  await page.locator(".doc-sidebar-home").click()
  await page.waitForURL("**/components/")
  await page.locator(".doc-directory").waitFor()
  await checkSourceLink(page, "blob", "docs/components/index.md")
  await page.goto(new URL("?group=data&q=calendar#catalog", base).href)
  await page.waitForURL("**/components/?group=data&q=calendar#catalog")
  await page.waitForFunction(() => document.querySelectorAll(".catalog-card").length === 2)
}

async function checkInteractions(page: Page, base: string) {
  await page.setViewportSize(desktop)
  for (const file of readdirSync("docs/guide").filter(name => name.endsWith(".md"))) {
    await page.goto(new URL("guide/" + file.replace(/\.md$/, ".html"), base).href)
    await checkSourceLink(page, "blob", "docs/guide/" + file)
  }
  await checkHome(page, base)
  await page.goto(new URL("components/", base).href)
  assert.equal(await page.getByRole("link", { name: "GitHub", exact: true }).getAttribute("href"), github)
  await checkCatalogTheme(page)
  const legacyPin = page.locator(".catalog-card").filter({ hasText: "PinInput" })
  assert((await legacyPin.innerText()).includes("已弃用"))
  const thumbnail = page.locator(".spec-questionnaire .sample-question .choice")
  await thumbnail.first().waitFor({ state: "attached" })
  await page.getByRole("button", { name: "输入与表单", exact: true }).click()
  await thumbnail.first().waitFor({ state: "detached" })
  await page.getByRole("button", { name: "消息与交互", exact: true }).click()
  await thumbnail.first().waitFor()
  assert.equal(await thumbnail.count(), 2)

  await checkEditorTheme(page, base)
  await checkButtonGroups(page, base)

  await openDemo(page, base, "toggle-group")
  const single = page.locator("#single .demo-surface")
  const pressed = single.getByRole("button", { pressed: true })
  await single.getByRole("button", { name: "进行中", pressed: true }).waitFor()
  const done = single.getByRole("button", { name: "已完成" })
  await done.click()
  assert.deepEqual(await pressed.allTextContents(), ["已完成"])
  assert.equal(await single.locator("output").textContent(), "当前筛选：已完成")
  await done.press("Space")
  assert.equal(await pressed.count(), 0)
  assert.equal(await single.locator("output").textContent(), "当前筛选：全部工单")

  await openDemo(page, base, "pin-input")
  assert((await page.locator(".vp-doc h1").innerText()).includes("已弃用"))
  await page.locator(".vp-doc .warning").getByRole("link", { name: "InputOtp 的遮挡示例" }).click()
  await page.waitForURL("**/components/input-otp*#masked-pin")
  const pinDemo = page.locator("#masked-pin .demo-surface")
  const pin = pinDemo.getByLabel("四位 PIN 码")
  await pin.fill("0427")
  assert.equal(await pin.getAttribute("type"), "password")
  assert.equal(await pin.inputValue(), "0427")
  assert.deepEqual(await pinDemo.locator("[data-slot=input-otp-slot]").allTextContents(), ["•", "•", "•", "•"])

  await openDemo(page, base, "field")
  const name = page.getByRole("textbox", { name: "项目名称" })
  assert((await name.boundingBox())!.width > 160, "The fieldset collapsed around its input")
  await name.focus()
  await name.press("Tab")
  await page.getByText("请填写项目名称。", { exact: true }).waitFor()

  await openDemo(page, base, "scroll-area")
  assert(await page.locator(".demo-surface [data-slot=scroll-area-viewport]").evaluate(el => {
    el.scrollTo(60, 60)
    return el.scrollLeft > 0 && el.scrollTop > 0
  }), "The two-axis demo must allow scrolling in both directions")

  await openDemo(page, base, "data-table")
  const arrayDemo = page.locator(".demo-surface").nth(1)
  const dataTable = arrayDemo.locator("[data-slot=data-table]")
  await dataTable.getByRole("cell", { name: "陈夏" }).waitFor()
  await arrayDemo.getByRole("combobox").click()
  await page.getByRole("option", { name: "运维" }).click()
  await dataTable.getByText("该团队暂无成员").waitFor()

  await openDemo(page, base, "dropdown-menu")
  await page.locator(".demo-surface button").first().click()
  await checkMenuIndicator(page.getByRole("menuitemradio", { checked: true }))
  await page.keyboard.press("Escape")

  await openDemo(page, base, "navigation-menu")
  await page.getByRole("button", { name: "Vue 资源" }).press("Enter")
  const link = page.getByRole("link", { name: "Vue API 手册", exact: true })
  await link.waitFor()
  assert(await link.evaluate(el => {
    const text = document.createRange()
    text.selectNodeContents(el)
    return text.getBoundingClientRect().height <= parseFloat(getComputedStyle(el).lineHeight) + 1
  }), "A short navigation link wraps onto multiple lines")

  await openDemo(page, base, "sidebar")
  assert((await page.locator(".demo-surface [data-slot=sidebar-wrapper]").first().boundingBox())!.height < desktop.height / 2)
  await page.getByRole("button", { name: "团队成员" }).click()
  assert.equal(await page.locator(".demo-surface output").first().textContent(), "团队成员")

  await openDemo(page, base, "date-picker")
  const trigger = page.locator(".demo-surface button").first()
  await trigger.click()
  const panel = page.locator('[data-slot="popover-content"]')
  await panel.locator('[data-slot="calendar-next-button"]').click()
  const year = panel.getByRole("combobox", { name: "年", exact: true })
  const month = panel.getByRole("combobox", { name: "月", exact: true })
  const expected = [await year.inputValue(), await month.inputValue()]
  await panel.locator('[data-slot="calendar-cell-trigger"]:not([data-outside-view]):not([data-disabled])').nth(10).click()
  await panel.waitFor({ state: "hidden" })
  await trigger.click()
  assert.deepEqual([await year.inputValue(), await month.inputValue()], expected)
  await panel.locator('[data-slot="calendar-cell-trigger"][data-selected]:not([data-outside-view])').waitFor()
}

const site = await preview({ root: "docs", configFile: false, logLevel: "silent", build: { outDir: ".vitepress/dist" }, preview: { host: "127.0.0.1", port: 0 } })
try {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    channel: process.env.CHROME_PATH || existsSync(chromium.executablePath()) ? undefined : "chrome",
  })
  try {
    const page = await browser.newPage({ viewport: desktop, reducedMotion: "reduce" })
    page.setDefaultTimeout(10_000)
    const errors: string[] = []
    page.on("pageerror", error => errors.push(`${page.url()} ${error.message}`))
    const base = site.resolvedUrls!.local[0]
    await checkCatalog(page, base)
    await checkInteractions(page, base)
    await checkPropertyInteractions(page,base)
    await checkFormVisuals(page,base)
    await checkDataVisuals(page,base)
    await checkOverlayVisuals(page,base)
    await checkPropertyCatalog(browser,base)
    assert.deepEqual(errors, [])
  } finally { await browser.close() }
} finally { await site.close() }
