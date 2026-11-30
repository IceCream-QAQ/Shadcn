<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import SidebarGroupAction from "./SidebarGroupAction.vue"
import SidebarGroupContent from "./SidebarGroupContent.vue"
import SidebarGroupLabel from "./SidebarGroupLabel.vue"

defineOptions({ name: "SSidebarGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-group"
    data-sidebar="group"
    :class="cn('sv:relative sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:p-2', props.class)"
  >
    <template v-if="$slots.label || $slots.action">
      <SidebarGroupLabel v-if="$slots.label"><slot name="label" /></SidebarGroupLabel>
      <SidebarGroupAction v-if="$slots.action" as-child><slot name="action" /></SidebarGroupAction>
      <SidebarGroupContent><slot /></SidebarGroupContent>
    </template>
    <slot v-else />
  </div>
</template>
