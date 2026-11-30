<script setup lang="ts">
import type { MenuChecked, MenuKey, MenuOption } from "./types.js"
import type { RenderContent } from "../../lib/render-content.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SMenuItem" })
defineProps<{
  value: MenuKey
  label?: DisplayAble
  shortcut?: DisplayAble
  content?: RenderContent<{ option: MenuOption }>
  type?: "item" | "separator" | "checkbox"
  checked?: MenuChecked
  defaultChecked?: MenuChecked
  textValue?: string
  href?: string
  disabled?: boolean
  variant?: "default" | "destructive"
  active?: boolean
}>()
defineEmits<{ select: [event: Event]; "update:checked": [checked: boolean] }>()
type Scope = { option: MenuOption }
defineSlots<{ default?(scope: Scope): any; label?(scope: Scope): any; shortcut?(scope: Scope): any; content?(scope: Scope): any; children?(): any }>()
</script>

<template></template>
