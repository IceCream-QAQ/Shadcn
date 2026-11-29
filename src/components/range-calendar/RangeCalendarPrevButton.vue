<script lang="ts" setup>
import type { RangeCalendarPrevProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronLeft } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { RangeCalendarPrev, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

defineOptions({ name: "SRangeCalendarPrevButton" })

const props = defineProps<RangeCalendarPrevProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RangeCalendarPrev
    data-sv-ui
    data-slot="range-calendar-prev-button"
    :class="cn(
      buttonVariants({ variant: 'outline' }),
      'sv:absolute sv:left-1',
      'sv:size-7 sv:bg-transparent sv:p-0 sv:opacity-50 sv:hover:opacity-100',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <ChevronLeft data-sv-ui class="sv:size-4" />
    </slot>
  </RangeCalendarPrev>
</template>
