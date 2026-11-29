<script setup lang="ts">
import type { MenuKey } from "./types.js"
import MenuItem from "./MenuItem.vue"

defineOptions({ name: "SSubMenu" })
defineProps<{ value: MenuKey; label: string; disabled?: boolean }>()
</script>

<template>
  <MenuItem :value="value" :label="label" :disabled="disabled">
    <template v-if="$slots.label" #default="scope"><slot name="label" v-bind="scope" /></template>
    <template #children><slot /></template>
  </MenuItem>
</template>
