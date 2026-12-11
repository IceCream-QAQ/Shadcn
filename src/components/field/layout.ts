import type { ComputedRef, InjectionKey } from "vue"
import type { FieldVariants } from "./index.js"

export const fieldLayoutKey: InjectionKey<ComputedRef<{ orientation?: FieldVariants["orientation"]; hasColumn: boolean }>> = Symbol("field layout")
