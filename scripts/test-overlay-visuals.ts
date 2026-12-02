import assert from "node:assert/strict"
import type { Page } from "playwright-core"

// These failures were visible only after opening a layer or moving a slide.
// Exercise the documentation's actual controls inside their preview viewport.
export async function checkOverlayVisuals(page: Page, base: string) {
  await page.setViewportSize({ width: 1280, height: 900 })
  async function openCard(slug: string, anchor: string, choice?: string) {
    await page.goto(new URL("components/" + slug + ".html#" + anchor, base).href)
    const card = page.locator('.property-card[data-entry="' + anchor + '"]')
    await card.scrollIntoViewIfNeeded()
    const preview = card.frameLocator("iframe")
    const stage = preview.locator(".property-surface[data-ready]")
    await stage.waitFor()
    if (choice) {
      const radio = card.getByRole("radio", { name: choice, exact: true })
      if (!await radio.isChecked()) {
        const previous = await stage.getAttribute("data-ready")
        await radio.check()
        await preview.locator('.property-surface[data-ready]:not([data-ready="' + previous + '"])').waitFor()
      }
    }
    await card.evaluate(el => el.scrollIntoView({ block:"center" }))
    const frame = await (await card.locator("iframe").elementHandle())?.contentFrame()
    assert(frame)
    return frame
  }

  for (const outerScroll of [false, true]) {
    const frame = await openCard("dialog","prop-dialog-scrollable",outerScroll ? "开启" : "关闭")
    await frame.getByRole("button",{name:"查看详情"}).click()
    const dialog = frame.getByRole("dialog")
    await dialog.waitFor()
    assert(await dialog.evaluate((el, outer) => {
      const close = el.querySelector("[data-slot=dialog-close]")!.getBoundingClientRect()
      const scroller = outer ? el.closest<HTMLElement>("[data-slot=dialog-overlay]") : el
      if (!scroller || close.top < 0 || close.bottom > innerHeight || scroller.scrollHeight <= scroller.clientHeight) return false
      scroller.scrollTop = scroller.scrollHeight
      const paragraphs = el.querySelectorAll("p")
      const end = paragraphs[paragraphs.length - 1].getBoundingClientRect()
      return end.bottom <= innerHeight + 1 && end.bottom > 0
    },outerScroll), "Both ends of a long dialog must be reachable")
  }

  const drawer = await openCard("drawer","prop-drawer-snapPoints")
  await drawer.getByRole("button",{name:"查看详情"}).click()
  async function atSnap(fraction: number) {
    await drawer.waitForFunction(fraction => {
      const rect = document.querySelector("[data-slot=drawer-content]")?.getBoundingClientRect()
      return rect && Math.abs(innerHeight - rect.top - innerHeight * fraction) < 2
    },fraction)
  }
  await atSnap(.3)
  const bounds = await drawer.getByRole("dialog").boundingBox()
  assert(bounds)
  const x = bounds.x + bounds.width / 2
  await page.mouse.move(x, bounds.y + 20)
  await page.mouse.down()
  await page.mouse.move(x, bounds.y - bounds.height * .5, {steps:16})
  await page.mouse.up()
  await atSnap(.85)

  const carousel = await openCard("carousel","prop-carousel-orientation","vertical")
  const region = carousel.getByRole("region")
  const next = carousel.getByRole("button",{name:"下一项"})
  assert(await next.isEnabled())
  await region.press("ArrowDown")
  await carousel.waitForFunction(() => {
    const viewport = document.querySelector("[data-slot=carousel-content]")!.getBoundingClientRect()
    const second = document.querySelectorAll("[data-slot=carousel-item]")[1].getBoundingClientRect()
    return Math.abs(viewport.height - second.height) < 1 && Math.abs(viewport.top - second.top) < 20
  })

  const sonner = await openCard("sonner","prop-toaster-closeButton","开启")
  const appearance = page.locator(".VPSwitchAppearance:visible").first()
  const wasDark = await page.locator("html").evaluate(el => el.classList.contains("dark"))
  if (!wasDark) await appearance.click()
  try {
    await sonner.getByRole("button",{name:"保存草稿"}).click()
    const notification = sonner.locator('[data-sonner-theme="dark"] [data-sonner-toast]').first()
    await notification.waitFor()
    assert(await notification.evaluate(el =>
      getComputedStyle(el.querySelector("[data-close-button]")!).color === getComputedStyle(el).color,
    ), "The dark toast's close icon must use its foreground color")
  } finally {
    if (!wasDark) await appearance.click()
  }

  await page.setViewportSize({width:390,height:844})
  const toast = await openCard("toast","prop-toast-toaster-duration","5000")
  await toast.getByRole("button",{name:"添加通知"}).click()
  await toast.waitForFunction(() => {
    const rect = document.querySelector<HTMLElement>("[data-reka-collection-item][data-state=open]")?.getBoundingClientRect()
    return rect && rect.width > 0 && rect.left >= 0 && rect.right <= innerWidth + 1
  })

  const scroll = await openCard("scroll-area","prop-scroll-area-scrollbars","vertical")
  const scrollCard = page.locator('[data-entry="prop-scroll-area-scrollbars"]')
  const observed = await scroll.evaluateHandle(() => {
    const messages: string[] = []
    const listener = (event: ErrorEvent) => { messages.push(event.message) }
    window.addEventListener("error", listener)
    return { messages, stop: () => window.removeEventListener("error", listener) }
  })
  try {
    for (const axis of ["both", "horizontal", "both"]) {
      const stage = scroll.locator(".property-surface[data-ready]")
      const previous = await stage.getAttribute("data-ready")
      await scrollCard.getByRole("radio",{name:axis,exact:true}).check()
      await scroll.locator('.property-surface[data-ready]:not([data-ready="' + previous + '"])').waitFor()
      await scroll.waitForFunction(both => {
        const corner = document.querySelector<HTMLElement>("[data-slot=scroll-area-corner]")
        if (!both) return !corner
        const x = document.querySelector<HTMLElement>("[data-slot=scroll-area-scrollbar][data-orientation=horizontal]")
        const y = document.querySelector<HTMLElement>("[data-slot=scroll-area-scrollbar][data-orientation=vertical]")
        return corner && x && y && corner.offsetWidth > 0 && corner.offsetWidth === y.offsetWidth
          && corner.offsetHeight === x.offsetHeight && Math.abs(y.offsetTop + y.offsetHeight - corner.offsetTop) <= 1
      },axis === "both")
    }
    await scroll.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    assert.deepEqual(await observed.evaluate(value => value.messages), [], "Mounting both scrollbars must finish outside ResizeObserver delivery")
  } finally {
    await observed.evaluate(value => value.stop())
    await observed.dispose()
  }
}
