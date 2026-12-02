/** Native labels activate button controls. Delegate to the control for custom non-labelable tags. */
export function activateControlLabel(event: MouseEvent, control: HTMLElement | undefined, disabled: boolean | undefined) {
  if ((event.currentTarget as HTMLLabelElement).control || event.defaultPrevented || disabled || !(control instanceof HTMLElement)) return
  if (control.hasAttribute("data-disabled") || control.getAttribute("aria-disabled") === "true") return
  if (event.target instanceof Element && event.target.closest("a[href], button, input, select, textarea")) return
  control.focus()
  control.click()
}
