<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import SidebarMenuAction from "./SidebarMenuAction.vue"
import SidebarMenuBadge from "./SidebarMenuBadge.vue"

defineOptions({ name: "SSidebarMenuItem" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-sv-ui
    data-slot="sidebar-menu-item"
    data-sidebar="menu-item"
    :class="cn('sv:group/menu-item sv:relative', props.class)"
  >
    <slot />
    <SidebarMenuBadge v-if="$slots.badge"><slot name="badge" /></SidebarMenuBadge>
    <SidebarMenuAction v-if="$slots.action" as-child><slot name="action" /></SidebarMenuAction>
  </li>
</template>
