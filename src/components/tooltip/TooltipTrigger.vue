<script setup lang="ts">
import type { TooltipTriggerProps } from "reka-ui"
import { TooltipTrigger } from "reka-ui"

defineOptions({ name: "STooltipTrigger" })

const props = defineProps<TooltipTriggerProps>()
</script>

<template>
  <TooltipTrigger
    data-sv-ui
    data-slot="tooltip-trigger"
    v-bind="props"
  >
    <slot />
  </TooltipTrigger>
</template>
