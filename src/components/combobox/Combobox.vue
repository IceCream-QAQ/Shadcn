<script setup lang="ts" generic="
  Value = never, Multiple extends boolean = false, Reset extends boolean = false,
  const Clear = null, Values extends readonly unknown[] = Value[], Fallback = unknown, Item extends ChoiceEntry = never
">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { ComboboxRootEmits, ComboboxRootProps } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { Check, ChevronDown, X } from "@lucide/vue"
import { ComboboxCancel, ComboboxRoot as RekaComboboxRoot, useFilter, useForwardProps } from "reka-ui"
import { h, type FunctionalComponent, type VNode } from "vue"
import { ContentOutlet, renderContent } from "../../lib/render-content.js"
import { useControllableState } from "../../lib/controllable.js"
import { useOptionCollection } from "../select/collection.js"
import type { Entry, OptionEntry } from "../select/declarations.js"
import { labelNode } from "../select/labels.js"
import type { ChoiceEntry, ChoiceValue, SelectionProps, SelectionSlots, SelectionUpdate } from "../select/selection.js"
import { OptionValue } from "../select/values.js"
import Button from "../button/Button.vue"
import ComboboxAnchor from "./ComboboxAnchor.vue"
import ComboboxTrigger from "./ComboboxTrigger.vue"
import ComboboxInput from "./ComboboxInput.vue"
import ComboboxList from "./ComboboxList.vue"
import ComboboxEmpty from "./ComboboxEmpty.vue"
import ComboboxItem from "./ComboboxItem.vue"
import ComboboxItemIndicator from "./ComboboxItemIndicator.vue"
import ComboboxGroup from "./ComboboxGroup.vue"
import ComboboxViewport from "./ComboboxViewport.vue"
import ComboboxFormFields from "./ComboboxFormFields.vue"

defineOptions({ name: "SCombobox", inheritAttrs: false })
type Selected = ChoiceValue<Values, Fallback, Item>
type RootProps = Omit<ComboboxRootProps<unknown, unknown>,
  "modelValue" | "defaultValue" | "multiple" | "by" | "resetModelValueOnClear" | "clearValue">
const props = withDefaults(defineProps<RootProps & SelectionProps<Values, Multiple, Clear, Item, Selected> & {
  locale?: LocaleValue
  searchPlaceholder?: string
  search?: string
  defaultSearch?: string
  clearable?: boolean
  resetModelValueOnClear?: Reset & boolean
  clearValue?: () => (Multiple extends true ? readonly Selected[] | null | undefined : Clear)
}>(), { open: undefined })
const { messages } = useComponentLocale(() => props.locale)
const ComboboxRoot = useLocaleRoot(RekaComboboxRoot)
const emits = defineEmits<Omit<ComboboxRootEmits<NoInfer<Selected>>, "update:modelValue"> & {
  "update:modelValue": [value: NoInfer<SelectionUpdate<Selected, Multiple, Reset, Clear>>]
  "update:search": [value: string]
}>()
const slots = defineSlots<SelectionSlots<Selected, Multiple, Clear> & { empty?(): VNode[] }>()
const query = useControllableState(() => props.search, () => props.defaultSearch ?? "", value => emits("update:search", value))
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emits("update:open", value))
const { publicValue, boxedValue, entriesFrom, Layout, equalBoxes, updateModel, renderLabel, searchText, SelectedLabels } =
  useOptionCollection(props, value => emits("update:modelValue", value), "s-combobox")
const forwarded = useForwardProps(reactiveOmit(props, "locale", "options", "ariaLabel", "placeholder", "searchPlaceholder",
  "search", "defaultSearch", "clearable", "renderOption", "renderValue", "name", "modelValue", "defaultValue", "open", "defaultOpen", "by", "ignoreFilter"))
const { contains } = useFilter({ sensitivity: "base" })
const matches = (option: OptionEntry) => !query.value || props.ignoreFilter || contains(searchText(option), query.value)
function item(option: OptionEntry, key: PropertyKey, disabled?: boolean) {
  return h(ComboboxItem, { ...option.attrs, key, value: option.value, disabled: disabled || option.disabled, textValue: option.textValue }, () => [
    renderLabel(option, label => {
      const scope = { option, label }
      const custom = option.renderLabel ?? props.renderOption
      return slots.option?.(scope) ?? (custom == null ? labelNode(label) : renderContent(custom, scope))
    }, () => option.textValue),
    h(ComboboxItemIndicator, null, () => h(Check, { "aria-hidden": true, class: "sv:size-4" })),
  ])
}
const Options: FunctionalComponent<{ entries: readonly Entry[] }> = ({ entries }) => entries.map((entry, index) => {
  if (!("options" in entry)) return matches(entry) ? item(entry, entry.key ?? index) : null
  const children = entry.options.flatMap((option, i) => matches(option) ? [item(option, option.key ?? i, entry.disabled)] : [])
  return children.length ? h(ComboboxGroup, { ...entry.attrs, key: entry.key ?? index, "aria-disabled": entry.disabled || undefined }, {
    heading: () => renderLabel(entry, label => slots["group-label"]?.({ group: entry, label }) ?? labelNode(label)),
    default: () => children,
  }) : null
})
function openOnArrow(event: KeyboardEvent) {
  if (open.value || props.disabled || event.defaultPrevented || event.repeat) return
  event.preventDefault()
  const trigger = event.currentTarget as HTMLButtonElement
  trigger.click()
}
function unwrap(value: any) { return value instanceof OptionValue ? value.value : value }
</script>

<template>
  <Layout :entries="entriesFrom(slots.default?.({ open, modelValue: publicValue }))" v-slot="{ entries, selected }">
    <!-- @vue-generic {any, any} -->
    <ComboboxRoot data-sv-ui data-slot="combobox" v-bind="forwarded" :model-value="boxedValue"
      :open="open" :by="equalBoxes" ignore-filter
      @update:model-value="updateModel($event)" @update:open="open = $event"
      @invalid="emits('invalid', unwrap($event))" @highlight="emits('highlight', $event && { ...$event, value: unwrap($event.value) })">
      <ComboboxAnchor as-child>
        <ComboboxTrigger as-child>
          <Button type="button" variant="outline" v-bind="{ ...$attrs, ...(ariaLabel == null ? {} : { 'aria-label': ariaLabel }) }" @keydown.down.up="openOnArrow">
            <slot name="value" :model-value="publicValue">
              <ContentOutlet v-if="renderValue != null" :content="renderValue" :scope="{ modelValue: publicValue }" />
              <SelectedLabels v-else :selected="selected" />
            </slot>
            <ChevronDown aria-hidden="true" class="sv:size-4 sv:opacity-50" />
          </Button>
        </ComboboxTrigger>
      </ComboboxAnchor>
      <ComboboxList>
        <ComboboxInput v-model="query" :display-value="() => ''" :placeholder="searchPlaceholder ?? placeholder"
          :aria-label="searchPlaceholder ?? placeholder ?? messages.search">
          <ComboboxCancel v-if="clearable && query" data-sv-ui data-slot="combobox-clear" type="button" :aria-label="messages.clearSearch"
            class="sv:inline-flex sv:size-6 sv:shrink-0 sv:items-center sv:justify-center sv:rounded-sm sv:text-muted-foreground sv:hover:bg-accent sv:hover:text-foreground"
            @click="query = ''"><X aria-hidden="true" class="sv:size-3.5" /></ComboboxCancel>
        </ComboboxInput>
        <ComboboxViewport class="sv:max-h-72 sv:overflow-y-auto">
          <Options :entries="entries" />
          <ComboboxEmpty><slot name="empty">{{ messages.noResults }}</slot></ComboboxEmpty>
        </ComboboxViewport>
      </ComboboxList>
      <ComboboxFormFields v-if="name" :name="name" :value="publicValue" :multiple="multiple" :required="required" :disabled="disabled" />
    </ComboboxRoot>
  </Layout>
</template>
