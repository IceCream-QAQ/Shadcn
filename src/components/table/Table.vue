<script setup lang="ts" generic="Row = Record<string, any>">
import { h, useTemplateRef, type HTMLAttributes, type VNodeChild } from "vue"
import { declarationNodes } from "../../lib/declaration-nodes.js"
import TableColumn from "./TableColumn.vue"
import { cn } from "../../lib/cn.js"
import { DisplayContent } from "../../lib/display.js"
import TableCaption from "./TableCaption.vue"
import TableFooter from "./TableFooter.vue"
import { useControllableState } from "../../lib/controllable.js"
import { tableSections, type TableDataProps, type TableSlots, type TableSort } from "./columns.js"
import { cssSize, usePinnedColumns } from "./layout.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"

defineOptions({ name: "STable" })

const props = defineProps<TableDataProps<Row> & {
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
}>()
const slots = defineSlots<TableSlots<Row>>()
const { locale, messages } = useComponentLocale(() => props.locale)
usePinnedColumns(useTemplateRef<HTMLTableElement>("nativeTable"))
const emit = defineEmits<{ "update:sort": [sort: TableSort | null] }>()
const sort = useControllableState(() => props.sort, () => props.defaultSort ?? null, value => emit("update:sort", value))
const Sections = ({ nodes }: { nodes?: VNodeChild }) => {
  if (props.data !== undefined || props.columns !== undefined || declarationNodes(nodes, [TableColumn]).length)
    return tableSections(props, slots, sort.value, value => { sort.value = value }, nodes, locale.value, messages.value.noResults)
  return [nodes, slots.footer ? h(TableFooter, null, () => slots.footer?.({ rows: [], columnCount: 0 })) : null]
}
</script>

<template>
  <div data-sv-ui data-slot="table-container" class="sv:relative sv:w-full sv:min-w-0 sv:overflow-auto sv:@container/sv-table" :style="{ maxHeight: cssSize(maxHeight) }">
    <table ref="nativeTable" data-sv-ui data-slot="table" :class="cn('sv:w-full sv:caption-bottom sv:text-sm',
      stickyHeader && 'sv:[&>thead]:sticky sv:[&>thead]:top-0 sv:[&>thead]:z-[2] sv:[&>thead]:bg-card sv:[&>thead]:text-card-foreground', props.class)">
      <TableCaption v-if="slots.caption || caption != null"><slot name="caption"><DisplayContent :value="caption" /></slot></TableCaption>
      <Sections :nodes="slots.default?.()" />
    </table>
  </div>
</template>
