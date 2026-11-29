<script setup lang="ts">
import type { DialogCloseProps } from "reka-ui"
import { DialogClose } from "reka-ui"

defineOptions({ name: "SDialogClose" })

const props = defineProps<DialogCloseProps>()
</script>

<template>
  <DialogClose
    data-sv-ui
    data-slot="dialog-close"
    v-bind="props"
  >
    <slot />
  </DialogClose>
</template>
