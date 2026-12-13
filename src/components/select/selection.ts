import type { ButtonHTMLAttributes, ComponentPublicInstance, VNode } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import type { RenderContent } from "../../lib/render-content.js"
import type { ResolvedOptionLabel, SelectEntry, SelectOption, SelectOptionGroup } from "./options.js"

// Preserve InstanceType for consumers of the original SFCs. An abstract
// constructor leaves Vue's generic call signature in charge of template inference.
export type WithChoiceInstance<T extends (...args: never[]) => { __ctx?: { slots: unknown; emit: unknown } }> =
  T & (abstract new () => Omit<ComponentPublicInstance, "$props" | "$slots" | "$emit"> & Readonly<Parameters<T>[0]> & {
    $props: Parameters<T>[0]
    $slots: NonNullable<ReturnType<T>["__ctx"]>["slots"]
    $emit: NonNullable<ReturnType<T>["__ctx"]>["emit"]
  })

// A prebuilt array can give group entries a synthetic `value?: undefined`.
// Read only the child values of groups, retaining real undefined option values.
export type ChoiceEntry = SelectEntry<DisplayAble, unknown>
type OptionValue<Option> = Option extends { value: infer V } ? V : never
type EntryValue<Item> = Item extends { options: readonly (infer Child)[] } ? OptionValue<Child> : OptionValue<Item>

// The mapped form also provides per-option contextual types for inline renderLabel.
type Entries<Values extends readonly unknown[]> = {
  readonly [K in keyof Values]: SelectEntry<DisplayAble, Values[K]>
}
type ConfiguredValue<Values extends readonly unknown[], Item> = [Item] extends [never] ? Values[number] : EntryValue<Item>
export type ChoiceValue<Values extends readonly unknown[], Fallback, Item> =
  [ConfiguredValue<Values, Item>] extends [never] ? Fallback : NoInfer<ConfiguredValue<Values, Item>>
export type SelectionInput<Value, Multiple extends boolean, Clear> =
  Multiple extends true ? readonly Value[] : Value | null | Clear
export type SelectionUpdate<Value, Multiple extends boolean, Reset extends boolean, Clear> =
  Multiple extends true ? Value[] : Reset extends true ? Value | Clear : Value

type OptionScope<Value> = { option: SelectOption<DisplayAble, Value>; label: ResolvedOptionLabel }
type ValueScope<Value, Multiple extends boolean, Clear> = {
  modelValue: SelectionInput<Value, Multiple, Clear> | (Multiple extends true ? never : undefined)
}
type TriggerAttributes = Pick<ButtonHTMLAttributes,
  "id" | "title" | "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid" | "aria-errormessage" | "onFocus" | "onBlur">

// The trigger receives these through $attrs. Only the selection props are consumed here.
export interface SelectionProps<Values extends readonly unknown[], Multiple extends boolean, Clear, Item extends ChoiceEntry, Selected>
  extends /* @vue-ignore */ TriggerAttributes {
  options?: Entries<Values> | readonly Item[]
  // The explicit boolean also keeps Vue's runtime casting for bare attributes.
  multiple?: Multiple & boolean
  modelValue?: SelectionInput<Selected, NoInfer<Multiple>, NoInfer<Clear>>
  defaultValue?: SelectionInput<Selected, NoInfer<Multiple>, NoInfer<Clear>>
  by?: string | ((a: Selected, b: Selected) => boolean)
  ariaLabel?: string
  placeholder?: string
  renderOption?: RenderContent<OptionScope<Selected>>
  renderValue?: RenderContent<ValueScope<Selected, Multiple, Clear>>
}
export interface SelectionSlots<Value, Multiple extends boolean, Clear> {
  default?(scope: ValueScope<Value, Multiple, Clear> & { open: boolean }): VNode[]
  option?(scope: OptionScope<Value>): VNode[]
  "group-label"?(scope: { group: SelectOptionGroup<DisplayAble, Value>; label: ResolvedOptionLabel }): VNode[]
  value?(scope: ValueScope<Value, Multiple, Clear>): VNode[]
}
