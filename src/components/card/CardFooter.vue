<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCardFooter" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="card-footer"
    :class="cn('sv:flex sv:items-center sv:px-6 sv:with-border-t:pt-6', props.class)"
  >
    <slot />
  </div>
</template>
