<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { SidebarProps } from "./index.js"
import { createReusableTemplate } from "@vueuse/core"
import SidebarHeader from "./SidebarHeader.vue"
import SidebarContent from "./SidebarContent.vue"
import SidebarFooter from "./SidebarFooter.vue"
import { cn } from "../../lib/cn.js"
import { DialogRoot as Sheet } from "reka-ui"
import SheetContent from "../sheet/SheetContent.vue"
import { h, type VNode } from "vue"
import { declarationNodes } from "../../lib/declaration-nodes.js"
import { menuLabel } from "../../lib/menu-entries.js"
import { provideMenuNavigation, type MenuNavigationProps, type MenuNavigationEmits } from "../menu/navigation.js"
import type { SidebarItemOption } from "./types.js"
import SidebarMenuItem from "./SidebarMenuItem.vue"
import SidebarGroup from "./SidebarGroup.vue"
import SidebarMenu from "./SidebarMenu.vue"
import SidebarRail from "./SidebarRail.vue"
import SheetDescription from "../sheet/SheetDescription.vue"
import SheetHeader from "../sheet/SheetHeader.vue"
import SheetTitle from "../sheet/SheetTitle.vue"
import { SIDEBAR_WIDTH_MOBILE, useSidebar } from "./utils.js"

defineOptions({
  name: "SSidebar",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SidebarProps & MenuNavigationProps & { locale?: LocaleValue; items?: readonly SidebarItemOption[]; rail?: boolean }>(), {
  side: "left",
  variant: "sidebar",
  collapsible: "offcanvas",
})
const { messages } = useComponentLocale(() => props.locale)
const { isMobile, state, openMobile, setOpenMobile } = useSidebar()
const [DefineLayout, SidebarLayout] = createReusableTemplate()
const emit = defineEmits<MenuNavigationEmits>()
const slots = defineSlots<{
  default?(): VNode[]; header?(): VNode[]; content?(): VNode[]; footer?(): VNode[]
  label?(scope: { option: SidebarItemOption }): VNode[]
}>()
provideMenuNavigation(props, emit, option => menuLabel(option, slots.label))
const Entries = () => {
  const nodes = slots.default ? declarationNodes(slots.default(), [SidebarGroup, SidebarMenuItem]) :
    (props.items ?? []).map(item => item.type === "group"
      ? h(SidebarGroup, { key: item.key, label: item.label }, () => (item.children ?? []).map(itemNode))
      : itemNode(item))
  const rows: VNode[] = []
  let items: VNode[] = []
  function flush() {
    if (!items.length) return
    const group = items
    rows.push(h(SidebarMenu, { key: group[0].key ?? rows.length }, () => group))
    items = []
  }
  for (const node of nodes) {
    if (node.type === SidebarGroup) { flush(); rows.push(node) }
    else items.push(node)
  }
  flush()
  return rows
}
function itemNode(item: SidebarItemOption) {
  return h(SidebarMenuItem, { key: item.key, value: item.key, option: item })
}
</script>

<template>
  <DefineLayout>
    <SidebarHeader v-if="$slots.header"><slot name="header" /></SidebarHeader>
    <SidebarContent><slot name="content"><Entries /></slot></SidebarContent>
    <SidebarFooter v-if="$slots.footer"><slot name="footer" /></SidebarFooter>
    <SidebarRail v-if="rail && collapsible !== 'none' && !isMobile" />
  </DefineLayout>
  <div
    data-sv-ui
    v-if="collapsible === 'none'"
    data-slot="sidebar"
    :data-side="side"
    :class="cn('sv:bg-sidebar sv:text-sidebar-foreground sv:flex sv:w-(--sv-sidebar-width) sv:flex-col sv:data-[side=right]:order-last', props.class)"
    v-bind="$attrs"
  >
    <SidebarLayout />
  </div>

  <Sheet v-else-if="isMobile" :open="openMobile" v-bind="$attrs" @update:open="setOpenMobile">
    <SheetContent
      data-sv-ui
      data-sidebar="sidebar"
      data-slot="sidebar"
      data-mobile="true"
      :side="side"
      :class="cn('sv:bg-sidebar sv:text-sidebar-foreground sv:w-(--sv-sidebar-width) sv:p-0 sv:[&>button]:hidden', props.class)"
      :style="{
        '--sv-sidebar-width': SIDEBAR_WIDTH_MOBILE,
      }"
    >
      <SheetHeader data-sv-ui class="sv:sr-only">
        <SheetTitle>{{ messages.sidebar }}</SheetTitle>
        <SheetDescription>{{ messages.mobileSidebar }}</SheetDescription>
      </SheetHeader>
      <div data-sv-ui class="sv:flex sv:h-full sv:w-full sv:flex-col">
        <SidebarLayout />
      </div>
    </SheetContent>
  </Sheet>

  <div
    data-sv-ui
    v-else
    class="sv:group sv:peer sv:text-sidebar-foreground sv:hidden sv:md:block sv:data-[side=right]:order-last"
    data-slot="sidebar"
    :data-state="state"
    :data-collapsible="state === 'collapsed' ? collapsible : ''"
    :data-variant="variant"
    :data-side="side"
  >
    <!-- This is what handles the sidebar gap on desktop  -->
    <div
      data-sv-ui
      :class="cn(
        'sv:relative sv:w-(--sv-sidebar-width) sv:bg-transparent sv:transition-[width] sv:duration-200 sv:ease-linear',
        'sv:group-data-[collapsible=offcanvas]:w-0',
        'sv:group-data-[side=right]:rotate-180',
        variant === 'floating' || variant === 'inset'
          ? 'sv:group-data-[collapsible=icon]:w-[calc(var(--sv-sidebar-width-icon)+(--spacing(4)))]'
          : 'sv:group-data-[collapsible=icon]:w-(--sv-sidebar-width-icon)',
      )"
    />
    <div
      data-sv-ui
      :class="cn(
        'sv:fixed sv:inset-y-0 sv:z-10 sv:hidden sv:h-svh sv:w-(--sv-sidebar-width) sv:transition-[left,right,width] sv:duration-200 sv:ease-linear sv:md:flex',
        side === 'left'
          ? 'sv:left-0 sv:group-data-[collapsible=offcanvas]:left-[calc(var(--sv-sidebar-width)*-1)]'
          : 'sv:right-0 sv:group-data-[collapsible=offcanvas]:right-[calc(var(--sv-sidebar-width)*-1)]',
        // Adjust the padding for floating and inset variants.
        variant === 'floating' || variant === 'inset'
          ? 'sv:p-2 sv:group-data-[collapsible=icon]:w-[calc(var(--sv-sidebar-width-icon)+(--spacing(4))+2px)]'
          : 'sv:group-data-[collapsible=icon]:w-(--sv-sidebar-width-icon) sv:group-data-[side=left]:border-r sv:group-data-[side=right]:border-l',
        props.class,
      )"
      v-bind="$attrs"
    >
      <div
        data-sv-ui
        data-sidebar="sidebar"
        class="sv:bg-sidebar sv:group-data-[variant=floating]:border-sidebar-border sv:flex sv:h-full sv:w-full sv:flex-col sv:group-data-[variant=floating]:rounded-lg sv:group-data-[variant=floating]:border sv:group-data-[variant=floating]:shadow-sm"
      >
        <SidebarLayout />
      </div>
    </div>
  </div>
</template>
