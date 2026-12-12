<script setup lang="ts" generic="Value = unknown">
import type { VNode } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SOption" })
defineProps<{ label?: DisplayAble; value: Value; disabled?: boolean; textValue?: string }>()
type LabelSlot = (scope: { value: Value }) => VNode[]
defineSlots<{ label?: LabelSlot; default?: LabelSlot }>()
</script>

<template></template>
