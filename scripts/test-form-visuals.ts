import assert from "node:assert/strict"
import type { Page } from "playwright-core"

export async function checkFormVisuals(page: Page, base: string) {
  async function example(slug: string, anchor: string, choice: string) {
    await page.goto(new URL("components/" + slug + ".html#prop-" + anchor, base).href)
    const card = page.locator('[data-entry="prop-' + anchor + '"]')
    const frame = card.frameLocator("iframe")
    const surface = frame.locator(".property-surface[data-ready]")
    await surface.waitFor()
    const radio = card.getByRole("radio", { name: choice, exact: true })
    if (!await radio.isChecked()) {
      const previous = await surface.getAttribute("data-ready")
      await radio.check()
      await frame.locator('.property-surface[data-ready]:not([data-ready="' + previous + '"])').waitFor()
    }
    return frame
  }

  const native = await example("native-select", "native-select-multiple", "开启")
  const list = native.getByRole("listbox")
  assert(await list.evaluate(element => {
    const select = element as HTMLSelectElement
    return [...select.options].every(option => option.getBoundingClientRect().bottom <= select.getBoundingClientRect().bottom + 1)
  }), "The single-line select height clipped the native listbox")
  assert.equal(await native.locator("[data-slot=native-select-icon]").count(), 0)
  await list.selectOption(["review", "done"])
  assert.deepEqual(await list.evaluate(element => [...(element as HTMLSelectElement).selectedOptions].map(o => o.value)), ["review", "done"])
  assert(await list.evaluate(element => {
    const options = (element as HTMLSelectElement).options
    return getComputedStyle(options[0]).backgroundColor !== getComputedStyle(options[1]).backgroundColor
  }), "Selected rows in a native listbox should be visually distinguishable")

  const partial = await example("checkbox", "checkbox-modelValue", "半选")
  const check = partial.getByRole("checkbox")
  assert.equal(await check.getAttribute("aria-checked"), "mixed")
  const glyph = check.locator("svg")
  const height = () => glyph.evaluate(el => (el as SVGSVGElement).getBBox().height)
  assert.equal(await height(), 0, "A mixed checkbox should draw a horizontal dash")
  await check.click()
  assert.equal(await check.getAttribute("aria-checked"), "true")
  assert(await height() > 0, "A checked checkbox should draw the checkmark")

  const combo = await example("combobox", "combobox-clearable", "开启")
  await combo.locator(".property-surface button").first().click()
  const search = combo.locator("input[role=combobox]")
  await search.fill("草")
  const cancel = combo.getByRole("button", {name:"Clear search"})
  await cancel.waitFor()
  const inputBox = await search.boundingBox()
  const clearBox = await cancel.boundingBox()
  assert(inputBox && clearBox)
  assert(clearBox.x >= inputBox.x + inputBox.width - 1 && Math.abs(clearBox.y + clearBox.height / 2 - inputBox.y - inputBox.height / 2) < 2,
    "The clear button must sit next to the search field on the same line")
  await cancel.click()
  assert.equal(await search.inputValue(), "")

  const form = await example("form", "form-field-validateOnBlur", "开启")
  const title = form.getByRole("textbox", {name:"工单标题"})
  assert(await title.evaluate(el => parseFloat(getComputedStyle(el).borderTopWidth) > 0), "The empty field must be visible before validation")
  await title.fill("字")
  await title.press("Tab")
  await form.getByText("至少两个字", {exact:true}).waitFor()

  const otp = await example("input-otp", "input-otp-maxlength", "8")
  const viewport = page.locator('[data-entry="prop-input-otp-maxlength"] iframe')
  await viewport.evaluate(element => (element as HTMLIFrameElement).contentWindow!.postMessage({
    channel:"sv-property-demo", kind:"theme", attrs:{"data-sv-style":"sera"}, dark:true, style:"",
  }, location.origin))
  await otp.locator('html[data-sv-style="sera"] link[data-property-presets]').evaluate(async element => {
    const link = element as HTMLLinkElement
    if (!link.sheet) await new Promise(resolve => link.addEventListener("load", resolve, {once:true}))
  })
  const cells = otp.locator('[data-slot="input-otp-slot"]')
  for (const width of [283, 353, 650]) {
    await viewport.evaluate((element, width) => { (element as HTMLIFrameElement).style.width = width + "px" }, width)
    const boxes = await cells.evaluateAll(nodes => nodes.map(node => {
      const {left, right, width, height} = node.getBoundingClientRect()
      return {left, right, width, height}
    }))
    assert.equal(boxes.length, 8)
    assert(boxes[0].left >= 0 && boxes[7].right <= width, "The OTP cells must fit inside the preview")
    assert(Math.max(...boxes.map(box => box.width)) - Math.min(...boxes.map(box => box.width)) < 1)
    if (width === 650) assert.equal(boxes[0].width, boxes[0].height, "Wide layouts retain the preset's square cells")
  }
  await viewport.evaluate(element => { (element as HTMLIFrameElement).style.width = "283px" })
  const code = otp.getByRole("textbox")
  await code.fill("01234567")
  assert.deepEqual(await cells.allTextContents(), [..."01234567"])
  await code.press("Home")
  await code.press("ArrowRight")
  await otp.locator('[data-slot="input-otp-slot"][data-active="true"]').waitFor()
}
