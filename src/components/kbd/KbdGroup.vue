<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SKbdGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <kbd
    data-sv-ui
    data-slot="kbd-group"
    :class="cn('sv:inline-flex sv:items-center sv:gap-1', props.class)"
  >
    <slot />
  </kbd>
</template>
