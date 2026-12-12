<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { DateFormatter, toCalendarDate, type DateValue } from "@internationalized/date"
import { CalendarIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { Button } from "../button/index.js"
import { Calendar } from "../calendar/index.js"
import { Popover } from "../popover/index.js"

defineOptions({ name: "SDatePicker", inheritAttrs: false })

const props = withDefaults(defineProps<{
  modelValue?: DateValue | null
  defaultValue?: DateValue | null
  open?: boolean
  defaultOpen?: boolean
  locale?: LocaleValue
  placeholder?: string
  disabled?: boolean
  minValue?: DateValue
  maxValue?: DateValue
  class?: HTMLAttributes["class"]
}>(), { open: undefined })
const { locale: currentLocale, messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:modelValue": [value: DateValue | undefined]; "update:open": [open: boolean] }>()
const value = useControllableState(() => props.modelValue, () => props.defaultValue, next => emit("update:modelValue", next ?? undefined))
const open = useControllableState(() => props.open, () => props.defaultOpen, next => emit("update:open", next))
const formatter = computed(() => new DateFormatter(currentLocale.value, { dateStyle: "long", timeZone: "UTC" }))

function select(date: DateValue | DateValue[] | undefined) {
  if (Array.isArray(date)) return
  value.value = date
  open.value = false
}
</script>

<template>
  <Popover v-model:open="open" :content-props="{ align: 'start', class: 'sv:w-auto sv:p-0' }">
    <template #trigger>
      <Button type="button" variant="outline" :lang="currentLocale" v-bind="$attrs" :disabled="disabled"
        :class="cn('sv:justify-start sv:text-left sv:font-normal', !value && 'sv:text-muted-foreground', props.class)">
        <CalendarIcon aria-hidden="true" />
        <slot :value="value">{{ value ? formatter.format(toCalendarDate(value).toDate("UTC")) : placeholder ?? messages.pickDate }}</slot>
      </Button>
    </template>
    <Calendar :model-value="value" :locale="currentLocale" :min-value="minValue" :max-value="maxValue"
      layout="month-and-year" initial-focus @update:model-value="select" />
  </Popover>
</template>
