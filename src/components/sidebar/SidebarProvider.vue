<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { defaultDocument, useEventListener, useMediaQuery } from "@vueuse/core"
import { useControllableState } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"
import { TooltipProvider } from "reka-ui"
import { computed, watch } from "vue"
import { provideSidebarContext, SIDEBAR_COOKIE_MAX_AGE, SIDEBAR_COOKIE_NAME, SIDEBAR_KEYBOARD_SHORTCUT, SIDEBAR_MOBILE_BREAKPOINT, SIDEBAR_WIDTH, SIDEBAR_WIDTH_ICON } from "./utils.js"

import SidebarInset from "./SidebarInset.vue"

defineOptions({ name: "SSidebarProvider" })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  defaultOpen?: boolean
  open?: boolean
  openMobile?: boolean
  defaultOpenMobile?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  defaultOpen: !defaultDocument?.cookie.includes(`${SIDEBAR_COOKIE_NAME}=false`),
  open: undefined,
  openMobile: undefined,
})
useComponentLocale(() => props.locale)
const emits = defineEmits<{
  "update:open": [open: boolean]
  "update:openMobile": [open: boolean]
}>()

const isMobile = useMediaQuery(`(max-width: ${SIDEBAR_MOBILE_BREAKPOINT - 1}px)`)
const openMobile = useControllableState(() => props.openMobile, () => props.defaultOpenMobile, value => emits("update:openMobile", value))
const open = useControllableState(() => props.open, () => props.defaultOpen, value => emits("update:open", value))
watch(open, value => {
  if (defaultDocument) defaultDocument.cookie = `${SIDEBAR_COOKIE_NAME}=${value}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
})

function setOpen(value: boolean) {
  open.value = value
}

function setOpenMobile(value: boolean) {
  openMobile.value = value
}

// Helper to toggle the sidebar.
function toggleSidebar() {
  return isMobile.value ? setOpenMobile(!openMobile.value) : setOpen(!open.value)
}

useEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    toggleSidebar()
  }
})

// We add a state so that we can do data-state="expanded" or "collapsed".
// This makes it easier to style the sidebar with Tailwind classes.
const state = computed(() => open.value ? "expanded" : "collapsed")

provideSidebarContext({
  state,
  open,
  setOpen,
  isMobile,
  openMobile,
  setOpenMobile,
  toggleSidebar,
})
</script>

<template>
  <TooltipProvider :delay-duration="0">
    <div
      data-sv-ui
      data-slot="sidebar-wrapper"
      :style="{
        '--sv-sidebar-width': SIDEBAR_WIDTH,
        '--sv-sidebar-width-icon': SIDEBAR_WIDTH_ICON,
      }"
      :class="cn('sv:group/sidebar-wrapper sv:has-data-[variant=inset]:bg-sidebar sv:flex sv:min-h-svh sv:w-full', props.class)"
      v-bind="$attrs"
    >
      <slot />
      <SidebarInset v-if="$slots.main"><slot name="main" :open="open" :open-mobile="openMobile" :toggle-sidebar="toggleSidebar" /></SidebarInset>
    </div>
  </TooltipProvider>
</template>
