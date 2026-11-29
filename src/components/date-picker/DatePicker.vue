<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, type DateValue } from "@internationalized/date"
import { CalendarIcon } from "@lucide/vue"
import { computed, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { Button } from "../button/index.js"
import { Calendar } from "../calendar/index.js"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/index.js"

defineOptions({ name: "SDatePicker" })

const props = withDefaults(defineProps<{
  modelValue?: DateValue | null
  defaultValue?: DateValue | null
  open?: boolean
  defaultOpen?: boolean
  locale?: string
  placeholder?: string
  disabled?: boolean
  minValue?: DateValue
  maxValue?: DateValue
  class?: HTMLAttributes["class"]
}>(), { locale: "en-US", placeholder: "Pick a date", open: undefined })
const emit = defineEmits<{ "update:modelValue": [value: DateValue | undefined]; "update:open": [open: boolean] }>()
const value = useControllableState(() => props.modelValue, () => props.defaultValue, next => emit("update:modelValue", next ?? undefined))
const open = useControllableState(() => props.open, () => props.defaultOpen, next => emit("update:open", next))
const formatter = computed(() => new DateFormatter(props.locale, { dateStyle: "long" }))

function select(date: DateValue | DateValue[] | undefined) {
  if (Array.isArray(date)) return
  value.value = date
  open.value = false
}
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button type="button" variant="outline" :disabled="disabled"
        :class="cn('sv:justify-start sv:text-left sv:font-normal', !value && 'sv:text-muted-foreground', props.class)">
        <CalendarIcon />
        <slot :value="value">{{ value ? formatter.format(value.toDate(getLocalTimeZone())) : placeholder }}</slot>
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" class="sv:w-auto sv:p-0">
      <Calendar :model-value="value" :locale="locale" :min-value="minValue" :max-value="maxValue"
        layout="month-and-year" initial-focus @update:model-value="select" />
    </PopoverContent>
  </Popover>
</template>
