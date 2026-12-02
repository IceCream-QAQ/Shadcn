import assert from "node:assert/strict"
import type { Locator, Page } from "playwright-core"

export async function checkDataVisuals(page: Page, base: string) {
  await page.setViewportSize({ width: 1440, height: 960 })
  async function open(slug: string, prop: string) {
    await page.goto(new URL(`components/${slug}.html#prop-${prop}`, base).href)
    const card = page.locator(`[data-entry="prop-${prop}"]`)
    const frame = card.frameLocator("iframe")
    await frame.locator(".property-surface[data-ready]").waitFor()
    return { card, frame }
  }
  async function choose(card: Locator, label: string) {
    const ready = card.frameLocator("iframe").locator(".property-surface[data-ready]")
    const radio = card.getByRole("radio", { name: label, exact: true })
    if (await radio.isChecked()) return
    const token = await ready.getAttribute("data-ready")
    await radio.check()
    await card.frameLocator("iframe").locator(`.property-surface[data-ready]:not([data-ready="${token}"])`).waitFor()
  }

  const progress = await open("progress", "progress-max")
  await choose(progress.card, "80")
  const bar = progress.frame.getByRole("progressbar")
  assert.equal(await bar.getAttribute("aria-valuenow"), "40")
  assert.equal(await bar.getAttribute("aria-valuemax"), "80")
  const fill = await bar.evaluate(async el => {
    const indicator = el.querySelector("[data-slot=progress-indicator]")!
    await Promise.all(indicator.getAnimations().map(animation => animation.finished))
    const track = el.getBoundingClientRect()
    return (indicator.getBoundingClientRect().right - track.left) / track.width
  })
  assert(Math.abs(fill - 0.5) < 0.01, `40 / 80 must fill half the track, got ${fill}`)

  const tabs = await open("tabs", "tabs-orientation")
  await choose(tabs.card, "vertical")
  const tab = tabs.frame.getByRole("tab")
  const first = (await tab.nth(0).boundingBox())!
  const second = (await tab.nth(1).boundingBox())!
  assert(second.y >= first.y + first.height - 1 && Math.abs(first.x - second.x) < 2)
  await tab.nth(0).focus()
  await tab.nth(0).press("ArrowDown")
  await tabs.frame.getByRole("tabpanel", { name: "审核中" }).waitFor()

  const menu = await open("navigation-menu", "navigation-menu-orientation")
  await choose(menu.card, "vertical")
  const triggers = menu.frame.locator("[data-slot=navigation-menu-trigger]")
  const upper = (await triggers.first().boundingBox())!
  const lower = (await triggers.last().boundingBox())!
  assert(lower.y >= upper.y + upper.height - 1)
  await triggers.last().focus()
  await triggers.last().press("Enter")
  await menu.frame.getByRole("link", { name: "最近文件" }).waitFor()
  const marker = await open("navigation-menu", "navigation-menu-indicator")
  await choose(marker.card, "开启")
  const trigger = marker.frame.locator("[data-slot=navigation-menu-trigger]").last()
  await trigger.focus()
  await trigger.press("Enter")
  const indicator = marker.frame.locator("[data-slot=navigation-menu-indicator]")
  await indicator.waitFor()
  const pointer = (await indicator.boundingBox())!
  const button = (await trigger.boundingBox())!
  assert(Math.abs(pointer.x + pointer.width / 2 - button.x - button.width / 2) < 2)

  const picker = await open("command", "command-multiple")
  await choose(picker.card, "开启")
  const options = picker.frame.getByRole("option")
  await options.nth(0).click()
  await options.nth(1).click()
  const selected = picker.frame.getByRole("option", { selected: true })
  assert.equal(await selected.count(), 2)
  assert.equal(await selected.locator("[data-slot=command-item-indicator]").count(), 2)

  const axis = await open("stepper", "stepper-orientation")
  await choose(axis.card, "vertical")
  const firstStep = axis.frame.locator("[data-slot=stepper-item]").first()
  const circle = (await firstStep.locator("[data-slot=stepper-indicator]").boundingBox())!
  const line = (await firstStep.locator("[data-slot=stepper-separator]").boundingBox())!
  assert(Math.abs(circle.x + circle.width / 2 - line.x - line.width / 2) < 1)

  const stepper = await open("stepper", "stepper-item-completed")
  const step = stepper.frame.locator("[data-slot=stepper-item]").nth(1)
  assert.equal(await step.getAttribute("data-state"), "inactive")
  await choose(stepper.card, "开启")
  assert.equal(await step.getAttribute("data-state"), "completed")
  assert.equal(await step.locator("[data-slot=stepper-indicator]").innerText(), "✓")

  const messages = await open("message-scroller", "message-scroller-autoScroll")
  const viewport = messages.frame.locator("[data-slot=message-scroller-viewport]")
  const append = messages.frame.getByRole("button", { name: "追加动态" })
  for (const enabled of [false, true]) {
    if (enabled) await choose(messages.card, "开启")
    await viewport.evaluate(el => el.scrollTo(0, el.scrollHeight))
    const initialTop = await viewport.evaluate(el => el.scrollTop)
    await append.click()
    const result = await viewport.evaluate(async el => {
      // Message items use content-visibility and the scroller reconciles their
      // final heights in a ResizeObserver animation frame.
      for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame)
      return { top: el.scrollTop, end: el.scrollHeight - el.clientHeight }
    })
    assert(result.end > initialTop)
    assert(Math.abs(result.top - (enabled ? result.end : initialTop)) < 2, JSON.stringify(result))
  }
}
