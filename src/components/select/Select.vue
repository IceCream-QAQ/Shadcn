<script setup lang="ts" generic="
  Value = never, Multiple extends boolean = false, Clearable extends boolean = false,
  const Clear extends string | number | symbol | null = null, Values extends readonly unknown[] = Value[], Fallback = unknown,
  Item extends ChoiceEntry = never
">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { SelectContentEmits, SelectContentProps, SelectRootEmits, SelectRootProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { SelectRoot, Slot, VisuallyHidden, useForwardProps } from "reka-ui"
import { Fragment, h, nextTick, useTemplateRef, type EmitsToProps, type FunctionalComponent, type HTMLAttributes, type VNode, type VNodeChild } from "vue"
import ClearButton from "../input/ClearButton.vue"
import { useControllableState } from "../../lib/controllable.js"
import { ContentOutlet, renderContent } from "../../lib/render-content.js"
import { labelSlotKey, type Entry, type OptionEntry } from "./declarations.js"
import { labelNode } from "./labels.js"
import type { ChoiceEntry, ChoiceValue, SelectionProps, SelectionSlots, SelectionUpdate } from "./selection.js"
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

type Selected = ChoiceValue<Values, Fallback, Item>
type RootProps = Omit<SelectRootProps, "modelValue" | "defaultValue" | "multiple" | "by">
const props = withDefaults(defineProps<RootProps & SelectionProps<Values, Multiple, Clear, Item, Selected> & {
  locale?: LocaleValue
  contentProps?: SelectContentProps & HTMLAttributes & EmitsToProps<SelectContentEmits>
  size?: "sm" | "default"
  clearable?: Clearable & boolean
  clearLabel?: string
  clearValue?: Clear
}>(), { open: undefined })
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<SelectRootEmits<NoInfer<SelectionUpdate<Selected, Multiple, Clearable, Clear>>> &
  { "before-clear": [event: MouseEvent]; clear: [event: MouseEvent] }>()
const slots = defineSlots<SelectionSlots<Selected, Multiple, Clear> & { options?(): VNode[] }>()
const forwarded = useForwardProps(reactiveOmit(props, "locale", "options", "contentProps", "ariaLabel", "placeholder", "size", "by",
  "modelValue", "defaultValue", "open", "defaultOpen", "renderOption", "renderValue", "clearable", "clearLabel", "clearValue"))
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const clearValue = () => props.clearValue ?? null
const { publicValue, boxedValue, entriesFrom, Layout, equalBoxes, updateModel, renderLabel, SelectedLabels } =
  useOptionCollection(props, value => emit("update:modelValue", value), "s-select", value => !!props.clearable && Object.is(value, clearValue()))
const trigger = useTemplateRef<InstanceType<typeof SelectTrigger>>("trigger")
function clear(event: MouseEvent) {
  if (props.disabled) return
  emit("before-clear", event)
  if (event.defaultPrevented) return
  updateModel(props.multiple ? [] : clearValue())
  emit("clear", event)
  nextTick(() => trigger.value?.$el?.focus({ preventScroll: true }))
}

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
      <component :is="clearable ? 'div' : Slot" v-bind="clearable ? { 'data-sv-ui': '', 'data-slot': 'select-control', class: 'sv:inline-flex sv:min-w-0 sv:items-center sv:gap-1' } : {}">
        <SelectTrigger ref="trigger" v-bind="$attrs" :aria-label="ariaLabel" :size="size" @keydown.down.up="focusOpenList">
          <SelectValue :placeholder="placeholder">
            <slot name="value" :model-value="publicValue">
              <ContentOutlet v-if="renderValue != null" :content="renderValue" :scope="{ modelValue: publicValue }" />
              <SelectedLabels v-else :selected="selected" />
            </slot>
          </SelectValue>
        </SelectTrigger>
        <ClearButton v-if="clearable && (Array.isArray(boxedValue) ? boxedValue.length : boxedValue != null)" data-slot="select-clear"
          :label="clearLabel ?? messages.clearSelection" :disabled="disabled" @click="clear" />
      </component>
      <SelectContent v-bind="contentProps" :open="!!open" :position="contentPosition(entries)">
        <Items :entries="entries" />
      </SelectContent>
      <!-- Reka provides the form select for named fields. An unnamed field still participates in validation. -->
      <VisuallyHidden v-if="required && !name" as-child feature="fully-hidden">
        <input required tabindex="-1" aria-hidden="true" :value="selected.length ? 'selected' : ''" :disabled="disabled"
          :form="typeof $attrs.form === 'string' ? $attrs.form : undefined" @invalid.prevent="trigger?.$el?.focus()" />
      </VisuallyHidden>
    </SelectRoot>
  </Layout>
</template>
