<script setup lang="ts" generic="Row = Record<string, any>">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { tableSections, type TableDataProps, type TableSlots, type TableSort } from "./columns.js"

defineOptions({ name: "STable" })

const props = defineProps<TableDataProps<Row> & {
  class?: HTMLAttributes["class"]
}>()
const slots = defineSlots<TableSlots<Row>>()
const emit = defineEmits<{ "update:sort": [sort: TableSort | null] }>()
const sort = useControllableState(() => props.sort, () => props.defaultSort ?? null, value => emit("update:sort", value))
const Sections = () => tableSections(props, slots, sort.value, value => { sort.value = value })
</script>

<template>
  <div data-sv-ui data-slot="table-container" class="sv:relative sv:w-full sv:overflow-auto">
    <table data-sv-ui data-slot="table" :class="cn('sv:w-full sv:caption-bottom sv:text-sm', props.class)">
      <Sections v-if="data !== undefined || columns !== undefined" />
      <slot v-else />
    </table>
  </div>
</template>
