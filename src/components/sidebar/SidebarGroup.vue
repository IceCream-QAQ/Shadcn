<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import SidebarMenuItem from "./SidebarMenuItem.vue"
import SidebarMenu from "./SidebarMenu.vue"
import SidebarGroupAction from "./SidebarGroupAction.vue"
import SidebarGroupContent from "./SidebarGroupContent.vue"
import SidebarGroupLabel from "./SidebarGroupLabel.vue"

defineOptions({ name: "SSidebarGroup" })

const props = defineProps<{
  label?: DisplayAble
  class?: HTMLAttributes["class"]
}>()
defineSlots<{ default?(): any; label?(): any; action?(): any; content?(): any }>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="sidebar-group"
    data-sidebar="group"
    :class="cn('sv:relative sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:p-2', props.class)"
  >
    <SidebarGroupLabel v-if="$slots.label || label != null"><slot name="label"><DisplayContent :value="label" /></slot></SidebarGroupLabel>
    <SidebarGroupAction v-if="$slots.action" as-child><slot name="action" /></SidebarGroupAction>
    <SidebarGroupContent>
      <slot name="content"><SidebarMenu><RenderNodes :nodes="declarationNodes($slots.default?.(), [SidebarMenuItem])" /></SidebarMenu></slot>
    </SidebarGroupContent>
  </div>
</template>
