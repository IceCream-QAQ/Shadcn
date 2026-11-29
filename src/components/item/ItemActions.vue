<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemActions" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="item-actions"
    :class="cn('sv:flex sv:items-center sv:gap-2', props.class)"
  >
    <slot />
  </div>
</template>
