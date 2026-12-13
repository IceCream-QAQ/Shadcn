<script setup lang="ts">
import type { VNode } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import type { TabItem, TabScope } from "./types.js"

defineOptions({ name: "STabPane" })
defineProps<{
  value: string | number
  label?: DisplayAble
  disabled?: boolean
  forceMount?: boolean
  content?: TabItem["content"]
}>()
defineSlots<{
  label?(scope: TabScope): VNode[]
  content?(scope: TabScope): VNode[]
  default?(scope: TabScope): VNode[]
}>()
</script>

<template></template>
