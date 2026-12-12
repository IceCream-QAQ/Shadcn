<script setup lang="ts" generic="TFeatures extends TableFeatures, TData extends RowData">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { FlexRender, type RowData, type Table as TableInstance, type TableFeatures } from "@tanstack/vue-table"
import { computed } from "vue"
import Table from "../table/Table.vue"
import TableBody from "../table/TableBody.vue"
import TableCell from "../table/TableCell.vue"
import TableEmpty from "../table/TableEmpty.vue"
import TableHead from "../table/TableHead.vue"
import TableHeader from "../table/TableHeader.vue"
import TableRow from "../table/TableRow.vue"
import type { TableColumnOptions, TableDataProps, TableSlots, TableSort } from "../table/columns.js"
import { cellLayout, type TableColumnLayout } from "../table/layout.js"
import OverflowCell from "../table/OverflowCell.vue"
import { ContentOutlet } from "../../lib/render-content.js"

defineOptions({ name: "SDataTable" })

const props = defineProps<TableDataProps<TData> & { locale?: LocaleValue; table?: TableInstance<TFeatures, TData> }>()
const { messages } = useComponentLocale(() => props.locale)
const slots = defineSlots<TableSlots<TData>>()
const emit = defineEmits<{ "update:sort": [sort: TableSort | null] }>()
type DataRow = ReturnType<TableInstance<TFeatures, TData>["getRowModel"]>["rows"][number]
type DataColumn = ReturnType<DataRow["getAllCells"]>[number]["column"]
function viewColumn(column: DataColumn): TableColumnOptions<TData> & { key: string } {
  const meta = column.columnDef.meta as TableColumnLayout | undefined
  const sizes = column.columnDef as { size?: number; minSize?: number }
  let align = meta?.align, fixed = meta?.fixed, showOverflowTooltip = meta?.showOverflowTooltip
  for (let parent = column.parent; parent; parent = parent.parent) {
    const group = parent.columnDef.meta as TableColumnLayout | undefined
    align ??= group?.align
    fixed ??= group?.fixed
    showOverflowTooltip ??= group?.showOverflowTooltip
  }
  const pin = "getIsPinned" in column && typeof column.getIsPinned === "function" ? column.getIsPinned() : false
  // TanStack can split one group into several headers when its leaves are pinned.
  // Its default column size belongs to leaves, not to each copy of the group heading.
  const leaf = column.columns.length === 0
  const size = leaf && "getSize" in column && typeof column.getSize === "function" ? column.getSize() : undefined
  return {
    key: column.id, width: meta?.width ?? size ?? (leaf ? sizes.size : undefined),
    minWidth: meta?.minWidth ?? (leaf && size === undefined ? sizes.minSize : undefined),
    align, fixed: fixed ?? (pin || undefined), showOverflowTooltip,
  }
}
const groups = computed(() => props.table?.getHeaderGroups() ?? [])
// The final header row is the instance's visible order, including pinning, reordering and placeholders.
const leaves = computed(() => groups.value.at(-1)?.headers.map(header => viewColumn(header.column)) ?? [])
const headerRows = computed(() => groups.value.map(group => {
  let first = 0
  const headers = group.headers.map(header => {
    const column = viewColumn(header.column)
    const attributes = cellLayout(column, leaves.value, first, header.colSpan, !header.subHeaders.length)
    first += header.colSpan
    return { header, column, attributes }
  })
  return { id: group.id, headers }
}))
function cellsOf(row: DataRow) {
  const cells = "getVisibleCells" in row ? row.getVisibleCells() : row.getAllCells()
  const byId = new Map(cells.map(cell => [cell.column.id, cell]))
  return leaves.value.flatMap((column, first) => {
    const cell = byId.get(column.key)
    if (!cell) return []
    const scope = { column, row: row.original, rowIndex: row.index, value: cell.getValue() }
    const span = props.cellSpan?.(scope)
    return span?.rowspan === 0 || span?.colspan === 0 ? [] : [{ cell, scope, attributes: { ...span, ...cellLayout(column, leaves.value, first, span?.colspan) } }]
  })
}
</script>

<template>
  <div data-sv-ui data-slot="data-table" class="sv:rounded-md sv:border">
    <Table v-if="table" :caption="caption" :sticky-header="stickyHeader" :max-height="maxHeight">
      <template v-if="slots.caption" #caption><slot name="caption" /></template>
      <template v-if="slots.footer" #footer><slot name="footer" :rows="table.getRowModel().rows.map(row => row.original)" :column-count="leaves.length" /></template>
      <TableHeader>
        <TableRow v-for="group in headerRows" :key="group.id">
          <TableHead v-for="{ header, column, attributes } in group.headers" :key="header.id" :colspan="header.colSpan" v-bind="attributes">
            <slot v-if="!header.isPlaceholder" name="header" :column="column"><FlexRender :header="header" /></slot>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="row in table.getRowModel().rows" :key="row.id">
          <TableCell v-for="{ cell, scope, attributes } in cellsOf(row)" :key="cell.id" v-bind="attributes">
            <OverflowCell v-if="scope.column.showOverflowTooltip">
              <slot name="cell" v-bind="scope"><FlexRender :cell="cell" /></slot>
              <template v-if="slots.overflow" #overflow><slot name="overflow" v-bind="scope" /></template>
            </OverflowCell>
            <slot v-else name="cell" v-bind="scope"><FlexRender :cell="cell" /></slot>
          </TableCell>
        </TableRow>
        <TableEmpty v-if="!table.getRowModel().rows.length" :colspan="Math.max(1, leaves.length)">
          <slot name="empty"><ContentOutlet :content="empty ?? messages.noResults" /></slot>
        </TableEmpty>
      </TableBody>
    </Table>
    <Table v-else :data="props.data ?? []" :columns="columns" :row-key="rowKey" :empty="empty" :caption="caption" :cell-span="cellSpan"
      :sort="sort" :default-sort="defaultSort" :sticky-header="stickyHeader" :max-height="maxHeight" @update:sort="emit('update:sort', $event)">
      <template v-if="slots.caption" #caption><slot name="caption" /></template>
      <template v-if="slots.footer" #footer="scope"><slot name="footer" v-bind="scope" /></template>
      <template v-if="slots.default" #default><slot /></template>
      <template v-if="slots.cell" #cell="scope"><slot name="cell" v-bind="scope" /></template>
      <template v-if="slots.overflow" #overflow="scope"><slot name="overflow" v-bind="scope" /></template>
      <template v-if="slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
      <template v-if="slots.empty" #empty><slot name="empty" /></template>
    </Table>
  </div>
</template>
