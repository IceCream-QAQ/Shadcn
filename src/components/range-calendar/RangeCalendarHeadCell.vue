<script lang="ts" setup>
import type { RangeCalendarHeadCellProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarHeadCell, useForwardProps } from "reka-ui"

defineOptions({ name: "SRangeCalendarHeadCell" })

const props = defineProps<RangeCalendarHeadCellProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarHeadCell
    data-sv-ui
    data-slot="range-calendar-head-cell"
    :class="cn('sv:w-8 sv:rounded-md sv:text-[0.8rem] sv:font-normal sv:text-muted-foreground', props.class)"
    v-bind="forwardedProps"
  >
    <slot />
  </RangeCalendarHeadCell>
</template>
