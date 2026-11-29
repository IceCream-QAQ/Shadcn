<script setup lang="ts">
import type { PopoverTriggerProps } from "reka-ui"
import { PopoverTrigger } from "reka-ui"

defineOptions({ name: "SPopoverTrigger" })

const props = defineProps<PopoverTriggerProps>()
</script>

<template>
  <PopoverTrigger
    data-sv-ui
    data-slot="popover-trigger"
    v-bind="props"
  >
    <slot />
  </PopoverTrigger>
</template>
