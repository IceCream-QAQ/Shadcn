import assert from "node:assert/strict"
import type { Page } from "playwright-core"

export async function checkTypedControls(page: Page) {
  const typed = page.getByRole("region", { name: "Typed controls" })
  for (const [id, title] of [["owner", "Pick owner"], ["reviewers", "Find reviewers"]]) {
    const trigger = typed.locator("button#" + id)
    assert.equal(await trigger.getAttribute("title"), title)
    assert.equal(await trigger.getAttribute("aria-invalid"), "true")
    assert.equal(await trigger.getAttribute("aria-describedby"), `choice-help ${id}-description ${id}-error`)
    const label = typed.locator(`label[for="${id}"]`)
    assert.equal(await trigger.getAttribute("aria-label"), id === "owner" ? "Owner" : "Reviewers")
    assert(await label.evaluate((el: HTMLLabelElement) => el.control === document.getElementById(el.htmlFor)))
    await label.click()
    if (id === "owner") assert(await trigger.evaluate(el => document.activeElement === el))
  }
  // Activating the combobox label focuses the trigger, then opens its search input.
  await page.waitForFunction(() => document.activeElement?.matches("[data-slot=combobox-list] input"))
  assert.equal(await page.locator("#focus-log").textContent(), "owner,reviewers")
  await page.keyboard.press("Escape")
  await page.locator("[data-slot=combobox-list]").waitFor({ state: "hidden" })
  assert(await typed.getByRole("progressbar", { name: "Rate" }).isVisible())
  assert(await typed.getByRole("navigation", { name: "Results" }).isVisible())
  for (const [name, label, body] of [
    ["Configured", "Label 0/0", "Panel 0/0"],
    ["Declared", "Pane 0/0", "Content 0/0/0"],
    ["Rendered", "Rendered 0/0", "Body 0/0"],
  ]) {
    const list = typed.getByRole("tablist", { name, exact: true })
    assert(await list.getByRole("tab", { name: label }).isVisible())
    assert(await typed.getByText(body, { exact: true }).isVisible())
  }
  await typed.getByRole("tab", { name: "next", exact: true }).click()
  await typed.getByText("Default next/next", { exact: true }).waitFor()
}
