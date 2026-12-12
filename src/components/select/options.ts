import type { AcceptableValue } from "reka-ui"
import type { BoundRenderContent } from "../../lib/render-content.js"
import type { DisplayAble } from "../../lib/display-able.js"
import type { VNodeChild } from "vue"
import type { DisplayValue } from "../../lib/display-able.js"

export type ResolvedOptionLabel = DisplayValue

export interface SelectOption<Label = DisplayAble, Value = any> {
  value: Value
  label: Label
  disabled?: boolean
  key?: PropertyKey
  textValue?: string
  renderLabel?: BoundRenderContent<{ option: SelectOption<Label, Value>; label: Label extends string ? string : ResolvedOptionLabel }>
}

export interface SelectOptionGroup<Label = DisplayAble, Value = any> {
  key?: PropertyKey
  label: Label
  disabled?: boolean
  options: readonly SelectOption<Label, Value>[]
}
export type SelectEntry<Label = DisplayAble, Value = any> = SelectOption<Label, Value> | SelectOptionGroup<Label, Value>

// Searchable controls and native <option> elements use plain text labels.
export type TextOption = SelectOption<string, AcceptableValue>
export type TextEntry = SelectEntry<string, AcceptableValue>

export function optionKey(option: TextEntry, index: number) {
  if (option.key !== undefined) return option.key
  if ("options" in option) return option.label
  return typeof option.value === "string" || typeof option.value === "number" ? option.value : index
}

export function optionNodes(entries: readonly TextEntry[], item: (option: TextOption, key: PropertyKey, disabled?: boolean) => VNodeChild,
  group: (entry: SelectOptionGroup<string, AcceptableValue>, key: PropertyKey, children: () => VNodeChild[]) => VNodeChild) {
  return entries.map((entry, index) => "options" in entry
    ? group(entry, optionKey(entry, index), () => entry.options.map((option, i) => item(option, optionKey(option, i), entry.disabled)))
    : item(entry, optionKey(entry, index)))
}
