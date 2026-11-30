<script setup lang="ts">
import type { DisplayAble } from "../../lib/display-able.js"
import type { MenuKey, MenuOption } from "./types.js"

defineOptions({ name: "SMenuGroup" })
defineProps<{ value: MenuKey; label?: DisplayAble; type?: "group" | "radio-group"; modelValue?: MenuKey; defaultValue?: MenuKey; disabled?: boolean }>()
defineEmits<{ "update:modelValue": [value: MenuKey] }>()
defineSlots<{ default?(): any; label?(scope: { option: MenuOption }): any }>()
</script>

<template></template>
