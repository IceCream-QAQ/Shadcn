<script lang="ts" setup>
import type { CalendarCellProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { CalendarCell, useForwardProps } from "reka-ui"

defineOptions({ name: "SCalendarCell" })

const props = defineProps<CalendarCellProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarCell
    data-sv-ui
    data-slot="calendar-cell"
    :class="cn('sv:relative sv:p-0 sv:text-center sv:text-sm sv:focus-within:relative sv:focus-within:z-20 sv:flex-1 sv:[&:has([data-selected])]:rounded-md sv:[&:has([data-selected])]:bg-accent', props.class)"
    v-bind="forwardedProps"
  >
    <slot />
  </CalendarCell>
</template>
