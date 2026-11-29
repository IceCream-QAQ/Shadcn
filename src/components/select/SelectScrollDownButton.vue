<script setup lang="ts">
import type { SelectScrollDownButtonProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronDown } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SelectScrollDownButton, useForwardProps } from "reka-ui"

defineOptions({ name: "SSelectScrollDownButton" })

const props = defineProps<SelectScrollDownButtonProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectScrollDownButton
    data-sv-ui
    data-slot="select-scroll-down-button"
    v-bind="forwardedProps"
    :class="cn('sv:flex sv:cursor-default sv:items-center sv:justify-center sv:py-1', props.class)"
  >
    <slot>
      <ChevronDown data-sv-ui class="sv:size-4" />
    </slot>
  </SelectScrollDownButton>
</template>
