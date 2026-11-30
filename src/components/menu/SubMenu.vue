<script setup lang="ts">
import type { MenuKey, MenuOption } from "./types.js"
import type { RenderContent } from "../../lib/render-content.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SSubMenu" })
defineProps<{ value: MenuKey; label?: DisplayAble; content?: RenderContent<{ option: MenuOption }>; disabled?: boolean; open?: boolean; defaultOpen?: boolean }>()
defineEmits<{ "update:open": [open: boolean] }>()
defineSlots<{ default?(): any; label?(scope: { option: MenuOption }): any; content?(scope: { option: MenuOption }): any }>()
</script>

<template></template>
