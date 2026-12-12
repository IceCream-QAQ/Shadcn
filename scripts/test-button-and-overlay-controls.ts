import assert from "node:assert/strict"
import type { Page } from "playwright-core"

export async function checkButtonAndOverlayControls(page: Page) {
  const original = page.viewportSize()!
  const button = (name: string) => page.getByRole("button", { name, exact: true })
  const save = button("Save changes")
  assert.equal(await save.getAttribute("title"), "Save")
  assert.equal(await save.getAttribute("type"), "submit")
  await save.click()
  await save.press("Enter")
  await save.press("Space")
  await button("Subpath").click()
  assert.equal(await page.locator("#native-clicks").textContent(), "4|0")

  const copy = button("Copy sample")
  assert.equal(await copy.getAttribute("title"), "Example")
  await button("复制").waitFor()
  await copy.click()
  await button("已复制").waitFor()
  const announcement = page.locator('[title="Example"] + [aria-live=polite]')
  assert.equal(await announcement.textContent(), "已复制")
  await button("Change copy language").click()
  await button("Copied").waitFor()
  assert.equal(await announcement.textContent(), "Copied")
  assert(await copy.isVisible())

  const panel = page.getByRole("dialog", { name: "Width test" })
  const close = panel.locator('[data-slot="dialog-close"]')
  async function checkPanel(requested: number) {
    await panel.waitFor()
    const bounds = await panel.evaluate(async el => {
      await Promise.all([el, el.parentElement!].flatMap(node => node.getAnimations().map(a => a.finished)))
      const { left, right, width } = el.getBoundingClientRect()
      return { left, right, width, viewport: document.documentElement.clientWidth, overflow: el.scrollWidth - el.clientWidth }
    })
    assert(Math.abs(bounds.width - Math.min(requested, bounds.viewport - 32)) < 1, JSON.stringify(bounds))
    assert(bounds.left >= 15.5 && bounds.right <= bounds.viewport - 15.5, JSON.stringify(bounds))
    assert(bounds.overflow <= 1, JSON.stringify(bounds))
    assert(await close.evaluate(el => el.getBoundingClientRect().right <= innerWidth))
  }

  const trigger = button("Open panel")
  for (const scrollable of [true, false]) {
    await page.getByLabel("Scroll overlay", { exact: true }).setChecked(scrollable)
    await trigger.click()
    for (const width of [320, 375, 390, 1280]) {
      await page.setViewportSize({ width, height: 812 })
      await checkPanel(480)
    }
    await close.click()
    await panel.waitFor({ state: "hidden" })
    await button("Open sheet").click()
    await button("Open nested panel").click()
    await checkPanel(460)
    await page.setViewportSize({ width: 375, height: 812 })
    await checkPanel(460)
    await page.keyboard.press("Escape")
    await panel.waitFor({ state: "hidden" })
    await page.keyboard.press("Escape")
    await page.getByRole("dialog", { name: "Outer sheet" }).waitFor({ state: "hidden" })
  }

  await page.getByLabel("Scroll overlay", { exact: true }).check()
  await page.getByLabel("Long content", { exact: true }).check()
  await trigger.click()
  await checkPanel(480)
  assert(await panel.locator("pre").evaluate(el => el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === "auto"))
  for (const graphic of ["canvas", "svg[aria-label='Square graphic']"]) {
    assert(await panel.locator(graphic).evaluate(el => el.clientWidth === el.clientHeight && el.clientWidth > 0 && el.clientWidth < 375))
  }
  await button("Finish panel").click()
  await panel.waitFor({ state: "hidden" })
  await page.waitForFunction(() => document.activeElement?.textContent === "Open panel")

  const toggle = button("Toggle navigation")
  assert.equal(await toggle.getAttribute("title"), "Navigation")
  await toggle.click()
  const mobile = page.locator('[data-sidebar="sidebar"][data-mobile]')
  await mobile.waitFor()
  assert(await mobile.evaluate(el => el.classList.contains("nav-fixture") && getComputedStyle(el).paddingLeft === "16px"))
  await page.keyboard.press("Escape")
  await mobile.waitFor({ state: "hidden" })
  await page.setViewportSize({ width: 1280, height: 812 })
  await page.locator('[data-slot="sidebar"] .nav-fixture').waitFor({ state: "attached" })
  await page.setViewportSize(original)
}
