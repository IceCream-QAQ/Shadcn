import type { ObjectDirective } from "vue"

export type TextareaAutosize = boolean | { minRows?: number; maxRows?: number }
type Settings = TextareaAutosize | undefined
export function textareaBounds(settings: TextareaAutosize, rows: unknown, decorated: boolean) {
  const positive = (value: unknown, fallback: number) => {
    const n = Number(value)
    return Number.isFinite(n) && n > 0 ? Math.max(1, Math.floor(n)) : fallback
  }
  const options = typeof settings === "object" ? settings : {}
  const min = positive(options.minRows, positive(rows, 1))
  const max = positive(options.maxRows, 0)
  const height = (count: number) => `calc(${count}lh + var(--sv-textarea-box, calc(var(--sv-spacing, .25rem) * 4 + ${decorated ? 0 : 2}px)))`
  return { "--sv-textarea-min-height": height(min), "--sv-textarea-max-height": max ? height(Math.max(min, max)) : "none" }
}

// Native field-sizing handles wrapping and edits. Browsers without it measure the same native editor.
function observe(el: HTMLTextAreaElement) {
  let frame = 0
  let width = -1
  const native = CSS.supports("field-sizing", "content")
  function measure() {
    frame = 0
    const css = getComputedStyle(el)
    const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom)
    const border = parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth)
    const borderBox = css.boxSizing === "border-box"
    function set(name: string, value: string) {
      if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value)
    }
    set("--sv-textarea-box", (borderBox ? padding + border : 0) + "px")
    if (!native) {
      el.style.removeProperty("--sv-textarea-height")
      set("--sv-textarea-height", el.scrollHeight + (borderBox ? border : -padding) + "px")
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(measure) }
  const resize = new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === width) return
    width = entry.contentRect.width
    schedule()
  })
  resize.observe(el)
  el.addEventListener("input", schedule)
  if (!native) el.ownerDocument.fonts?.addEventListener("loadingdone", schedule)
  measure()
  return {
    update: schedule,
    stop() {
      resize.disconnect()
      cancelAnimationFrame(frame)
      el.removeEventListener("input", schedule)
      if (!native) el.ownerDocument.fonts?.removeEventListener("loadingdone", schedule)
      el.style.removeProperty("--sv-textarea-box")
      el.style.removeProperty("--sv-textarea-height")
    },
  }
}
const observers = new WeakMap<HTMLTextAreaElement, ReturnType<typeof observe>>()
function sync(el: HTMLTextAreaElement, settings: Settings) {
  const active = observers.get(el)
  if (!settings) { active?.stop(); observers.delete(el) }
  else if (active) active.update()
  else observers.set(el, observe(el))
}
export const autosizeTextarea: ObjectDirective<HTMLTextAreaElement, Settings> = {
  mounted: (el, { value }) => sync(el, value),
  updated: (el, { value }) => sync(el, value),
  beforeUnmount: el => sync(el, false),
}
