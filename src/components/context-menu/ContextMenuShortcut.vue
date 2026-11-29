<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SContextMenuShortcut" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="context-menu-shortcut"
    :class="cn('sv:text-muted-foreground sv:ml-auto sv:text-xs sv:tracking-widest', props.class)"
  >
    <slot />
  </span>
</template>
