<script setup lang="ts">
import type { MenubarGroupProps } from "reka-ui"
import { MenubarGroup } from "reka-ui"

defineOptions({ name: "SMenubarGroup" })

const props = defineProps<MenubarGroupProps>()
</script>

<template>
  <MenubarGroup
    data-sv-ui
    data-slot="menubar-group"
    v-bind="props"
  >
    <slot />
  </MenubarGroup>
</template>
