<script lang="ts" setup>
import type { DrawerTriggerProps } from "reka-ui"
import { DrawerTrigger } from "reka-ui"

defineOptions({ name: "SDrawerTrigger" })

const props = defineProps<DrawerTriggerProps>()
</script>

<template>
  <DrawerTrigger
    data-sv-ui
    data-slot="drawer-trigger"
    v-bind="props"
  >
    <slot />
  </DrawerTrigger>
</template>
