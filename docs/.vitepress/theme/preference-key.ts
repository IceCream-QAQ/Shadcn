import { name } from "../../../package.json"

export function preferenceKey(preference: "api-style" | "catalog-view" | "theme-preset:v1") {
  const key = `${name}:docs:${preference}`
  if (typeof window !== "undefined") {
    try {
      const previous = `shadcn-vue-ui:docs:${preference}`
      const saved = window.localStorage.getItem(previous)
      if (saved !== null) {
        if (window.localStorage.getItem(key) === null) window.localStorage.setItem(key, saved)
        window.localStorage.removeItem(previous)
      }
    } catch {
      // Preferences are optional when browser storage is unavailable.
    }
  }
  return key
}
