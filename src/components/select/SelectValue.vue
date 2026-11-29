<script setup lang="ts">
import type { SelectValueProps } from "reka-ui"
import { SelectValue } from "reka-ui"

defineOptions({ name: "SSelectValue" })

const props = defineProps<SelectValueProps>()
</script>

<template>
  <SelectValue
    data-sv-ui
    data-slot="select-value"
    v-bind="props"
  >
    <slot />
  </SelectValue>
</template>
