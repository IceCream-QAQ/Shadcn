<script setup lang="ts">
import type { TabsRootEmits, TabsRootProps } from "reka-ui"
import { h, type HTMLAttributes, type VNode } from "vue"
import { declarationNodes, declarationSlot } from "../../lib/declaration-nodes.js"
import { DisplayContent } from "../../lib/display.js"
import TabPane from "./TabPane.vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TabsRoot, useForwardPropsEmits } from "reka-ui"

import type { PanelItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import TabsList from "./TabsList.vue"
import TabsTrigger from "./TabsTrigger.vue"
import TabsContent from "./TabsContent.vue"

defineOptions({ name: "STabs" })

const props = defineProps<TabsRootProps & { ariaLabel?: string; items?: readonly PanelItem<string | number>[]; renderLabel?: RenderContent<{ item: PanelItem<string | number> }>; class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TabsRootEmits>()

const delegatedProps = reactiveOmit(props, "items", "ariaLabel", "renderLabel", "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
const slots = defineSlots<{
  default?(scope: { modelValue?: TabsRootProps["modelValue"] }): VNode[]
  label?(scope: { item: PanelItem }): VNode[]
  content?(scope: { item: PanelItem }): VNode[]
}>()

function renderPane(item: PanelItem, node?: VNode, attrs?: Record<string, unknown>) {
  const scope = { item, value: item.value }
  const outlet = (name: string) => node && declarationSlot(node, name)?.(scope)
  return {
    trigger: h(TabsTrigger, { key: item.value, value: item.value, disabled: item.disabled }, () =>
      outlet("label") ?? slots.label?.(scope) ?? (props.renderLabel != null
        ? h(ContentOutlet, { content: props.renderLabel, scope }) : h(DisplayContent, { value: item.label }))),
    panel: h(TabsContent, { ...attrs, key: item.value, value: item.value, forceMount: item.forceMount }, () =>
      outlet("content") ?? outlet("default") ?? slots.content?.(scope) ?? h(ContentOutlet, { content: item.content, scope })),
  }
}
const Panes = ({ scope }: { scope: { modelValue?: TabsRootProps["modelValue"] } }) => {
  const panes = slots.default
    ? declarationNodes(slots.default(scope), [TabPane]).filter(node => node.props?.value != null).map(node => {
        const { value, label, content, disabled, forceMount, "force-mount": kebabMount, ...attrs } = node.props!
        return renderPane({ value, label: label ?? String(value), content, disabled: disabled === "" || !!disabled,
          forceMount: forceMount === "" || kebabMount === "" || !!(forceMount ?? kebabMount) }, node, attrs)
      })
    : (props.items ?? []).map(item => renderPane(item))
  return [h(TabsList, { "aria-label": props.ariaLabel }, () => panes.map(pane => pane.trigger)), ...panes.map(pane => pane.panel)]
}
</script>

<template>
  <TabsRoot v-slot="state"
    data-sv-ui
    data-slot="tabs"
    v-bind="forwarded"
    :class="cn('sv:flex sv:min-w-0 sv:flex-col sv:gap-2 sv:data-[orientation=vertical]:flex-row sv:data-[orientation=vertical]:items-start', props.class)"
  >
    <Panes :scope="state" />
  </TabsRoot>
</template>
