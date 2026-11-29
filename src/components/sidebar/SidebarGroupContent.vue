<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSidebarGroupContent" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-group-content"
    data-sidebar="group-content"
    :class="cn('sv:w-full sv:text-sm', props.class)"
  >
    <slot />
  </div>
</template>
