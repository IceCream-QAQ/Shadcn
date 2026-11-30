<script lang="ts" setup>
import type { RangeCalendarCellTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarCellTrigger, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

defineOptions({ name: "SRangeCalendarCellTrigger" })

const props = withDefaults(defineProps<RangeCalendarCellTriggerProps & { class?: HTMLAttributes["class"] }>(), {
  as: "button",
})

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarCellTrigger
    data-sv-ui
    data-slot="range-calendar-trigger"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'sv:h-8 sv:w-8 sv:p-0 sv:font-normal sv:data-[selected]:opacity-100',
      'sv:[&[data-today]:not([data-selected])]:bg-accent sv:[&[data-today]:not([data-selected])]:text-accent-foreground',
      // Selection Start
      'sv:data-[selection-start]:bg-primary sv:data-[selection-start]:text-primary-foreground sv:[&[data-selection-start]:hover]:bg-primary sv:data-[selection-start]:hover:text-primary-foreground sv:data-[selection-start]:focus:bg-primary sv:data-[selection-start]:focus:text-primary-foreground',
      // Selection End
      'sv:data-[selection-end]:bg-primary sv:data-[selection-end]:text-primary-foreground sv:[&[data-selection-end]:hover]:bg-primary sv:data-[selection-end]:hover:text-primary-foreground sv:data-[selection-end]:focus:bg-primary sv:data-[selection-end]:focus:text-primary-foreground',
      // Outside months
      'sv:data-[outside-view]:text-muted-foreground',
      // Disabled
      'sv:data-[disabled]:text-muted-foreground sv:data-[disabled]:opacity-50',
      // Unavailable
      'sv:data-[unavailable]:text-destructive-foreground sv:data-[unavailable]:line-through',
      props.class,
    )"
    v-slot="scope"
    v-bind="forwardedProps"
  >
    <slot v-bind="scope">{{ scope.dayValue }}</slot>
  </RangeCalendarCellTrigger>
</template>
