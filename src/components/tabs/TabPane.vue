<script setup lang="ts">
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "STabPane" })
defineProps<{ value: string | number; label?: DisplayAble; disabled?: boolean; forceMount?: boolean; content?: DisplayAble }>()
defineSlots<{ label?(scope: { value: string | number }): any; content?(scope: { value: string | number }): any; default?(scope: { value: string | number }): any }>()
</script>

<template></template>
