<script setup lang="ts">
import type { DialogTriggerProps } from "reka-ui"
import { DialogTrigger } from "reka-ui"

defineOptions({ name: "SSheetTrigger" })

const props = defineProps<DialogTriggerProps>()
</script>

<template>
  <DialogTrigger
    data-sv-ui
    data-slot="sheet-trigger"
    v-bind="props"
  >
    <slot />
  </DialogTrigger>
</template>
