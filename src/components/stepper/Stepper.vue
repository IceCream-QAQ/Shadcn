<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { StepperRootEmits, StepperRootProps } from "reka-ui"
import { cloneVNode, type HTMLAttributes, type VNode } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { StepperRoot as RekaStepperRoot, useForwardProps } from "reka-ui"
import { useControllableState } from "../../lib/controllable.js"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import StepperItem from "./StepperItem.vue"
import type { StepperEntry, StepScope } from "./types.js"

defineOptions({ name: "SStepper" })
const props = defineProps<StepperRootProps & {
  locale?: LocaleValue
  items?: readonly StepperEntry[]
  renderLabel?: RenderContent<{ item: StepperEntry }>
  class?: HTMLAttributes["class"]
}>()
useComponentLocale(() => props.locale)
const StepperRoot = useLocaleRoot(RekaStepperRoot)
// Refer to the imported primitive so declaration emit keeps the Reka type reference.
type RootScope = Parameters<NonNullable<InstanceType<typeof RekaStepperRoot>["$slots"]["default"]>>[0]
type ConfiguredStep = StepScope & { item: StepperEntry }
defineSlots<{
  default?(scope: RootScope): VNode[]
  title?(scope: ConfiguredStep): VNode[]
  label?(scope: ConfiguredStep): VNode[]
  icon?(scope: ConfiguredStep): VNode[]
  description?(scope: ConfiguredStep): VNode[]
}>()
const emits = defineEmits<StepperRootEmits>()
const active = useControllableState(() => props.modelValue, () => props.defaultValue ?? 1, value => emits("update:modelValue", value))
const forwarded = useForwardProps(reactiveOmit(props, "locale", "items", "renderLabel", "class", "modelValue", "defaultValue"))
function declared(nodes: VNode[]) {
  return declarationNodes(nodes, [StepperItem]).map((node, i, all) =>
    cloneVNode(node, { key: node.key ?? node.props?.step, "data-last": i === all.length - 1 ? "" : undefined }))
}
</script>

<template>
  <StepperRoot data-sv-ui data-slot="stepper" v-slot="scope" v-bind="forwarded" v-model="active"
    :class="cn('sv:flex sv:gap-2 sv:data-[orientation=vertical]:flex-col', props.class)">
    <RenderNodes v-if="$slots.default" :nodes="declared($slots.default(scope))" />
    <template v-else>
      <StepperItem v-for="(item, index) in items" :key="item.step ?? item.value" :step="item.step ?? item.value"
        :locale="item.locale" :title="item.title" :label="item.label" :description="item.description" :icon="item.icon" :disabled="item.disabled" :completed="item.completed"
        :data-last="index === (items?.length ?? 0) - 1 ? '' : undefined">
        <template v-if="$slots.title" #title="state"><slot name="title" :item="item" v-bind="state" /></template>
        <template v-if="$slots.label || renderLabel" #label="state"><slot name="label" :item="item" v-bind="state"><ContentOutlet :content="renderLabel" :scope="{ item }" /></slot></template>
        <template v-if="$slots.icon" #icon="state"><slot name="icon" :item="item" v-bind="state" /></template>
        <template v-if="$slots.description" #description="state"><slot name="description" :item="item" v-bind="state" /></template>
      </StepperItem>
    </template>
  </StepperRoot>
</template>
