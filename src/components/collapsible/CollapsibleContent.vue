<script setup lang="ts">
import type { CollapsibleContentProps } from "reka-ui"
import { CollapsibleContent } from "reka-ui"

defineOptions({ name: "SCollapsibleContent" })

const props = defineProps<CollapsibleContentProps>()
</script>

<template>
  <CollapsibleContent
    data-sv-ui
    data-slot="collapsible-content"
    v-bind="props"
  >
    <slot />
  </CollapsibleContent>
</template>
