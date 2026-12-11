import { Fragment, computed, h, warn, type FunctionalComponent, type VNode, type VNodeChild } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { declaredEntries, type Entry, type OptionEntry } from "./declarations.js"
import { createLabelRenderer, labelNode } from "./labels.js"
import type { SelectEntry } from "./options.js"
import { OptionValue, sameValue } from "./values.js"

interface ChoiceProps {
  modelValue?: any
  defaultValue?: any
  multiple?: boolean
  by?: string | ((a: any, b: any) => boolean)
  options?: readonly SelectEntry[]
  placeholder?: string
}
type Collection = { entries: readonly Entry[]; flat: OptionEntry[]; selected: OptionEntry[] }

export function useOptionCollection(props: ChoiceProps, update: (value: any) => void, owner: string, isClearValue?: (value: any) => boolean) {
  const empty = Symbol("no selection")
  const model = useControllableState<any>(() => props.modelValue,
    () => props.defaultValue === undefined ? (props.multiple ? [] : empty) : props.defaultValue, update)
  const publicValue = computed(() => model.value === empty ? undefined : model.value)
  const boxedValue = computed(() => {
    if (props.multiple) return Array.isArray(model.value) ? model.value.map(value => new OptionValue(value)) : []
    return model.value === empty || isClearValue?.(model.value) ? null : new OptionValue(model.value)
  })
  const reported = new Set<boolean>()
  function entriesFrom(nodes?: VNode[]): readonly Entry[] {
    if (!nodes) return props.options ?? []
    return declaredEntries(nodes, group => {
      if (reported.has(group)) return
      reported.add(group)
      warn(group ? "<s-option-group> only accepts <s-option> children." : `<${owner}> only accepts <s-option> and <s-option-group> children.`)
    })
  }
  const Layout: FunctionalComponent<{ entries: readonly Entry[] }, {}, { default(collection: Collection): VNodeChild }> = ({ entries }, { slots }) => {
    const flat = entries.flatMap(entry => "options" in entry ? entry.options : [entry])
    const values: any[] = boxedValue.value === null ? [] : props.multiple && Array.isArray(model.value) ? model.value : [model.value]
    const selected = values.flatMap(value => flat.find(option => sameValue(option.value, value, props.by)) ?? [])
    return slots.default({ entries, flat, selected })
  }
  function equalBoxes(a: unknown, b: unknown) {
    return a instanceof OptionValue && b instanceof OptionValue && sameValue(a.value, b.value, props.by)
  }
  function updateModel(next: any, options?: readonly OptionEntry[]) {
    function unpack(value: any) {
      if (value instanceof OptionValue) return value.value
      // Native select autofill supplies the serialized option value.
      const option = typeof value === "string" && options?.find(entry => new OptionValue(entry.value).toString() === value)
      return option ? option.value : value
    }
    model.value = Array.isArray(next) ? next.map(unpack) : unpack(next)
  }
  const { render: renderLabel, searchText } = createLabelRenderer()
  const SelectedLabels: FunctionalComponent<{ selected: OptionEntry[] }> = ({ selected }) => selected.length
    ? selected.map((option, index) => h(Fragment, { key: option.key ?? index }, [
      index ? ", " : "", renderLabel(option, labelNode, () => option.textValue ?? props.placeholder),
    ])) : props.placeholder
  return { publicValue, boxedValue, entriesFrom, Layout, equalBoxes, updateModel, renderLabel, searchText, SelectedLabels }
}
