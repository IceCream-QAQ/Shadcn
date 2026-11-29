<script setup lang="ts">
import type { SplitterPanelEmits, SplitterPanelProps } from "reka-ui"
import { SplitterPanel, useForwardExpose, useForwardPropsEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { inject, nextTick, onMounted, onScopeDispose, watch } from "vue"
import { panelLayoutKey, type PanelSize } from "./layout.js"

defineOptions({ name: "SResizablePanel" })

const props = withDefaults(defineProps<SplitterPanelProps & { size?: number; collapsed?: boolean; defaultCollapsed?: boolean }>(), { collapsed: undefined })
const emits = defineEmits<SplitterPanelEmits & { "update:size": [size: number]; "update:collapsed": [collapsed: boolean] }>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "size", "collapsed", "defaultCollapsed"), emits)
const { forwardRef, currentRef } = useForwardExpose()
type PanelHandle = Pick<InstanceType<typeof SplitterPanel>, "resize" | "getSize" | "isCollapsed" | "collapse" | "expand">
const panelHandle = () => currentRef.value as PanelHandle | null
const group = inject(panelLayoutKey, null)
const panelSize: PanelSize = { order: () => props.order, getSize: () => panelHandle()?.getSize(), resize: value => panelHandle()?.resize(value) }
if (group) onScopeDispose(group.register(panelSize))
const initialSize = props.size ?? group?.initializingSize(panelSize) ?? props.defaultSize
let applying = false
function synchronize(initial = false) {
  const panel = panelHandle()
  if (!panel) return
  const collapsed = props.collapsed ?? (initial ? props.defaultCollapsed : undefined)
  applying = true
  try {
    if (props.size !== undefined && Math.abs(panel.getSize() - props.size) > 0.01) panel.resize(props.size)
    if (collapsed && !panel.isCollapsed) panel.collapse()
    else if (collapsed === false && panel.isCollapsed) panel.expand()
  } finally { applying = false }
}
function resize(size: number, previous: number | undefined) {
  emits("resize", size, previous)
  if (applying || group?.applying() || previous === undefined) return
  if (props.size !== size) emits("update:size", size)
  if (props.size !== undefined) nextTick(() => synchronize())
}
function collapse(value: boolean) {
  if (value) emits("collapse")
  else emits("expand")
  if (applying || group?.applying() || value === props.collapsed) return
  emits("update:collapsed", value)
  if (props.collapsed !== undefined) nextTick(() => synchronize())
}
onMounted(() => nextTick(() => synchronize(true)))
watch(() => [props.size, props.collapsed], () => synchronize(), { flush: "post" })
</script>

<template>
  <SplitterPanel
    :ref="forwardRef"
    v-slot="slotProps"
    data-sv-ui
    data-slot="resizable-panel"
    v-bind="{ ...forwarded, defaultSize: initialSize, onResize: resize, onCollapse: () => collapse(true), onExpand: () => collapse(false) }"
  >
    <slot v-bind="slotProps" />
  </SplitterPanel>
</template>
