<script lang="ts" setup>
import type { RangeCalendarHeaderProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarHeader, useForwardProps } from "reka-ui"

defineOptions({ name: "SRangeCalendarHeader" })

const props = defineProps<RangeCalendarHeaderProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarHeader
    data-sv-ui
    data-slot="range-calendar-header"
    :class="cn('sv:flex sv:justify-center sv:pt-1 sv:relative sv:items-center sv:w-full', props.class)"
    v-bind="forwardedProps"
  >
    <slot />
  </RangeCalendarHeader>
</template>
