<script lang="ts" setup>
import type { CalendarNextProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { CalendarNext, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

defineOptions({ name: "SCalendarNextButton" })

const props = defineProps<CalendarNextProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <CalendarNext
    data-sv-ui
    data-slot="calendar-next-button"
    :class="cn(
      buttonVariants({ variant: 'outline' }),
      'sv:pointer-events-auto sv:size-7 sv:bg-transparent sv:p-0 sv:opacity-50 sv:hover:opacity-100',
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot>
      <ChevronRight data-sv-ui class="sv:size-4" />
    </slot>
  </CalendarNext>
</template>
