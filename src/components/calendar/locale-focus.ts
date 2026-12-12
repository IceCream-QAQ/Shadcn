import { nextTick, useTemplateRef, watch, type Ref } from "vue"

/** Changing the first weekday can move a date into a different Vue row and replace its focused button. */
export function useCalendarLocaleFocus(locale: Readonly<Ref<string>>) {
  const grids = useTemplateRef<HTMLElement>("grids")
  watch(locale, () => {
    const grid = grids.value
    const focused = grid?.ownerDocument.activeElement
    if (!grid || !(focused instanceof HTMLElement) || !grid.contains(focused) || !focused.hasAttribute("data-reka-calendar-cell-trigger")) return
    const value = focused.dataset.value
    const outside = focused.hasAttribute("data-outside-view")
    nextTick(() => {
      if (!grid.isConnected || focused.isConnected || grid.ownerDocument.activeElement !== grid.ownerDocument.body) return
      const cells = grid.querySelectorAll<HTMLElement>("[data-reka-calendar-cell-trigger]:not([data-disabled])")
      Array.from(cells).find(cell => cell.dataset.value === value && cell.hasAttribute("data-outside-view") === outside)?.focus({ preventScroll: true })
    })
  })
}
