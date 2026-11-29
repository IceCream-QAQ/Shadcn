<script lang="ts" setup>
import type { StepperTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperTitle, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperTitle" })

const props = defineProps<StepperTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperTitle data-sv-ui v-bind="forwarded" :class="cn('sv:text-base sv:font-semibold sv:whitespace-nowrap', props.class)">
    <slot />
  </StepperTitle>
</template>
