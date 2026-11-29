<script setup lang="ts">
import { provide, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import MenuItem from "./MenuItem.vue"
import { menuContext, type MenuKey, type MenuOption } from "./types.js"

defineOptions({ name: "SMenu" })
const props = defineProps<{
  options?: readonly MenuOption[]
  modelValue?: MenuKey | null
  defaultValue?: MenuKey | null
  expandedKeys?: readonly MenuKey[]
  defaultExpandedKeys?: readonly MenuKey[]
  renderLabel?: RenderContent<{ option: MenuOption }>
  class?: HTMLAttributes["class"]
}>()
const emit = defineEmits<{
  "update:modelValue": [value: MenuKey]
  "update:expandedKeys": [keys: MenuKey[]]
  select: [option: MenuOption, event: Event]
}>()
const slots = defineSlots<{ default?(): any; label?(scope: { option: MenuOption }): any }>()
const selected = useControllableState(() => props.modelValue, () => props.defaultValue ?? null, key => {
  if (key !== null) emit("update:modelValue", key)
})
const expanded = useControllableState<readonly MenuKey[]>(() => props.expandedKeys, () => props.defaultExpandedKeys ?? [], keys => emit("update:expandedKeys", [...keys]))
provide(menuContext, {
  selected, expanded,
  toggle(key) {
    expanded.value = expanded.value.includes(key) ? expanded.value.filter(value => value !== key) : [...expanded.value, key]
  },
  activate(option, event) {
    if (option.disabled) return
    option.onSelect?.(option, event)
    emit("select", option, event)
    if (!event.defaultPrevented) selected.value = option.key
  },
  label(option) {
    return slots.label?.({ option }) ?? renderContent(option.renderLabel ?? props.renderLabel ?? option.label, { option })
  },
})
</script>

<template>
  <nav data-sv-ui data-slot="menu" :class="cn('sv:grid sv:gap-1', props.class)">
    <ul class="sv:grid sv:gap-1">
      <slot>
        <MenuItem v-for="option in options" :key="option.key" :value="option.key" :option="option" />
      </slot>
    </ul>
  </nav>
</template>
