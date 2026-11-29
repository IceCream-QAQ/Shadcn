<script setup lang="ts">
import type { PopoverAnchorProps } from "reka-ui"
import { PopoverAnchor } from "reka-ui"

defineOptions({ name: "SPopoverAnchor" })

const props = defineProps<PopoverAnchorProps>()
</script>

<template>
  <PopoverAnchor
    data-sv-ui
    data-slot="popover-anchor"
    v-bind="props"
  >
    <slot />
  </PopoverAnchor>
</template>
