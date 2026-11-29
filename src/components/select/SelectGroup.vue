<script setup lang="ts">
import type { SelectGroupProps } from "reka-ui"
import { SelectGroup } from "reka-ui"

defineOptions({ name: "SSelectGroup" })

const props = defineProps<SelectGroupProps>()
</script>

<template>
  <SelectGroup
    data-sv-ui
    data-slot="select-group"
    v-bind="props"
  >
    <slot />
  </SelectGroup>
</template>
