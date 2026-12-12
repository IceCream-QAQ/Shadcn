<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { DateFormatter, getLocalTimeZone, toCalendarDate, today, type DateValue } from "@internationalized/date"
import { CalendarIcon, X } from "@lucide/vue"
import type { DateRange } from "reka-ui"
import { computed, nextTick, shallowRef, useTemplateRef, watch, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { DisplayContent } from "../../lib/display.js"
import Button from "../button/Button.vue"
import Popover from "../popover/Popover.vue"
import RangeCalendar from "../range-calendar/RangeCalendar.vue"
import type { DatePickerRange, DateRangeShortcut } from "./range.js"

defineOptions({ name: "SDateRangePicker", inheritAttrs: false })
const props = withDefaults(defineProps<{
  modelValue?: DatePickerRange | null
  defaultValue?: DatePickerRange | null
  open?: boolean
  defaultOpen?: boolean
  locale?: LocaleValue
  placeholder?: string
  disabled?: boolean
  minValue?: DateValue
  maxValue?: DateValue
  shortcuts?: readonly DateRangeShortcut[]
  clearable?: boolean
  clearLabel?: string
  class?: HTMLAttributes["class"]
}>(), { open: undefined, clearable: true })
const { locale: currentLocale, messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:modelValue": [range: DatePickerRange | null]; "update:open": [open: boolean] }>()
defineSlots<{ default?(scope: { value: DatePickerRange | null }): any; shortcut?(scope: { shortcut: DateRangeShortcut }): any }>()
const value = useControllableState(() => props.modelValue, () => props.defaultValue ?? null, range => emit("update:modelValue", range))
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, next => emit("update:open", next))
const draft = shallowRef<DateRange | null>(value.value)
const trigger = useTemplateRef<InstanceType<typeof Button>>("trigger")
const formatter = computed(() => new DateFormatter(currentLocale.value, { dateStyle: "medium", timeZone: "UTC" }))
const label = computed(() => {
  const range = value.value
  if (!range) return props.placeholder ?? messages.value.pickRange
  const format = (date: DateValue) => formatter.value.format(toCalendarDate(date).toDate("UTC"))
  return format(range.start) + " – " + format(range.end)
})
const presets = computed<readonly DateRangeShortcut[]>(() => props.shortcuts ?? [7, 30, 90].map((days, index) => ({
  label: [messages.value.lastWeek, messages.value.lastMonth, messages.value.lastQuarter][index],
  value: () => { const end = today(getLocalTimeZone()); return { start: end.subtract({ days: days - 1 }), end } },
})))
function resetDraft() { draft.value = value.value ? { ...value.value } : null }
watch([open, value], resetDraft, { flush: "sync" })
function commit(range: DatePickerRange | null) {
  if (props.disabled) return
  value.value = range
  open.value = false
  nextTick(resetDraft)
}
function select(range: DateRange) {
  if (props.disabled) return
  draft.value = range
  if (range.start && range.end) commit({ start: range.start, end: range.end })
}
function clear(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement
  commit(null)
  nextTick(() => { if (!button.isConnected) trigger.value?.$el?.focus({ preventScroll: true }) })
}
function shortcutRange(shortcut: DateRangeShortcut) {
  return typeof shortcut.value === "function" ? shortcut.value() : shortcut.value
}
function allowed(range: DatePickerRange) {
  return range.start.compare(range.end) <= 0 && (!props.minValue || range.start.compare(props.minValue) >= 0)
    && (!props.maxValue || range.end.compare(props.maxValue) <= 0)
}
const choices = computed(() => open.value ? presets.value.map(shortcut => ({ shortcut, range: shortcutRange(shortcut) })) : [])
</script>

<template>
  <div data-sv-ui data-slot="date-range-picker" :lang="currentLocale" :class="cn('sv:inline-flex sv:min-w-0 sv:items-center sv:gap-1', props.class)">
    <Popover :open="open && !disabled" @update:open="next => { if (!disabled) open = next }"
      :content-props="{ align: 'start', lang: currentLocale, class: 'sv:w-auto sv:max-w-[calc(100vw-1rem)] sv:p-0' }">
      <template #trigger>
        <Button ref="trigger" type="button" variant="outline" v-bind="$attrs" :disabled="disabled" data-slot="date-range-trigger"
          :class="cn('sv:min-w-0 sv:justify-start sv:font-normal', !value && 'sv:text-muted-foreground')">
          <CalendarIcon aria-hidden="true" /><span class="sv:truncate"><slot :value="value">{{ label }}</slot></span>
        </Button>
      </template>
      <div v-if="choices.length" class="sv:flex sv:flex-wrap sv:gap-1 sv:border-b sv:p-2">
        <Button v-for="({ shortcut, range }, i) in choices" :key="i" type="button" size="sm" variant="ghost"
          :disabled="disabled || !allowed(range)" @click="commit({ ...range })">
          <slot name="shortcut" :shortcut="shortcut"><DisplayContent :value="shortcut.label" /></slot>
        </Button>
      </div>
      <RangeCalendar :model-value="draft" :min-value="minValue" :max-value="maxValue" :locale="currentLocale"
        :disabled="disabled" initial-focus @update:model-value="select" />
    </Popover>
    <Button v-if="clearable && value" data-slot="date-range-clear" type="button" variant="ghost" size="icon-sm"
      :aria-label="clearLabel ?? messages.clearRange" :disabled="disabled" @click="clear">
      <X aria-hidden="true" />
    </Button>
  </div>
</template>
