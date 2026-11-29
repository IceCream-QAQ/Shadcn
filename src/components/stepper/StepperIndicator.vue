<script lang="ts" setup>
import type { StepperIndicatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperIndicator, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperIndicator" })

const props = defineProps<StepperIndicatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperIndicator
    data-sv-ui
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(
      'sv:inline-flex sv:items-center sv:justify-center sv:rounded-full sv:text-muted-foreground/50 sv:w-8 sv:h-8',
      // Disabled
      'sv:group-data-[disabled]:text-muted-foreground sv:group-data-[disabled]:opacity-50',
      // Active
      'sv:group-data-[state=active]:bg-primary sv:group-data-[state=active]:text-primary-foreground',
      // Completed
      'sv:group-data-[state=completed]:bg-accent sv:group-data-[state=completed]:text-accent-foreground',
      props.class,
    )"
  >
    <slot v-bind="slotProps" />
  </StepperIndicator>
</template>
