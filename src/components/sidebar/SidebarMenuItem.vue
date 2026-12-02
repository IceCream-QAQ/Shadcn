<script setup lang="ts">
import { computed, useId, useSlots, type HTMLAttributes } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { useMenu, type MenuKey } from "../menu/types.js"
import type { SidebarItemOption } from "./types.js"
import SidebarMenuButton from "./SidebarMenuButton.vue"
import SidebarMenuSub from "./SidebarMenuSub.vue"
import { ChevronRight, FileText, Folder } from "@lucide/vue"
import { cn } from "../../lib/cn.js"

import SidebarMenuAction from "./SidebarMenuAction.vue"
import SidebarMenuBadge from "./SidebarMenuBadge.vue"

defineOptions({ name: "SSidebarMenuItem" })

const props = defineProps<{
  value: MenuKey
  option?: SidebarItemOption
  href?: string
  label?: DisplayAble
  tooltip?: DisplayAble
  icon?: DisplayAble
  badge?: DisplayAble
  disabled?: boolean
  class?: HTMLAttributes["class"]
}>()
const emit = defineEmits<{ select: [event: Event] }>()
const slots = useSlots()
const menu = useMenu()
const id = useId()
const item = computed<SidebarItemOption>(() => props.option ?? { key: props.value, label: props.label, tooltip: props.tooltip, icon: props.icon, badge: props.badge, href: props.href, disabled: props.disabled })
const branch = () => !!(slots.children || item.value.children?.length)
const expanded = computed(() => menu.isExpanded(item.value))
const Label = () => menu.label(item.value)
function activate(event: Event) {
  if (item.value.disabled) return
  if (branch()) menu.toggleOption(item.value, !expanded.value)
  else {
    emit("select", event)
    if (!event.defaultPrevented) menu.activate(item.value, event)
  }
}
</script>

<template>
  <li
    data-sv-ui
    data-slot="sidebar-menu-item"
    data-sidebar="menu-item"
    :class="cn('sv:group/menu-item sv:relative', props.class)"
  >
    <SidebarMenuButton :tooltip="item.tooltip" :as="item.href && !item.disabled && !branch() ? 'a' : 'button'" :type="item.href && !branch() ? undefined : 'button'"
      :href="item.disabled || branch() ? undefined : item.href" :disabled="item.disabled || undefined"
      :is-active="menu.selected.value === item.key" :aria-current="menu.selected.value === item.key ? 'page' : undefined"
      :aria-expanded="branch() ? expanded : undefined" :aria-controls="branch() ? id : undefined" @click="activate">
      <template v-if="$slots.tooltip" #tooltip><slot name="tooltip" :item="item" /></template>
      <slot name="icon" :item="item">
        <DisplayContent v-if="item.icon != null" :value="item.icon" />
        <component :is="branch() ? Folder : FileText" v-else aria-hidden="true" class="sv:hidden sv:group-data-[collapsible=icon]:block" />
      </slot>
      <span class="sv:min-w-0 sv:truncate sv:group-data-[collapsible=icon]:sr-only"><slot name="label" :item="item"><slot :item="item"><Label /></slot></slot></span>
      <ChevronRight v-if="branch()" aria-hidden="true" class="sv:ml-auto sv:group-data-[collapsible=icon]:hidden" :class="{ 'sv:rotate-90': expanded }" />
    </SidebarMenuButton>
    <SidebarMenuBadge v-if="$slots.badge || item.badge != null"><slot name="badge" :item="item"><DisplayContent :value="item.badge" /></slot></SidebarMenuBadge>
    <SidebarMenuAction v-if="$slots.action" as-child><slot name="action" /></SidebarMenuAction>
    <SidebarMenuSub v-if="branch()" v-show="expanded" :id="id">
      <slot name="children"><SidebarMenuItem v-for="child in item.children" :key="child.key" :value="child.key" :option="child" /></slot>
    </SidebarMenuSub>
  </li>
</template>
