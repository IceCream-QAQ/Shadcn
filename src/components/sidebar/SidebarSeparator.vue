<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Separator } from "../separator/index.js"

defineOptions({ name: "SSidebarSeparator" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Separator
    data-sv-ui
    data-slot="sidebar-separator"
    data-sidebar="separator"
    :class="cn('sv:bg-sidebar-border sv:mx-2 sv:w-auto', props.class)"
  >
    <slot />
  </Separator>
</template>
