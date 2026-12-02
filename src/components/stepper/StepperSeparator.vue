<script lang="ts" setup>
import type { StepperSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperSeparator, useForwardProps } from "reka-ui"

defineOptions({ name: "SStepperSeparator" })

const props = defineProps<StepperSeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <StepperSeparator
    data-sv-ui
    v-bind="forwarded"
    :class="cn(
      'sv:bg-border',
      // Disabled
      'sv:group-data-[disabled]:bg-muted sv:group-data-[disabled]:opacity-50',
      // Completed
      'sv:group-data-[state=completed]:bg-accent',
      props.class,
    )"
  />
</template>
