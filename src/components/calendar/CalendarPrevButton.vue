<script lang="ts" setup>
import type { CalendarPrevProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronLeft } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { CalendarPrev, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

defineOptions({ name: "SCalendarPrevButton" })

const props = defineProps<CalendarPrevProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarPrev
    data-sv-ui
    data-slot="calendar-prev-button"
    :class="cn(
      buttonVariants({ variant: 'outline' }),
      'sv:pointer-events-auto sv:size-7 sv:bg-transparent sv:p-0 sv:opacity-50 sv:hover:opacity-100',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <ChevronLeft data-sv-ui class="sv:size-4" />
    </slot>
  </CalendarPrev>
</template>
