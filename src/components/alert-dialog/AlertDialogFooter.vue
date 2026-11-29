<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAlertDialogFooter" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="alert-dialog-footer"
    :class="
      cn(
        'sv:flex sv:flex-col-reverse sv:gap-2 sv:sm:flex-row sv:sm:justify-end',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
