<script setup lang="ts">
import type { ComboboxRootEmits, ComboboxRootProps } from "reka-ui"
import { ComboboxRoot, useFilter, useForwardPropsEmits } from "reka-ui"
import { computed, h, type VNode } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { optionNodes, selectionLabel, type SelectEntry, type SelectOption } from "../select/options.js"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import { useControllableState } from "../../lib/controllable.js"
import Button from "../button/Button.vue"
import ComboboxAnchor from "./ComboboxAnchor.vue"
import ComboboxTrigger from "./ComboboxTrigger.vue"
import ComboboxInput from "./ComboboxInput.vue"
import ComboboxList from "./ComboboxList.vue"
import ComboboxEmpty from "./ComboboxEmpty.vue"
import ComboboxItem from "./ComboboxItem.vue"
import ComboboxGroup from "./ComboboxGroup.vue"

defineOptions({ name: "SCombobox", inheritAttrs: false })

const props = defineProps<ComboboxRootProps & {
  options?: readonly SelectEntry[]
  placeholder?: string
  search?: string
  defaultSearch?: string
  renderOption?: RenderContent<{ option: SelectOption }>
}>()
const emits = defineEmits<ComboboxRootEmits & { "update:search": [value: string] }>()
const searchText = useControllableState(() => props.search, () => props.defaultSearch ?? "", value => emits("update:search", value))
const slots = defineSlots<{
  default?(scope: { open: boolean; modelValue: Exclude<ComboboxRootProps["modelValue"], undefined> }): VNode[]
  option?(scope: { option: SelectOption }): VNode[]
  empty?(): VNode[]
}>()
const { contains } = useFilter({ sensitivity: "base" })
const visible = computed(() => {
  const entries = props.options ?? []
  if (props.ignoreFilter || !searchText.value) return entries
  const matches = (option: SelectOption) => contains(option.label, searchText.value)
  return entries.flatMap((entry): SelectEntry[] => {
    if (!("options" in entry)) return matches(entry) ? [entry] : []
    const options = entry.options.filter(matches)
    return options.length ? [{ ...entry, options }] : []
  })
})
const Options = () => optionNodes(visible.value, (option, key, disabled) => h(ComboboxItem, {
  key, value: option.value, disabled: disabled || option.disabled, textValue: option.label,
}, () => slots.option?.({ option }) ?? renderContent(option.renderLabel ?? props.renderOption ?? option.label, { option })),
(group, key, children) => h(ComboboxGroup, { key, heading: group.label }, children))

const forwarded = useForwardPropsEmits(reactiveOmit(props, "options", "placeholder", "search", "defaultSearch", "renderOption"), emits)
</script>

<template>
  <ComboboxRoot
    v-slot="slotProps"
    data-sv-ui
    data-slot="combobox"
    v-bind="forwarded" :ignore-filter="!$slots.default && options !== undefined || ignoreFilter"
  >
    <slot v-bind="slotProps">
      <ComboboxAnchor as-child><ComboboxTrigger as-child>
        <Button type="button" variant="outline" v-bind="$attrs">{{ selectionLabel(options ?? [], slotProps.modelValue, by) || placeholder }}</Button>
      </ComboboxTrigger></ComboboxAnchor>
      <ComboboxList>
        <ComboboxInput v-model="searchText" :placeholder="placeholder" :aria-label="placeholder ?? 'Search'" />
        <ComboboxEmpty><slot name="empty">No results.</slot></ComboboxEmpty>
        <Options />
      </ComboboxList>
    </slot>
  </ComboboxRoot>
</template>
