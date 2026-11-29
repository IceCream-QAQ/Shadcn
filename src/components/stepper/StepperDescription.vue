<script lang="ts" setup>
import type { StepperDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperDescription, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperDescription" })

const props = defineProps<StepperDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperDescription data-sv-ui v-slot="slotProps" v-bind="forwarded" :class="cn('sv:text-xs sv:text-muted-foreground', props.class)">
    <slot v-bind="slotProps" />
  </StepperDescription>
</template>
