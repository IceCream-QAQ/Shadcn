import assert from "node:assert/strict"
import type { Page } from "playwright-core"

export async function checkPresetRendering(page: Page, base: string) {
  await page.goto(base + "?presets")
  const group = page.locator("#preset-controls")
  const picker = group.getByLabel("Test preset")
  const popup = page.locator(".preset-popup")
  await popup.waitFor()
  await page.addStyleTag({ content: "#preset-controls *, .preset-popup { transition: none !important }" })

  const titleHeight = { nova: 22, vega: 24, maia: 24, lyra: 20, mira: 20, luma: 24, sera: 28, rhea: 24, "new-york": 16 }
  for (const dark of [false, true]) {
    await page.evaluate(dark => document.documentElement.classList.toggle("sv-dark", dark), dark)
    for (const [style, lineHeight] of Object.entries(titleHeight)) {
      await picker.selectOption(style)
      if (["luma", "rhea", "sera"].includes(style)) {
        const [plain, clearable] = await group.locator("#grouped-selects [data-sv-part=select-trigger]").evaluateAll(triggers =>
          triggers.map(trigger => {
            const css = getComputedStyle(trigger)
            const bounds = trigger.getBoundingClientRect()
            const [before, after] = trigger.closest('[role="group"]')!.querySelectorAll('[data-variant="outline"]')
            return {
              radius: css.borderRadius, border: css.borderLeftWidth, color: css.borderRightColor,
              padding: css.paddingInlineStart,
              gaps: [bounds.left - before.getBoundingClientRect().right, after.getBoundingClientRect().left - bounds.right],
            }
          }))
        assert.deepEqual(clearable, plain, style)
        assert.deepEqual(clearable.gaps, [0, 0], style)
        assert.equal(clearable.radius, "0px", style)
        assert.equal(clearable.border, "0px", style)
      }
      const legacy = style === "new-york"
      const actual = await group.evaluate(el => {
        const css = (selector: string) => getComputedStyle(el.querySelector(selector)!)
        const hasShadow = (selector: string) => /[1-9][\d.]*px/.test(css(selector).getPropertyValue("--sv-tw-shadow"))
        return {
          input: css('[aria-label="Standalone input"]').color,
          textarea: css('[aria-label="Standalone textarea"]').color,
          cardInput: css('[aria-label="Card input"]').color,
          padding: css("#preset-button").paddingTop,
          caller: css("#padded-button").paddingTop,
          nested: css("#nested-button").paddingTop,
          title: css("[data-slot=card-title]").lineHeight,
          icon: css("[data-slot=select-trigger-icon]").opacity,
          switchShadow: hasShadow('[aria-label="Switch"]'),
          explicitShadow: hasShadow('[aria-label="Explicit shadow"]'),
          selectShadow: hasShadow("[data-sv-part=select-trigger]"),
          sliderShadow: hasShadow("[data-slot=slider-thumb]"),
          tabShadow: hasShadow('[role=tab][aria-selected=true]'),
        }
      })
      assert.deepEqual(actual, {
        input: "rgb(226, 54, 156)", textarea: "rgb(226, 54, 156)", cardInput: "rgb(57, 170, 202)",
        padding: legacy ? "8px" : "0px", caller: "12px", nested: "8px",
        title: lineHeight + "px", icon: legacy ? "0.5" : "1",
        switchShadow: legacy || style === "vega", explicitShadow: true, selectShadow: legacy || style === "vega",
        sliderShadow: ["vega", "maia", "luma", "rhea", "new-york"].includes(style),
        tabShadow: ["nova", "vega", "new-york"].includes(style),
      }, style)
      assert.equal(await popup.evaluate(el => getComputedStyle(el).borderTopWidth), legacy ? "1px" : "0px", style)
    }
  }

  const shapes = group.locator('[aria-label="Switch"] [data-slot=switch-thumb], [data-slot=slider-track], [data-slot=slider-thumb]')
  const radii = () => shapes.evaluateAll(els => els.map(el => getComputedStyle(el).borderTopLeftRadius))
  const fullRounding = await radii()
  await picker.selectOption("sera")
  assert.deepEqual(await radii(), ["0px", "0px", "0px"])
  await group.getByLabel("Custom radius").check()
  assert.deepEqual(await radii(), fullRounding, "Saved custom radii retain the original full rounding")
  await group.getByLabel("Custom radius").uncheck()
  await group.evaluate(el => {
    // A Vega ancestor supplies its own leading, full corners and control shadow.
    document.documentElement.dataset.svStyle = "vega"
    el.dataset.svStyle = "sera"
  })
  assert.deepEqual(await radii(), ["0px", "0px", "0px"])
  assert.equal(await group.locator("[data-slot=card-title]").evaluate(el => getComputedStyle(el).lineHeight), "28px")
  assert.equal(await group.getByRole("switch", { name: "Switch", exact: true })
    .evaluate(el => /[1-9][\d.]*px/.test(getComputedStyle(el).getPropertyValue("--sv-tw-shadow"))), false)
  await page.emulateMedia({ forcedColors: "active" })
  try {
    assert.deepEqual(await popup.evaluate(el => [getComputedStyle(el).borderTopWidth, getComputedStyle(el).boxShadow]), ["1px", "none"])
  } finally {
    await page.emulateMedia({ forcedColors: "none" })
  }
}
