<script lang="ts" setup>
import type { CalendarCellTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { CalendarCellTrigger, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

defineOptions({ name: "SCalendarCellTrigger" })

const props = withDefaults(defineProps<CalendarCellTriggerProps & { class?: HTMLAttributes["class"] }>(), {
  as: "button",
})

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarCellTrigger
    data-sv-ui
    data-slot="calendar-cell-trigger"
    :class="cn(
      buttonVariants({ variant: 'ghost' }),
      'sv:size-8 sv:p-0 sv:font-normal sv:aria-selected:opacity-100 sv:cursor-default',
      'sv:[&[data-today]:not([data-selected])]:bg-accent sv:[&[data-today]:not([data-selected])]:text-accent-foreground',
      // Selected
      'sv:data-[selected]:bg-primary sv:data-[selected]:text-primary-foreground sv:data-[selected]:opacity-100 sv:[&[data-selected]:hover]:bg-primary sv:data-[selected]:hover:text-primary-foreground sv:data-[selected]:focus:bg-primary sv:data-[selected]:focus:text-primary-foreground',
      // Disabled
      'sv:data-[disabled]:text-muted-foreground sv:data-[disabled]:opacity-50',
      // Unavailable
      'sv:data-[unavailable]:text-destructive-foreground sv:data-[unavailable]:line-through',
      // Outside months
      'sv:data-[outside-view]:text-muted-foreground',
      props.class,
    )"
    v-slot="scope"
    v-bind="forwardedProps"
  >
    <slot v-bind="scope">{{ scope.dayValue }}</slot>
  </CalendarCellTrigger>
</template>
