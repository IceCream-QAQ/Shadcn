<script setup lang="ts">
import { computed, useId } from "vue"
import { ChevronRight } from "@lucide/vue"
import { useControllableState } from "../../lib/controllable.js"
import { ContentOutlet } from "../../lib/render-content.js"
import { useMenu, type MenuKey, type MenuOption } from "./types.js"

const props = defineProps<{ item: MenuOption; radio?: MenuKey; disabled?: boolean }>()
const emit = defineEmits<{ choose: [value: MenuKey] }>()
const menu = useMenu()
const id = useId()
const disabled = computed(() => !!(props.disabled || props.item.disabled))
const isGroup = computed(() => props.item.type === "group" || props.item.type === "radio-group")
const isRadio = computed(() => props.item.type === "radio-group")
const branch = computed(() => !!props.item.children)
const active = computed(() => menu.selected.value === props.item.key)
const open = computed(() => props.item.open ?? menu.isExpanded(props.item))
const checked = useControllableState(() => props.item.checked, () => props.item.defaultChecked ?? false, value => props.item.onUpdateChecked?.(value === true))
const choice = useControllableState(() => props.item.modelValue, () => props.item.defaultValue ?? "", value => props.item.onUpdateValue?.(value))
const link = computed(() => !disabled.value && !branch.value ? props.item.href : undefined)
const Label = () => menu.label(props.item)
function activate(event: Event) {
  if (disabled.value) return
  if (branch.value) {
    menu.toggleOption(props.item, !open.value)
    return
  }
  menu.activate(props.item, event)
  if (props.item.type === "checkbox") checked.value = checked.value !== true
  if (props.radio !== undefined) emit("choose", props.item.key)
}
</script>

<template>
  <li v-if="item.type === 'separator'" role="separator" class="sv:my-1 sv:border-t" />
  <li v-else-if="isGroup" role="presentation">
    <span v-if="item.label || item.renderLabel" :id="id" class="sv:px-3 sv:text-xs sv:font-medium"><Label /></span>
    <ul :role="isRadio ? 'radiogroup' : 'group'" :aria-labelledby="item.label || item.renderLabel ? id : undefined">
      <MenuBranch v-for="child in item.children" :key="child.key" :item="child" :disabled="disabled"
        :radio="isRadio ? choice : undefined" @choose="choice = $event" />
    </ul>
  </li>
  <li v-else data-sv-ui data-slot="menu-item">
    <component :is="link ? 'a' : 'button'" :href="link" :type="link ? undefined : 'button'" :disabled="disabled || undefined"
      :role="item.type === 'checkbox' ? 'checkbox' : radio !== undefined ? 'radio' : undefined"
      :aria-checked="item.type === 'checkbox' ? (checked === 'indeterminate' ? 'mixed' : checked) : radio !== undefined ? radio === item.key : undefined"
      :aria-current="active ? 'page' : undefined" :aria-expanded="branch ? open : undefined" :aria-controls="branch ? id : undefined"
      class="sv:flex sv:w-full sv:items-center sv:gap-2 sv:rounded-md sv:px-3 sv:py-2 sv:text-sm sv:text-left sv:hover:bg-accent sv:aria-[current=page]:bg-accent sv:disabled:opacity-50"
      @click="activate">
      <Label />
      <span v-if="item.shortcut || item.renderShortcut" class="sv:ml-auto sv:text-xs"><ContentOutlet :content="item.renderShortcut ?? item.shortcut" :scope="{ option: item }" /></span>
      <ChevronRight v-if="branch" aria-hidden="true" class="sv:ml-auto sv:size-4" :class="{ 'sv:rotate-90': open }" />
    </component>
    <ul v-if="branch" v-show="open" :id="id" class="sv:grid sv:gap-1 sv:pl-4">
      <MenuBranch v-for="child in item.children" :key="child.key" :item="child" />
    </ul>
  </li>
</template>
