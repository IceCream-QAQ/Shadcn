<script setup lang="ts">
import type { RadioGroupItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { CircleIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  RadioGroupIndicator,
  RadioGroupItem,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SRadioGroupItem" })

const props = defineProps<RadioGroupItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <RadioGroupItem
    data-sv-ui
    data-slot="radio-group-item"
    v-bind="forwardedProps"
    :class="
      cn(
        'sv:border-input sv:text-primary sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:dark:bg-input/30 sv:aspect-square sv:size-4 sv:shrink-0 sv:rounded-full sv:border sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
        props.class,
      )
    "
  >
    <RadioGroupIndicator
      data-sv-ui
      data-slot="radio-group-indicator"
      class="sv:relative sv:flex sv:items-center sv:justify-center"
    >
      <slot>
        <CircleIcon data-sv-ui class="sv:fill-primary sv:absolute sv:top-1/2 sv:left-1/2 sv:size-2 sv:-translate-x-1/2 sv:-translate-y-1/2" />
      </slot>
    </RadioGroupIndicator>
  </RadioGroupItem>
</template>
