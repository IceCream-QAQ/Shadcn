<script setup lang="ts">
import type { SelectRootEmits, SelectRootProps } from "reka-ui"
import type { RenderContent } from "../../lib/render-content.js"
import type { SelectEntry, SelectOption } from "./options.js"
import { reactiveOmit } from "@vueuse/core"
import { SelectRoot, useForwardPropsEmits } from "reka-ui"
import { Comment, Fragment, Text, h, type VNode, type VNodeChild, type FunctionalComponent } from "vue"
import { ContentOutlet, renderContent } from "../../lib/render-content.js"
import { optionNodes, selectionLabel } from "./options.js"
import SelectTrigger from "./SelectTrigger.vue"
import SelectValue from "./SelectValue.vue"
import SelectContent from "./SelectContent.vue"
import SelectItem from "./SelectItem.vue"
import SelectGroup from "./SelectGroup.vue"
import SelectLabel from "./SelectLabel.vue"
import SelectSeparator from "./SelectSeparator.vue"

defineOptions({ name: "SSelect", inheritAttrs: false })

const props = defineProps<SelectRootProps & {
  options?: readonly SelectEntry[]
  placeholder?: string
  renderOption?: RenderContent<{ option: SelectOption }>
  renderValue?: RenderContent<{ modelValue: SelectRootProps["modelValue"] }>
}>()
const emits = defineEmits<SelectRootEmits>()
type Scope = { modelValue: SelectRootProps["modelValue"]; open: boolean }
const slots = defineSlots<{
  default?(scope: Scope): VNode[]
  options?(): VNode[]
  option?(scope: { option: SelectOption }): VNode[]
  value?(scope: { modelValue: Scope["modelValue"] }): VNode[]
}>()
const itemTypes = new Set<unknown>([SelectItem, SelectGroup, SelectLabel, SelectSeparator])
function isItem(node: VNode): boolean {
  if (node.type === Fragment) return (node.children as VNode[]).every(isItem)
  return itemTypes.has(node.type) || node.type === Comment || (node.type === Text && !String(node.children).trim())
}
const Layout: FunctionalComponent<{ scope: Scope }, {}, { default(args: { nodes?: VNode[] }): VNodeChild }> =
  ({ scope }, { slots: layout }) => {
    const nodes = slots.default?.(scope)
    return nodes?.length && !nodes.every(isItem) ? nodes : layout.default?.({ nodes })
  }
const Items = ({ nodes }: { nodes: VNode[] }) => nodes
const Options = () => optionNodes(props.options ?? [], (option, key, disabled) => h(SelectItem, {
  key, value: option.value, disabled: disabled || option.disabled, textValue: option.label,
}, () => slots.option?.({ option }) ?? renderContent(option.renderLabel ?? props.renderOption ?? option.label, { option })),
(group, key, children) => h(SelectGroup, { key }, () => [h(SelectLabel, null, () => group.label), ...children()]))

const forwarded = useForwardPropsEmits(reactiveOmit(props, "options", "placeholder", "renderOption", "renderValue"), emits)
</script>

<template>
  <SelectRoot
    v-slot="slotProps"
    data-sv-ui
    data-slot="select"
    v-bind="forwarded"
  >
    <Layout :scope="slotProps" v-slot="{ nodes }">
      <SelectTrigger v-bind="$attrs">
        <SelectValue :placeholder="placeholder">
          <template v-if="options || $slots.value || renderValue" #default>
            <slot name="value" :model-value="slotProps.modelValue">
              <ContentOutlet :content="renderValue" :scope="{ modelValue: slotProps.modelValue }">{{ selectionLabel(options ?? [], slotProps.modelValue, by) || placeholder }}</ContentOutlet>
            </slot>
          </template>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <Items v-if="nodes?.length" :nodes="nodes" />
        <slot v-else name="options"><Options /></slot>
      </SelectContent>
    </Layout>
  </SelectRoot>
</template>
