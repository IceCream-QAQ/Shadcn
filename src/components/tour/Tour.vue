<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes, VNode } from "vue"
import { declarationNodes, declarationSlot } from "../../lib/declaration-nodes.js"
import { useControllableState } from "../../lib/controllable.js"
import TourPanel from "./TourPanel.vue"
import TourStep from "./TourStep.vue"
import type { TourStepOptions, TourStepScope } from "./types.js"

defineOptions({ name: "STour", inheritAttrs: false })
const props = withDefaults(defineProps<{
  locale?: LocaleValue
  steps?: readonly TourStepOptions[]
  open?: boolean
  defaultOpen?: boolean
  step?: number
  defaultStep?: number
  class?: HTMLAttributes["class"]
}>(), { open: undefined })
useComponentLocale(() => props.locale)
const emit = defineEmits<{
  "update:open": [open: boolean]
  "update:step": [step: number]
  finish: [event: MouseEvent]
}>()
const slots = defineSlots<{
  default?(): VNode[]
  trigger?(scope: { open: boolean }): VNode[]
  title?(scope: TourStepScope): VNode[]
  description?(scope: TourStepScope): VNode[]
}>()
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const step = useControllableState(() => props.step, () => props.defaultStep ?? 0, value => emit("update:step", value))

function steps(): readonly TourStepOptions[] {
  if (!slots.default) return props.steps ?? []
  return declarationNodes(slots.default(), [TourStep]).map(node => {
    const options = (node.props ?? {}) as TourStepOptions
    return { ...options, title: declarationSlot(node, "title") ?? options.title,
      description: declarationSlot(node, "description") ?? declarationSlot(node, "default") ?? options.description }
  })
}
</script>

<template>
  <TourPanel v-model:open="open" v-model:step="step" :steps="steps()" :class="props.class" v-bind="$attrs" @finish="emit('finish', $event)">
    <template v-if="slots.trigger" #trigger="scope"><slot name="trigger" v-bind="scope" /></template>
    <template v-if="slots.title" #title="scope"><slot name="title" v-bind="scope" /></template>
    <template v-if="slots.description" #description="scope"><slot name="description" v-bind="scope" /></template>
  </TourPanel>
</template>
