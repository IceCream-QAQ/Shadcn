<script setup lang="ts">
import type { SelectItemTextProps } from "reka-ui"
import { SelectItemText } from "reka-ui"

defineOptions({ name: "SSelectItemText" })

const props = defineProps<SelectItemTextProps>()
</script>

<template>
  <SelectItemText
    data-sv-ui
    data-slot="select-item-text"
    v-bind="props"
  >
    <slot />
  </SelectItemText>
</template>
