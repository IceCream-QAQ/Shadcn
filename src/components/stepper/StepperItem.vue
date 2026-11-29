<script lang="ts" setup>
import type { StepperItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperItem, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperItem" })

const props = defineProps<StepperItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperItem
    data-sv-ui
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn('sv:flex sv:items-center sv:gap-2 sv:group sv:data-[disabled]:pointer-events-none', props.class)"
  >
    <slot v-bind="slotProps" />
  </StepperItem>
</template>
