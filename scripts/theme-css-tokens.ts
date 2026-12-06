import { DEFAULT_THEME_STYLE, themeStyles, type ThemeStyle } from "../src/themes/catalog"
import fonts from "../src/styles/presets/fonts/sources.json"

export const baseStyle = themeStyles.find(style => style.id === DEFAULT_THEME_STYLE)!

export function styleTokens(style: ThemeStyle) {
  const legacy = style.id === "new-york"
  return `--sv-font-sans: ${style.fontFamily};
    --sv-default-font-family: var(--sv-font-sans);
    --sv-font-heading: ${style.headingFamily};
    --sv-radius: ${style.radius / 16}rem;
    --sv-button-padding-y-units: ${legacy ? 2 : 0};
    --sv-preset-popup-border-width: ${legacy ? "1px" : "0px"};
    --sv-select-icon-opacity: ${legacy ? 0.5 : 1};
    --sv-round-control-radius: ${style.id === "sera" ? "0px" : "calc(infinity * 1px)"};`
}

const latin = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
export function fontFaceRules(entry: "base" | "optional") {
  return fonts.fonts.filter(face => {
    const family = `"SV ${face.family}"`
    const neededByDefault = baseStyle.fontFamily.includes(family) || baseStyle.headingFamily.includes(family)
    return entry === "base" ? neededByDefault : !neededByDefault
  }).map(face => `@font-face {
    font-family: "SV ${face.family}"; font-style: normal; font-weight: ${face.weight.join(" ")}; font-display: swap;
    src: url("./theme-fonts/${face.file}") format("woff2"); unicode-range: ${latin};
  }`).join("\n")
}
