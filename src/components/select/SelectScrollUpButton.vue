<script setup lang="ts">
import type { SelectScrollUpButtonProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronUp } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SelectScrollUpButton, useForwardProps } from "reka-ui"

defineOptions({ name: "SSelectScrollUpButton" })

const props = defineProps<SelectScrollUpButtonProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectScrollUpButton
    data-sv-ui
    data-slot="select-scroll-up-button"
    v-bind="forwardedProps"
    :class="cn('sv:flex sv:cursor-default sv:items-center sv:justify-center sv:py-1', props.class)"
  >
    <slot>
      <ChevronUp data-sv-ui class="sv:size-4" />
    </slot>
  </SelectScrollUpButton>
</template>
