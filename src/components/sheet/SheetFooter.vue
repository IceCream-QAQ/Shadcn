<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSheetFooter" })

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sheet-footer"
    :class="cn('sv:mt-auto sv:flex sv:flex-col sv:gap-2 sv:p-4', props.class)
    "
  >
    <slot />
  </div>
</template>
