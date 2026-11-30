<script setup lang="ts">
import type { SplitterGroupEmits, SplitterGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SplitterGroup, useForwardPropsEmits } from "reka-ui"
import { Fragment, h, nextTick, onMounted, provide, watch } from "vue"
import { panelLayoutKey, type PanelSize } from "./layout.js"

import { slotNodes } from "../../lib/declaration-nodes.js"
import ResizablePanel from "./ResizablePanel.vue"
import ResizableHandle from "./ResizableHandle.vue"

type HandleProps = InstanceType<typeof ResizableHandle>["$props"] & HTMLAttributes
type HandleScope = { index: number; direction: SplitterGroupProps["direction"] }

defineOptions({ name: "SResizablePanelGroup" })

const props = defineProps<SplitterGroupProps & {
  class?: HTMLAttributes["class"]
  handleProps?: HandleProps | ((scope: HandleScope) => HandleProps)
  layout?: readonly number[]
  defaultLayout?: readonly number[]
}>()
const emits = defineEmits<SplitterGroupEmits & { "update:layout": [layout: number[]] }>()

const delegatedProps = reactiveOmit(props, "class", "handleProps", "layout", "defaultLayout")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
const panels = new Set<PanelSize>()
const initial = props.layout ?? props.defaultLayout
let applying = false
let mounted = false
function ordered() {
  return [...panels].sort((a, b) => (a.order() ?? -Infinity) - (b.order() ?? -Infinity))
}
function apply(sizes?: readonly number[]) {
  if (!sizes?.length || sizes.length !== panels.size) return
  applying = true
  try {
    // Reka redistributes a panel's delta through the panels on its right.
    // Apply in order. The final panel takes the remaining space.
    ordered().slice(0, -1).forEach((panel, index) => {
      const size = panel.getSize()
      if (size !== undefined && Math.abs(size - sizes[index]) > 0.01) panel.resize(sizes[index])
    })
  } finally { applying = false }
}
provide(panelLayoutKey, {
  register(panel) {
    panels.add(panel)
    if (mounted) nextTick(() => apply(props.layout))
    return () => { panels.delete(panel) }
  },
  initializingSize: panel => initial?.[ordered().indexOf(panel)],
  applying: () => applying,
})
function layoutChanged(sizes: number[]) {
  emits("layout", sizes)
  if (applying || !mounted) return
  if (props.layout?.length === sizes.length && sizes.every((size, i) => Math.abs(size - props.layout![i]) <= 0.01)) return
  emits("update:layout", sizes)
  if (props.layout !== undefined) nextTick(() => apply(props.layout))
}
onMounted(() => nextTick(() => { apply(props.layout ?? initial); mounted = true }))
watch(() => props.layout, sizes => apply(sizes), { deep: true, flush: "post" })
const slots = defineSlots<{ default?(scope: { layout: number[] }): any; handle?(scope: HandleScope): any }>()
function Panels({ scope }: { scope: { layout: number[] } }) {
  const children = slotNodes(slots.default?.(scope))
  let boundary = 0
  return children.map((node, position) => {
    const previous = children[position - 1]
    if (node.type !== ResizablePanel || previous?.type !== ResizablePanel) {
      if (node.type === ResizableHandle) boundary++
      return h(Fragment, { key: node.key ?? position }, [node])
    }
    const handleScope = { index: boundary++, direction: props.direction }
    const config = typeof props.handleProps === "function" ? props.handleProps(handleScope) : props.handleProps
    const handle = h(ResizableHandle, { ...config, withHandle: !!slots.handle || config?.withHandle },
      slots.handle ? () => slots.handle?.(handleScope) : undefined)
    return h(Fragment, { key: node.key ?? position }, [handle, node])
  })
}
</script>

<template>
  <SplitterGroup
    data-sv-ui
    v-slot="slotProps"
    data-slot="resizable-panel-group"
    v-bind="{ ...forwarded, onLayout: layoutChanged }"
    :class="cn('sv:flex sv:h-full sv:w-full sv:data-[orientation=vertical]:flex-col', props.class)"
  >
    <Panels :scope="slotProps" />
  </SplitterGroup>
</template>
