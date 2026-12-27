import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { resolve } from "node:path"
import tailwind from "@tailwindcss/postcss"
import postcss, { type Declaration, type Rule } from "postcss"
import { transform } from "lightningcss"
import { presetSelector, translateRelations } from "../src/styles/presets/slots"
import { DEFAULT_THEME_STYLE } from "../src/themes/catalog"

const styles = ["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]
const directory = fileURLToPath(new URL("../src/styles/presets/", import.meta.url))
const input = resolve(directory, "../preset-build.css")
const otherStyle = `[data-sv-style]:where(:not([data-sv-style="${DEFAULT_THEME_STYLE}"]))`
const baseGuard = `:not(${otherStyle}, ${otherStyle} *)`
const nestedNova = `:where(${otherStyle}) [data-sv-style="${DEFAULT_THEME_STYLE}"]`

// buttonVariants() also serves standalone markup. On a Nova button the
// registry owns hover, including the case where only an anchor changes color.
export function scopeLegacyButtonHover(rule: Rule) {
  const button = presetSelector("button-variant-default")!
  rule.selector += `:where(:not(${button}${baseGuard}, ${nestedNova} ${button}), [data-sv-class~="sv:hover:bg-primary/90"])`
}

// The templates supply New York defaults. Fill in the properties that Nova's
// registry leaves implicit, on the actual component part.
const popupBorder = "[--sv-popup-border-width:0px] forced-colors:[--sv-popup-border-width:1px]"
const novaAdjustments: Record<string, string> = {
  "combobox-content": popupBorder + " w-[var(--reka-combobox-trigger-width,200px)] max-w-(--reka-combobox-content-available-width)",
  "context-menu-content": popupBorder,
  "menubar-content": popupBorder,
  "select-content": "data-[align-trigger=true]:animate-none",
  "select-item-indicator": "[&_[data-slot=select-item-indicator-icon]]:text-current",
  // The viewport already pads ungrouped items and the outside of each group.
  "select-group": "px-0 first:pt-0 last:pb-0",
  "switch": "data-[size=sm]:relative data-[size=sm]:after:absolute data-[size=sm]:after:inset-x-0 data-[size=sm]:after:-inset-y-1.5",
  "tooltip-content": "max-w-[min(var(--sv-container-xs,20rem),var(--reka-tooltip-content-available-width,100vw))] text-wrap wrap-anywhere",
}

// Toggle and ToggleGroupItem share their pressed colors in toggleVariants.
// Limit the registry's neutral background and hover styles to the off state.
function togglePresetClasses(part: string, classes: string) {
  if (part === "toggle-group-item") {
    // Count actual toggle items and use the leading/trailing edge in either reading direction.
    classes = classes.replaceAll(":first:", ":toggle-item-first:").replaceAll(":last:", ":toggle-item-last:")
      .replaceAll(":rounded-l-", ":rounded-s-").replaceAll(":rounded-r-", ":rounded-e-")
  }
  return classes.split(/\s+/)
    .filter(token => !/^(?:aria-pressed|data-\[state=on\]):(?:bg-muted|text-foreground)$/.test(token))
    .map(token => token === "bg-transparent" || token.startsWith("hover:") ? "not-button-selected:" + token : token)
    .join(" ")
}

function componentPresetClasses(part: string, classes: string) {
  // An arbitrary badge font size leaves New York's text-xs line height behind.
  if (part === "badge")
    return classes.replace("text-[0.625rem]", "text-[0.625rem]/[var(--sv-tw-leading,1.5)]")
  // A native listbox gets its height from the number of visible rows and has no disclosure arrow.
  if (part === "native-select") return classes.split(/\s+/)
    .map(token => /(?:^|:)(?:h|pr)-/.test(token) ? "not-data-[listbox]:" + token : token).join(" ")
  // alertVariants() also styles standalone markup with a direct SVG. Extend its
  // icon rules to the component's slot, keeping SVG sizing on the graphic.
  if (part === "alert" || part === "alert-title" || part.startsWith("alert-variant-")) {
    const slotRules = classes.split(/\s+/).filter(token => token.includes("svg")).map(token => token
      .replaceAll("has-[>svg]", "has-[>[data-slot=alert-icon]:not(:empty)]")
      .replaceAll("*:[svg]:", "*:data-[slot=alert-icon]:")
      .replaceAll("*:[svg:not([class*=size-])]:", "[&>[data-slot=alert-icon]_svg:not([class*=size-])]:"))
    return [classes, ...slotRules].join(" ")
  }
  if (part === "toggle" || part === "toggle-group-item" || part.startsWith("toggle-variant-"))
    return togglePresetClasses(part, classes)
  return classes
}

// The registry files are unmodified MIT-licensed sources from unovue/shadcn-vue,
// apps/v4/registry/styles at eba11c3b87259a46826c6372bb794ef7fcc98127.
// Share identical recipes between presets while retaining the registry's order.
async function recipes(selected: string[]) {
  const parts = new Map<string, Map<string, string[]>>()
  const defaultsByStyle = new Map<string, Record<string, string>>()
  const files = await Promise.all(selected.map(name => readFile(resolve(directory, `registry/style-${name}.css`), "utf8")))
  files.forEach((css, index) => {
    const defaults: Record<string, string> = {}
    defaultsByStyle.set(selected[index], defaults)
    const root = postcss.parse(css)
    root.walkAtRules("apply", rule => {
      const parent = rule.parent
      if (parent?.type !== "rule" || !/^\.cn-[\w-]+$/.test(parent.selector))
        throw new Error(`Unexpected registry selector in style-${selected[index]}.css`)
      const part = parent.selector.slice(4)
      const variants = parts.get(part) ?? new Map<string, string[]>()
      let classes = componentPresetClasses(part, rule.params.trim())
      if (selected[index] === "nova" && novaAdjustments[part]) {
        if (part === "combobox-content")
          classes = classes.replace("min-w-36", "min-w-[min(calc(var(--spacing)*36),var(--reka-combobox-content-available-width,100vw))]")
        classes += " " + novaAdjustments[part]
      }
      classes = collectPartDefaults(part, classes, defaults)
      const names = variants.get(classes) ?? []
      names.push(selected[index])
      variants.set(classes, names)
      parts.set(part, variants)
    })
  })
  return { parts, defaultsByStyle }
}

// Raw corner references in the create registry use its multiplicative radius
// scale, including inside min() and calc(). Use the package's semantic radius.
const radiusScale: Record<string, string> = {
  xs: "0.4", sm: "0.6", md: "0.8", lg: "1", xl: "1.4", "2xl": "1.8", "3xl": "2.2", "4xl": "2.6",
}

// Title metrics inherit from the nearest preset even when different card
// styles are nested. Keep the registry's compact-card size on the same path.
function cardTitleTypography(classes: string, defaults: Record<string, string>) {
  const tokens = classes.split(/\s+/)
  const size = tokens.find(token => /^text-(xs|sm|base|lg|xl|\d+xl)$/.test(token))
  if (!size) throw new Error(`Missing registry card-title size: ${classes}`)
  const leading = tokens.find(token => token.startsWith("leading-"))
  const compact = tokens.find(token => token.startsWith("group-data-[size=sm]/card:text-"))
  const smallSize = compact?.split(":").pop() ?? size
  const lineHeight = leading ?? size + "--line-height"
  defaults["--sv-card-title-size"] = `var(--sv-${size})`
  defaults["--sv-card-title-small-size"] = `var(--sv-${smallSize})`
  defaults["--sv-card-title-leading"] = `var(--sv-${lineHeight})`
  return tokens.filter(token => token !== size && token !== leading && token !== compact).join(" ")
}

function controlRounding(part: string, classes: string, defaults: Record<string, string>) {
  const tokens = classes.split(/\s+/)
  const rounded = tokens.find(token => token.startsWith("rounded-"))
  let radius = "var(--sv-round-control-radius)"
  if (rounded === "rounded-full") radius = "calc(infinity * 1px)"
  else if (rounded) {
    radius = rounded === "rounded-none" ? "0px" : `var(--radius-${rounded.slice(8)})`
    if (part === "slider-track") radius = `var(--sv-custom-radius,${radius})`
  }
  defaults[`--sv-${part}-radius`] = radius
  return tokens.filter(token => token !== rounded).join(" ")
}

// Put static part defaults on the theme root. Conditional utilities (focus,
// hover, invalid, orientation, etc.) continue to match the component itself.
function collectPartDefaults(part: string, recipe: string, defaults: Record<string, string>) {
  if (part === "card-title") return cardTitleTypography(recipe, defaults)
  let tokens = recipe.split(/\s+/)
  if (part === "dropdown-menu-content") {
    const padding = tokens.find(token => /^p-[\d.]+$/.test(token))
    defaults["--sv-dropdown-padding-units"] = padding?.slice(2) ?? "0"
    return tokens.filter(token => token !== padding).join(" ")
  }
  if (part === "tabs-trigger") {
    const activeShadow = "group-data-[variant=default]/tabs-list:data-active:shadow-sm"
    defaults["--sv-tabs-trigger-shadow"] = tokens.includes(activeShadow) ? "var(--sv-custom-shadow)" : "var(--sv-custom-shadow,0 0 #0000)"
    return tokens.filter(token => token !== activeShadow).join(" ")
  }
  if (part === "switch" || part === "select-trigger" || part === "slider-thumb") {
    const shadow = tokens.find(token => /^shadow-(?:xs|sm|md)$/.test(token))
    const fallback = shadow ? "var(--sv-custom-shadow)" : "var(--sv-custom-shadow,0 0 #0000)"
    defaults[`--sv-${part}-shadow`] = fallback
    // An outer md thumb shadow must yield to a nested preset's sm or zero.
    if (part === "slider-thumb") {
      defaults["--sv-slider-thumb-preset-elevation"] =
        shadow === "shadow-sm" ? "var(--sv-custom-shadow,var(--sv-shadow-sm))" : fallback
    }
    const templateShadow = part === "slider-thumb" ? "shadow-sm" : "shadow-xs"
    tokens = tokens.filter(token => token !== templateShadow)
  }
  if (part === "slider-thumb") {
    defaults["--sv-slider-thumb-border-width"] = tokens.includes("border") ? "1px" : "0px"
    defaults["--sv-slider-thumb-border-style"] = tokens.includes("border-none") ? "none" : "solid"
    defaults["--sv-slider-thumb-ring-width"] = tokens.includes("ring-1") ? "1px" : "0px"
    tokens = tokens.filter(token => token !== "border").map(token => {
      if (token === "border-none") return "[border-style:var(--sv-slider-thumb-border-style,solid)]"
      if (token === "ring-1") return "ring-[length:var(--sv-slider-thumb-ring-width,0px)]"
      return token
    })
  }
  const classes = tokens.join(" ")
  return part === "switch-thumb" || part === "slider-track" || part === "slider-thumb"
    ? controlRounding(part, classes, defaults) : classes
}

function prefixed(classes: string) {
  return classes.split(/\s+/).map(token => "sv:" + token
    .replaceAll("[&>[data-slot]:not(:has(~[data-slot]))]:", "button-group-last:")
    .replaceAll("*:data-[slot=select-trigger]:", "button-group-select:")
    .replaceAll("[&>[data-slot=select-trigger]:focus-visible]:", "button-group-select:focus-visible:")
    .replaceAll("*:[[role=combobox]]:", "button-group-combobox:")
    .replaceAll("[.border-b]:", "with-border-b:")
    .replaceAll("[.border-t]:", "with-border-t:")
    .replaceAll("data-[size=default]", "preset-default-size")).join(" ")
}

function namespaceVariable(name: string) {
  if (name === "--available-height") return "--reka-combobox-content-available-height"
  if (/^--(?:card-spacing|cell-size|cell-radius|drawer-(?:inset|bleed-background|stacked-shadow)|tw-.+|radius|primary|secondary|foreground|muted|sidebar-(?:border|accent)|spacing)$/.test(name))
    return "--sv-" + name.slice(2)
  return name
}

// Preserve permanent circles, full pills and flush joined corners when a
// custom radius is chosen. Square design presets still accept a custom radius.
function customizableRadius(property: string, value: string) {
  return /^border-(?:radius|(?:top|bottom|start|end)-(?:left|right|start|end)-radius)$/.test(property)
    && !/infinity|9999px|50%|100%|inherit/.test(value)
    && !(property !== "border-radius" && /^0(?:px|rem)?$/.test(value))
}

export async function buildPresetStyles(mode: "base" | "optional" = "optional"): Promise<string> {
  const selected = mode === "base" ? [DEFAULT_THEME_STYLE] : styles
  function novaSelectors(target: string) {
    const scope = mode === "base" ? "" : nestedNova + " "
    const guard = mode === "base" ? baseGuard : ""
    return [`${scope}${target}${guard}:where(:not([data-sv-class]))`, `${scope}:where(${target}[data-sv-class])${guard}`]
  }
  function scoped(names: string[], target: string) {
    if (mode === "base") return novaSelectors(target).join(", ")
    const scopes = names.map(name => name === DEFAULT_THEME_STYLE
      ? nestedNova
      : `[data-sv-style="${name}"]`)
    return (scopes.length === 1 ? scopes[0] : `:is(${scopes.join(",")})`) + " " + target
  }
  const scale = Object.entries(radiusScale).map(([step, factor]) => `--radius-${step}:calc(var(--sv-radius)*${factor});`).join("\n")
  const lines = [
    '@import "tailwindcss/theme.css" layer(preset-tokens) prefix(sv);',
    '@reference "tw-animate-css";',
    '@reference "./registry.css";',
    '@reference "./theme.css";',
    '@custom-variant dark (&:where(.sv-dark, .sv-dark *));',
    '@custom-variant with-border-b (&[class~="sv:border-b"]);',
    '@custom-variant with-border-t (&[class~="sv:border-t"]);',
    '@custom-variant preset-default-size (&:is([data-size=default], :not([data-size])));',
    `@theme inline { ${scale} }`,
  ]
  const { parts, defaultsByStyle } = await recipes(selected)
  if (mode === "optional") {
    // A nested legacy scope falls back to the utilities in the Vue templates.
    const legacy: Record<string, string> = {}
    for (const defaults of defaultsByStyle.values())
      for (const name of Object.keys(defaults)) legacy[name] = "initial"
    legacy["--sv-slider-thumb-preset-elevation"] = "var(--sv-shadow-sm)"
    defaultsByStyle.set("new-york", legacy)
  }
  for (const [style, defaults] of defaultsByStyle) {
    const scope = mode === "base" ? ":root,:host" : `[data-sv-style="${style}"]`
    const declarations = Object.entries(defaults).map(([name, value]) => `${name}:${value};`)
    lines.push(`${scope} { ${declarations.join("\n")} }`)
  }

  // Clear New York defaults that the registry replaces, including the left
  // offset on menu indicators that the create presets position on the right.
  for (const [parts, reset] of [
    [["card", "alert-dialog-content", "dialog-content"], "border-0 rounded-none shadow-none"],
    [["input", "native-select", "textarea", "button", "checkbox", "tabs-list"], "rounded-none shadow-none"],
    [["tabs-trigger"], "rounded-none data-[state=inactive]:shadow-none"],
    [["context-menu-item-indicator", "dropdown-menu-item-indicator"], "left-auto"],
  ] as const) {
    for (const part of parts) lines.push(`${scoped(selected, presetSelector(part)!)} { @apply ${prefixed(reset)}; }`)
  }
  lines.push(`${scoped(selected, '[data-sv-ui][data-slot$="-title"]')} { font-family:var(--sv-font-heading,var(--sv-font-sans,sans-serif)); }`)
  if (mode === "base") {
    const outermost = ':where([data-sv-ui]):not(:where([data-sv-ui] *, [class~="sv:font-mono"], [class~="sv:font-serif"]))'
    lines.push(`${scoped(selected, outermost)} { font-family:var(--sv-font-sans); }`)
  }

  for (const [part, variants] of parts) {
    const selector = presetSelector(part)
    if (!selector) continue
    for (const [classes, names] of variants) {
      // Separate these branches before expanding :hover and descendant rules.
      // CSS nesting would wrap a selector list in :is(), giving caller-class
      // elements the higher specificity too.
      const targets: string[] = []
      if (novaAdjustments[part] || part === "button-variant-default") {
        if (names.includes("nova")) targets.push(...novaSelectors(selector))
        const others = names.filter(name => name !== "nova")
        if (others.length) targets.push(scoped(others, selector) + `:where(:not(${nestedNova} *))`)
      } else {
        targets.push(scoped(names, selector))
      }
      for (const target of targets) lines.push(`${target} { @apply ${prefixed(classes)}; }`)
      if (part === "toggle") {
        // Each separated item has the same corners as a standalone toggle.
        const radius = classes.split(/\s+/).find(token => token.startsWith("rounded-"))
        if (radius)
          lines.push(`${scoped(names, presetSelector("toggle-group-item")! + ':not([data-spacing="0"])')} { @apply sv:${radius}; }`)
      }
      if (part === "button") {
        const roundIcon = classes.split(/\s+/).find(token => /^rounded-(?:2xl|3xl|4xl|full)$/.test(token))
        if (roundIcon)
          lines.push(`${scoped(names, selector + '[data-size^="icon"]')} { @apply sv:${roundIcon}; }`)
      }
    }
  }

  const { root } = await postcss([tailwind({ optimize: false })]).process(lines.join("\n"), { from: input })
  const defaults = new Map<string, string>()
  root.walkAtRules("layer", layer => {
    if (layer.params === "preset-tokens")
      layer.walkDecls(decl => { defaults.set(decl.prop, decl.value) })
    layer.remove()
  })
  // Keyframes and core Tailwind property registrations come from style.css.
  // Only the additional backdrop-filter properties are needed by these skins.
  const frames = new Map<string, string>()
  root.walkAtRules("keyframes", rule => {
    frames.set(rule.params, "sv-" + rule.params)
    rule.remove()
  })
  root.walkAtRules("property", rule => {
    if (rule.params.startsWith("--tw-backdrop-")) rule.params = namespaceVariable(rule.params)
    else rule.remove()
  })
  const intrinsicRadii = new WeakSet<Declaration>()
  root.walkRules(rule => {
    rule.selector = translateRelations(rule.selector)
    if (/\[data-slot="(?:switch|switch-thumb|avatar|avatar-image|avatar-fallback|radio-group-item|radio-group-indicator|slider-thumb)"\]$|\[data-size\^="icon"\]$/.test(rule.selector))
      rule.walkDecls(/radius$/, decl => { intrinsicRadii.add(decl) })
  })
  root.walkDecls(decl => {
    decl.prop = namespaceVariable(decl.prop)
    decl.value = decl.value
      .replace(/var\(--radius-(xs|sm|md|lg|xl|2xl|3xl|4xl)\)/g, (_, step: string) => `calc(var(--sv-radius)*${radiusScale[step]})`)
      .replace(/--[\w-]+/g, namespaceVariable)
      // Some registry utilities need theme tokens not referenced by the base
      // bundle. Inline their defaults so host density/font overrides still win.
      .replace(/var\((--sv-[\w-]+)\)/g, (value, key: string) => defaults.has(key) ? `var(${key},${defaults.get(key)})` : value)
    if (decl.prop === "animation" || decl.prop === "animation-name")
      decl.value = decl.value.replace(/[\w-]+/g, token => frames.get(token) ?? token)
    if (!intrinsicRadii.has(decl) && customizableRadius(decl.prop, decl.value))
      decl.value = `var(--sv-custom-radius,${decl.value})`
    if (decl.prop === "--sv-tw-shadow") {
      decl.value = `var(--sv-custom-shadow,${decl.value})`
      if (decl.parent?.type === "rule" && decl.parent.selector.includes('[data-slot="slider-thumb"]'))
        decl.value = `var(--sv-slider-thumb-preset-elevation,${decl.value})`
    }
  })
  return transform({
    filename: input,
    code: Buffer.from(root.toString()),
    minify: true,
    targets: { chrome: 111 << 16, safari: (16 << 16) | (4 << 8), firefox: 128 << 16 },
  }).code.toString()
}
