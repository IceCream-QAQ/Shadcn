// Registry marker names refer to the Reka base. Most have the same data-slot
// in New York. These selectors bridge the differences without a runtime plugin.
const owned = "[data-sv-ui]"
// as-child triggers and form controls forward data-slot, while data-sv-part
// stays on the underlying styled surface.
const surfaces = new Set(["button", "input", "textarea", "select-trigger", "checkbox", "switch", "badge", "native-select", "toggle-group-item"])
const slot = (name: string) => surfaces.has(name)
  ? `${owned}:is([data-slot="${name}"],[data-sv-part="${name}"])`
  : `${owned}[data-slot="${name}"]`
const child = (name: string, selector: string) => `${slot(name)} > ${selector}`
const classToken = (name: string) => `[class~="sv:${name}"]`
const menuItemIndicator = (menu: string) =>
  `${owned}:is([data-slot="${menu}-checkbox-item"], [data-slot="${menu}-radio-item"]) > span:first-child`

const groupButton = `${slot("input-group")} ${slot("button")}`

const aliases: Record<string, string> = {
  "accordion-content-inner": child("accordion-content", "div"),
  "button-group-text": child("button-group", "[role=group]:not([data-slot])[data-sv-ui]"),
  "calendar": `${owned}:is([data-slot=calendar], [data-slot=range-calendar])`,
  "calendar-caption": `${owned}:is([data-slot=calendar-heading], [data-slot=range-calendar-heading])`,
  "calendar-caption-label": `${owned}:is([data-slot=calendar-header], [data-slot=range-calendar-header]) [data-slot=native-select]`,
  "chart-tooltip": `${owned}${classToken("min-w-[8rem]")}${classToken("shadow-xl")}`,
  "combobox-content": slot("combobox-list"),
  "combobox-list": slot("combobox-viewport"),
  "combobox-input": `${slot("command-input-wrapper")}:has(input[role=combobox])`,
  "combobox-label": child("combobox-group", "div[data-sv-ui]:not([data-slot])"),
  "command-dialog": `${slot("dialog-content")}:has(> [data-slot=command])`,
  "command-input-icon": child("command-input-wrapper", "svg"),
  "context-menu-item-indicator": menuItemIndicator("context-menu"),
  "context-menu-subcontent": slot("context-menu-sub-content"),
  "dropdown-menu-item-indicator": menuItemIndicator("dropdown-menu"),
  "dropdown-menu-subcontent": slot("dropdown-menu-sub-content"),
  "drawer-handle": child("drawer-content", "[data-sv-ui]:first-child"),
  "empty-media": slot("empty-icon"),
  "field-title": `div${slot("field-label")}`,
  "field-label": `:is(label${slot("field-label")}, ${slot("field-label")}[class~="sv:group/field-label"])`,
  "input-group-button": groupButton,
  "input-group-input": `input${slot("input-group-control")}`,
  "input-group-textarea": `textarea${slot("input-group-control")}`,
  "input-group-text": child("input-group-addon", "span[data-sv-ui]:not([data-slot])"),
  "input-otp-caret-line": child("input-otp-slot", "div[data-sv-ui] > div[data-sv-ui]"),
  kbd: `kbd${owned}:not([data-slot="kbd-group"])`,
  "menubar-checkbox-item-indicator": child("menubar-checkbox-item", "span:first-child"),
  "menubar-radio-item-indicator": child("menubar-radio-item", "span:first-child"),
  "menubar-label": `${owned}:where([data-slot=menubar-content], [data-slot=menubar-sub-content]) [data-sv-ui]:not([data-slot])[class~="sv:font-medium"]`,
  "navigation-menu-indicator-arrow": child("navigation-menu-indicator", "div"),
  "navigation-menu-trigger-icon": child("navigation-menu-trigger", "svg:last-child"),
  "progress-track": slot("progress"),
  "radio-group": `${slot("radio-group")}:where(:not(:has(> [data-sv-part="toggle-group-item"])))`,
  "toggle-group": `${owned}:is([data-slot="toggle-group"], :is([data-slot="radio-group"], [data-slot="checkbox-group"]):has(> [data-sv-part="toggle-group-item"]))`,
  "questionnaire-choice-content": slot("questionnaire-choice-label"),
  "questionnaire-shortcut": slot("questionnaire-choice-shortcut"),
  "radio-group-indicator-icon": child("radio-group-indicator", "svg"),
  "resizable-handle-icon": child("resizable-handle", "div > svg"),
  "select-item-indicator": child("select-item", "span:first-child"),
  "select-trigger-icon": child("select-trigger", "svg:last-child"),
  "sidebar-gap": `${slot("sidebar")}[data-collapsible] > div:first-child`,
  "sidebar-inner": `${owned}[data-sidebar=sidebar]:not([data-mobile])`,
  "sidebar-menu-skeleton-icon": `${owned}[data-sidebar=menu-skeleton-icon]`,
  "sidebar-menu-skeleton-text": `${owned}[data-sidebar=menu-skeleton-text]`,
  toast: ".sv-toaster[data-sonner-toaster] [data-sonner-toast]",
  "tooltip-arrow": `${slot("tooltip-content")} [data-sv-ui][class~="sv:fill-foreground"]`,
}

// These markers belong to markup absent from this edition, to a different
// primitive implementation, or to the opt-in translucent-menu transform.
const absent = new Set([
  "alert-action", "alert-dialog-media", "avatar-badge", "avatar-group-count",
  "badge-variant-ghost", "badge-variant-link", "calendar-dropdown-root",
  "combobox-chip", "combobox-chip-remove", "combobox-chips", "combobox-item-text", "combobox-trigger-icon",
  "command-input-group", "drawer-footer-base", "drawer-header-base", "drawer-popup", "drawer-swipe-handle",
  "menu-translucent", "navigation-menu-popup", "navigation-menu-positioner",
  "popover-description", "popover-header", "popover-title", "progress-label", "progress-value",
])

function attribute(name: string, value: string, defaultValue = "default") {
  const attribute = `[data-${name}="${value}"]`
  return value === defaultValue ? `:is(${attribute}, :not([data-${name}]))` : attribute
}

export function presetSelector(part: string): string | undefined {
  if (absent.has(part) || part.endsWith("-logical")) return
  if (part === "empty-media-icon" || part === "empty-media-default")
    return aliases["empty-media"] + attribute("variant", part.slice("empty-media-".length))
  if (part === "separator-horizontal" || part === "separator-vertical")
    return slot("separator") + attribute("orientation", part.slice("separator-".length))

  const variant = part.match(/^(.+)-(variant|size|orientation|align|side)-(.+)$/)
  if (!variant) return aliases[part] ?? slot(part)
  const [, base, key, value] = variant
  const target = aliases[base] ?? slot(base)
  if (base === "badge") return target + (value === "default" ? ':is([variant=default], :not([variant]))' : `[variant="${value}"]`)
  if (base === "alert" && key === "variant")
    return target + (value === "destructive" ? classToken("text-destructive") : `:not(${classToken("text-destructive")})`)
  if (base === "toggle" && key === "variant")
    return target + (value === "outline" ? classToken("border-input") : `:not(${classToken("border-input")})`)
  if (base === "toggle" && key === "size")
    return target + classToken(value === "sm" ? "min-w-8" : value === "lg" ? "min-w-10" : "min-w-9")
  if (base === "sidebar-menu-button" && key === "variant") {
    const outline = '[class*="sv:shadow-["]'
    return target + (value === "outline" ? outline : `:not(${outline})`)
  }
  return target + attribute(key, value, base === "button-group" && key === "orientation" ? "horizontal" : "default")
}

// Named groups in the upstream templates aren't always present in New York.
// Target the semantic slot as an alternative to Tailwind's group/peer marker.
export function translateRelations(selector: string) {
  return selector
    .replace(/\.sv\\:(?:group|peer)\\\/([\w-]+)/g, (marker, group: string) => {
      const name = group === "menu-button" ? "sidebar-menu-button" : group === "menu-item" ? "sidebar-menu-item"
        : group === "combobox-content" ? "combobox-list" : group
      return `:is(${marker}, ${slot(name)})`
    })
    .replaceAll('[data-slot="accordion-trigger-icon"]', ':is([data-slot="accordion-trigger-icon"], svg[data-sv-ui]:last-child)')
    .replaceAll('[data-slot="select-trigger-icon"]', ':is([data-slot="select-trigger-icon"], svg[data-sv-ui]:last-child)')
}
