<script setup lang="ts">
import type { SelectContentEmits, SelectContentProps, SelectRootEmits, SelectRootProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { SelectRoot, useForwardProps } from "reka-ui"
import { Fragment, h, type EmitsToProps, type FunctionalComponent, type HTMLAttributes, type VNode, type VNodeChild } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { ContentOutlet, renderContent, type RenderContent } from "../../lib/render-content.js"
import { labelSlotKey, type Entry, type OptionEntry } from "./declarations.js"
import { labelNode } from "./labels.js"
import type { ResolvedOptionLabel, SelectEntry, SelectOption, SelectOptionGroup } from "./options.js"
import type { OptionValue } from "./values.js"
import { useOptionCollection } from "./collection.js"
import SelectTrigger from "./SelectTrigger.vue"
import SelectValue from "./SelectValue.vue"
import SelectContent from "./SelectContent.vue"
import SelectItem from "./SelectItem.vue"
import SelectGroup from "./SelectGroup.vue"
import SelectLabel from "./SelectLabel.vue"
import SelectSeparator from "./SelectSeparator.vue"

defineOptions({ name: "SSelect", inheritAttrs: false })

type Scope = { modelValue: any; open: boolean }
type OptionScope = { option: SelectOption; label: ResolvedOptionLabel }
const props = withDefaults(defineProps<SelectRootProps<any> & {
  options?: readonly SelectEntry[]
  contentProps?: SelectContentProps & HTMLAttributes & EmitsToProps<SelectContentEmits>
  ariaLabel?: string
  placeholder?: string
  size?: "sm" | "default"
  renderOption?: RenderContent<OptionScope>
  renderValue?: RenderContent<{ modelValue: any }>
}>(), { open: undefined })
const emit = defineEmits<SelectRootEmits<any>>()
const slots = defineSlots<{
  default?(scope: Scope): VNode[]
  options?(): VNode[]
  option?(scope: OptionScope): VNode[]
  "group-label"?(scope: { group: SelectOptionGroup; label: ResolvedOptionLabel }): VNode[]
  value?(scope: { modelValue: any }): VNode[]
}>()
const forwarded = useForwardProps(reactiveOmit(props, "options", "contentProps", "ariaLabel", "placeholder", "size", "by",
  "modelValue", "defaultValue", "open", "defaultOpen", "renderOption", "renderValue"))
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const { publicValue, boxedValue, entriesFrom, Layout, equalBoxes, updateModel, renderLabel, SelectedLabels } =
  useOptionCollection(props, value => emit("update:modelValue", value), "s-select")

function contentPosition(entries: readonly Entry[]) {
  if (props.contentProps?.position !== "item-aligned") return "popper"
  const hasAnchor = entries.some(entry => !entry.disabled &&
    (!("options" in entry) || entry.options.some(option => !option.disabled)))
  return hasAnchor ? "item-aligned" : "popper"
}

// When options arrive after opening an empty list, Reka still has focus on
// the trigger. Hand the first arrow key to its live list instead of reopening.
function focusOpenList(event: KeyboardEvent) {
  if (!open.value || event.defaultPrevented) return
  event.preventDefault()
  const trigger = event.currentTarget as HTMLElement
  const list = trigger.ownerDocument.getElementById(trigger.getAttribute("aria-controls") ?? "")
  const items = list?.querySelectorAll<HTMLElement>('[role="option"]:not([data-disabled])')
  if (items?.length) {
    const selected = list?.querySelector<HTMLElement>('[role="option"][data-state="checked"]:not([data-disabled])')
    const item = selected ?? items[event.key === "ArrowUp" ? items.length - 1 : 0]
    item.focus()
  }
}

function itemNode(option: OptionEntry, index: number, disabled = false) {
  const textValue = option.textValue ?? (!option[labelSlotKey] && typeof option.label === "string" ? option.label : undefined)
  return h(SelectItem, { ...option.attrs, key: option.key ?? index, value: option.value, disabled: disabled || option.disabled, textValue },
    () => renderLabel(option, label => {
      const scope = { option, label }
      const custom = option.renderLabel ?? props.renderOption
      return slots.option?.(scope) ?? (custom != null ? renderContent(custom, scope) : labelNode(label))
    }, () => textValue))
}
const Items: FunctionalComponent<{ entries: readonly Entry[] }> = ({ entries }) => entries.map((entry, index) => {
  if (!("options" in entry)) return itemNode(entry, index)
  return h(Fragment, { key: entry.key ?? index }, [
    index > 0 && "options" in entries[index - 1] ? h(SelectSeparator) : null,
    h(SelectGroup, { ...entry.attrs, "aria-disabled": entry.disabled || undefined }, () => [
      h(SelectLabel, null, () => renderLabel(entry, label => slots["group-label"]?.({ group: entry, label }) ?? labelNode(label))),
      ...entry.options.map((option, i) => itemNode(option, i, entry.disabled)),
    ]),
  ])
})
</script>

<template>
  <Layout v-slot="{ entries, flat, selected }" :entries="entriesFrom(slots.default?.({ modelValue: publicValue, open }) ?? slots.options?.())">
    <!-- @vue-generic {OptionValue | string | null} -->
    <SelectRoot data-sv-ui data-slot="select" v-bind="forwarded" :open="open" :by="equalBoxes"
      :model-value="!multiple && !selected.length ? null : boxedValue"
      @update:open="open = $event" @update:model-value="updateModel($event, flat)">
      <SelectTrigger v-bind="$attrs" :aria-label="ariaLabel" :size="size" @keydown.down.up="focusOpenList">
        <SelectValue :placeholder="placeholder">
          <slot name="value" :model-value="publicValue">
            <ContentOutlet v-if="renderValue != null" :content="renderValue" :scope="{ modelValue: publicValue }" />
            <SelectedLabels v-else :selected="selected" />
          </slot>
        </SelectValue>
      </SelectTrigger>
      <SelectContent v-bind="contentProps" :open="!!open" :position="contentPosition(entries)">
        <Items :entries="entries" />
      </SelectContent>
    </SelectRoot>
  </Layout>
</template>
