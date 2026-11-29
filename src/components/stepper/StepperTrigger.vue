<script lang="ts" setup>
import type { StepperTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperTrigger, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperTrigger" })

const props = defineProps<StepperTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperTrigger
    data-sv-ui
    v-bind="forwarded"
    :class="cn('sv:p-1 sv:flex sv:flex-col sv:items-center sv:text-center sv:gap-1 sv:rounded-md', props.class)"
  >
    <slot />
  </StepperTrigger>
</template>
