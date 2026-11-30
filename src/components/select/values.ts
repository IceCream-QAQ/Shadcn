import { markRaw, toRaw } from "vue"
import { isEqual } from "ohash"

// Reka reserves the empty string for clearing and interprets arrays as multiple selections.
// A box represents exactly one option; the native form control still sees its submitted string.
export class OptionValue {
  constructor(readonly value: any) { markRaw(this) }

  toString(): string {
    if (this.value == null) return ""
    try { return String(this.value) } catch { return Object.prototype.toString.call(this.value) }
  }
}

export function sameValue(a: any, b: any, by?: string | ((a: any, b: any) => boolean)): boolean {
  if (Object.is(toRaw(a), toRaw(b))) return true
  if (typeof by === "function") return by(a, b)
  if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return false
  if (typeof by === "string") return by in a && by in b && Object.is(a[by], b[by])
  try {
    return isEqual(toRaw(a), toRaw(b))
  } catch {
    // Opaque values such as promises and weak maps can only match by identity.
    return false
  }
}
