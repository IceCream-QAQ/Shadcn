<script setup lang="ts">
import { computed, useId, useSlots } from "vue"
import { ChevronRight } from "@lucide/vue"
import { useMenu, type MenuKey, type MenuOption } from "./types.js"

defineOptions({ name: "SMenuItem" })
const props = defineProps<{ value: MenuKey; label?: string; href?: string; disabled?: boolean; option?: MenuOption }>()
const menu = useMenu()
const id = useId()
const item = computed<MenuOption>(() => props.option ?? { key: props.value, label: props.label ?? String(props.value), href: props.href, disabled: props.disabled })
const opened = computed(() => !item.value.disabled && menu.expanded.value.includes(item.value.key))
const active = computed(() => menu.selected.value === item.value.key)
const slots = useSlots()
const branch = () => Boolean(slots.children || item.value.children?.length)
const link = () => !item.value.disabled && !branch() ? item.value.href : undefined
function activate(event: Event) {
  if (item.value.disabled) return
  if (branch()) menu.toggle(item.value.key)
  else menu.activate(item.value, event)
}
const Label = () => menu.label(item.value)
</script>

<template>
  <li data-sv-ui data-slot="menu-item">
    <component :is="link() ? 'a' : 'button'" :href="link()" :type="link() ? undefined : 'button'"
      :disabled="item.disabled || undefined" :aria-current="active ? 'page' : undefined"
      :aria-expanded="branch() ? opened : undefined" :aria-controls="branch() ? id : undefined"
      class="sv:flex sv:w-full sv:items-center sv:gap-2 sv:rounded-md sv:px-3 sv:py-2 sv:text-sm sv:text-left sv:hover:bg-accent sv:aria-[current=page]:bg-accent sv:disabled:opacity-50"
      @click="activate">
      <slot :option="item"><Label /></slot>
      <ChevronRight v-if="branch()" aria-hidden="true"
        class="sv:ml-auto sv:size-4" :class="{ 'sv:rotate-90': opened }" />
    </component>
    <ul v-if="branch()" v-show="opened" :id="id" class="sv:grid sv:gap-1 sv:pl-4">
      <slot name="children">
        <MenuItem v-for="child in item.children" :key="child.key" :value="child.key" :option="child" />
      </slot>
    </ul>
  </li>
</template>
