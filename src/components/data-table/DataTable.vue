<script setup lang="ts" generic="TFeatures extends TableFeatures, TData extends RowData">
import { FlexRender, type RowData, type Table as TableInstance, type TableFeatures } from "@tanstack/vue-table"
import Table from "../table/Table.vue"
import TableBody from "../table/TableBody.vue"
import TableCell from "../table/TableCell.vue"
import TableEmpty from "../table/TableEmpty.vue"
import TableHead from "../table/TableHead.vue"
import TableHeader from "../table/TableHeader.vue"
import TableRow from "../table/TableRow.vue"
import type { TableDataProps, TableSlots, TableSort } from "../table/columns.js"
import { ContentOutlet } from "../../lib/render-content.js"

defineOptions({ name: "SDataTable" })

const props = defineProps<TableDataProps<TData> & { table?: TableInstance<TFeatures, TData> }>()
const slots = defineSlots<TableSlots<TData>>()
const emit = defineEmits<{ "update:sort": [sort: TableSort | null] }>()
type DataRow = ReturnType<TableInstance<TFeatures, TData>["getRowModel"]>["rows"][number]
function cellsOf(row: DataRow) {
  const cells = "getVisibleCells" in row ? row.getVisibleCells() : row.getAllCells()
  return cells.flatMap(cell => {
    const scope = { column: { key: cell.column.id }, row: row.original, rowIndex: row.index, value: cell.getValue() }
    const span = props.cellSpan?.(scope)
    return span?.rowspan === 0 || span?.colspan === 0 ? [] : [{ cell, scope, span }]
  })
}
function leafCount(table: TableInstance<TFeatures, TData>) {
  return "getVisibleLeafColumns" in table && typeof table.getVisibleLeafColumns === "function"
    ? table.getVisibleLeafColumns().length : table.getAllLeafColumns().length
}
</script>

<template>
  <div data-sv-ui data-slot="data-table" class="sv:rounded-md sv:border">
    <Table v-if="table" :caption="caption">
      <template v-if="slots.caption" #caption><slot name="caption" /></template>
      <template v-if="slots.footer" #footer><slot name="footer" :rows="table.getRowModel().rows.map(row => row.original)" :column-count="leafCount(table)" /></template>
      <TableHeader>
        <TableRow v-for="group in table.getHeaderGroups()" :key="group.id">
          <TableHead v-for="header in group.headers" :key="header.id" :colspan="header.colSpan">
            <slot v-if="!header.isPlaceholder" name="header" :column="{ key: header.column.id }"><FlexRender :header="header" /></slot>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="row in table.getRowModel().rows" :key="row.id">
          <TableCell v-for="{ cell, scope, span } in cellsOf(row)" :key="cell.id" v-bind="span">
            <slot name="cell" v-bind="scope"><FlexRender :cell="cell" /></slot>
          </TableCell>
        </TableRow>
        <TableEmpty v-if="!table.getRowModel().rows.length" :colspan="Math.max(1, leafCount(table))">
          <slot name="empty"><ContentOutlet :content="empty ?? 'No results.'" /></slot>
        </TableEmpty>
      </TableBody>
    </Table>
    <Table v-else :data="props.data ?? []" :columns="columns" :row-key="rowKey" :empty="empty" :caption="caption" :cell-span="cellSpan"
      :sort="sort" :default-sort="defaultSort" @update:sort="emit('update:sort', $event)">
      <template v-if="slots.caption" #caption><slot name="caption" /></template>
      <template v-if="slots.footer" #footer="scope"><slot name="footer" v-bind="scope" /></template>
      <template v-if="slots.default" #default><slot /></template>
      <template v-if="slots.cell" #cell="scope"><slot name="cell" v-bind="scope" /></template>
      <template v-if="slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
      <template v-if="slots.empty" #empty><slot name="empty" /></template>
    </Table>
  </div>
</template>
