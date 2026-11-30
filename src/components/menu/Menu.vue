<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { provideMenuNavigation, type MenuNavigationEmits, type MenuNavigationProps } from "./navigation.js"
import type { RenderContent } from "../../lib/render-content.js"
import MenuBranch from "./MenuBranch.vue"
import { menuDeclarations } from "./declarations.js"
import type { MenuOption } from "./types.js"
import { menuLabel } from "../../lib/menu-entries.js"

defineOptions({ name: "SMenu" })
const props = defineProps<MenuNavigationProps & {
  options?: readonly MenuOption[]
  renderLabel?: RenderContent<{ option: MenuOption }>
  class?: HTMLAttributes["class"]
}>()
const emit = defineEmits<MenuNavigationEmits>()
const slots = defineSlots<{ default?(): any; label?(scope: { option: MenuOption }): any }>()
provideMenuNavigation(props, emit, option => menuLabel(option, slots.label, props.renderLabel))
</script>

<template>
  <nav data-sv-ui data-slot="menu" :class="cn('sv:grid sv:gap-1', props.class)">
    <ul class="sv:grid sv:gap-1">
      <MenuBranch v-for="option in slots.default ? menuDeclarations(slots.default()) : options" :key="option.key" :item="option" />
    </ul>
  </nav>
</template>
