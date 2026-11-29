import type { AcceptableValue } from "reka-ui"
import type { RenderContent } from "../../lib/render-content.js"
import { toRaw, type VNodeChild } from "vue"

export interface SelectOption {
  value: AcceptableValue
  label: string
  disabled?: boolean
  key?: PropertyKey
  renderLabel?: RenderContent<{ option: SelectOption }>
}

export interface SelectOptionGroup {
  key?: PropertyKey
  label: string
  disabled?: boolean
  options: readonly SelectOption[]
}
export type SelectEntry = SelectOption | SelectOptionGroup

export function optionKey(option: SelectEntry, index: number) {
  if (option.key !== undefined) return option.key
  if ("options" in option) return option.label
  return typeof option.value === "string" || typeof option.value === "number" ? option.value : index
}

export function selectionLabel(entries: readonly SelectEntry[], value: AcceptableValue | AcceptableValue[] | undefined, by?: string | ((a: AcceptableValue, b: AcceptableValue) => boolean)) {
  const options = entries.flatMap(entry => "options" in entry ? entry.options : [entry])
  const values = Array.isArray(value) ? value : [value]
  return values.map(selected => {
    if (selected == null) return ""
    return options.find(option => {
      if (typeof by === "function") return by(option.value, selected)
      if (by && typeof option.value === "object" && option.value && typeof selected === "object") return option.value[by] === selected[by]
      return toRaw(option.value) === toRaw(selected)
    })?.label
  }).filter(Boolean).join(", ")
}

export function optionNodes(entries: readonly SelectEntry[], item: (option: SelectOption, key: PropertyKey, disabled?: boolean) => VNodeChild,
  group: (entry: SelectOptionGroup, key: PropertyKey, children: () => VNodeChild[]) => VNodeChild) {
  return entries.map((entry, index) => "options" in entry
    ? group(entry, optionKey(entry, index), () => entry.options.map((option, i) => item(option, optionKey(option, i), entry.disabled)))
    : item(entry, optionKey(entry, index)))
}
