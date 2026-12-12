import type { ComponentPublicInstance, VNode } from "vue"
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

// Infer each entry independently so mixed options keep their union. Only use
// the binding as an inference source when there are no configured values.
type Entries<Values extends readonly unknown[]> = {
  readonly [K in keyof Values]: SelectEntry<DisplayAble, Values[K]>
}
export type ChoiceValue<Values extends readonly unknown[], Fallback> =
  [Values[number]] extends [never] ? Fallback : NoInfer<Values[number]>
export type SelectionInput<Value, Multiple extends boolean, Clear> =
  Multiple extends true ? readonly Value[] : Value | null | Clear
export type SelectionUpdate<Value, Multiple extends boolean, Reset extends boolean, Clear> =
  Multiple extends true ? Value[] : Reset extends true ? Value | Clear : Value

type OptionScope<Value> = { option: SelectOption<DisplayAble, Value>; label: ResolvedOptionLabel }
type ValueScope<Value, Multiple extends boolean, Clear> = {
  modelValue: SelectionInput<Value, Multiple, Clear> | (Multiple extends true ? never : undefined)
}
export interface SelectionProps<Values extends readonly unknown[], Multiple extends boolean, Clear, Fallback> {
  options?: Entries<Values>
  // The explicit boolean also keeps Vue's runtime casting for bare attributes.
  multiple?: Multiple & boolean
  modelValue?: SelectionInput<ChoiceValue<Values, Fallback>, NoInfer<Multiple>, NoInfer<Clear>>
  defaultValue?: SelectionInput<ChoiceValue<Values, Fallback>, NoInfer<Multiple>, NoInfer<Clear>>
  by?: string | ((a: ChoiceValue<Values, Fallback>, b: ChoiceValue<Values, Fallback>) => boolean)
  ariaLabel?: string
  placeholder?: string
  renderOption?: RenderContent<OptionScope<ChoiceValue<Values, Fallback>>>
  renderValue?: RenderContent<ValueScope<ChoiceValue<Values, Fallback>, Multiple, Clear>>
}
export interface SelectionSlots<Value, Multiple extends boolean, Clear> {
  default?(scope: ValueScope<Value, Multiple, Clear> & { open: boolean }): VNode[]
  option?(scope: OptionScope<Value>): VNode[]
  "group-label"?(scope: { group: SelectOptionGroup<DisplayAble, Value>; label: ResolvedOptionLabel }): VNode[]
  value?(scope: ValueScope<Value, Multiple, Clear>): VNode[]
}
