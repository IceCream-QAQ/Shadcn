<script lang="ts" setup>
import type { RangeCalendarCellProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarCell, useForwardProps } from "reka-ui"

defineOptions({ name: "SRangeCalendarCell" })

const props = defineProps<RangeCalendarCellProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarCell
    data-sv-ui
    data-slot="range-calendar-cell"
    :class="cn('sv:relative sv:p-0 sv:text-center sv:text-sm sv:focus-within:relative sv:focus-within:z-20 sv:[&:has([data-selected])]:bg-accent sv:first:[&:has([data-selected])]:rounded-l-md sv:last:[&:has([data-selected])]:rounded-r-md sv:[&:has([data-selected][data-selection-end])]:rounded-r-md sv:[&:has([data-selected][data-selection-start])]:rounded-l-md', props.class)"
    v-bind="forwardedProps"
  >
    <slot />
  </RangeCalendarCell>
</template>
