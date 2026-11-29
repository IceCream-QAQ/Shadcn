<script lang="ts" setup>
import type { DrawerCloseProps } from "reka-ui"
import { DrawerClose } from "reka-ui"

defineOptions({ name: "SDrawerClose" })

const props = defineProps<DrawerCloseProps>()
</script>

<template>
  <DrawerClose
    data-sv-ui
    data-slot="drawer-close"
    v-bind="props"
  >
    <slot />
  </DrawerClose>
</template>
