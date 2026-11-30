<script setup lang="ts">
import type { VNode } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SOptionGroup" })
defineProps<{ label?: DisplayAble; disabled?: boolean }>()
defineSlots<{ label?(): VNode[]; default?(): VNode[] }>()
</script>

<template></template>
