<script setup lang="ts" generic="TFeatures extends TableFeatures, TData extends RowData">
import { FlexRender, type RowData, type Table as TableInstance, type TableFeatures } from "@tanstack/vue-table"
import { Table, TableBody, TableCell, TableEmpty, TableHead, TableHeader, TableRow } from "../table/index.js"
import type { TableDataProps, TableSlots, TableSort } from "../table/columns.js"
import { ContentOutlet } from "../../lib/render-content.js"

defineOptions({ name: "SDataTable" })

const props = defineProps<TableDataProps<TData> & { table?: TableInstance<TFeatures, TData> }>()
const slots = defineSlots<TableSlots<TData>>()
const emit = defineEmits<{ "update:sort": [sort: TableSort | null] }>()
</script>

<template>
  <div data-sv-ui data-slot="data-table" class="sv:rounded-md sv:border">
    <Table v-if="table">
      <TableHeader>
        <TableRow v-for="group in table.getHeaderGroups()" :key="group.id">
          <TableHead v-for="header in group.headers" :key="header.id" :colspan="header.colSpan">
            <slot v-if="!header.isPlaceholder" name="header" :column="{ key: header.column.id }"><FlexRender :header="header" /></slot>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="row in table.getRowModel().rows" :key="row.id">
          <TableCell v-for="cell in ('getVisibleCells' in row ? row.getVisibleCells() : row.getAllCells())" :key="cell.id">
            <slot name="cell" :column="{ key: cell.column.id }" :row="row.original" :row-index="row.index" :value="cell.getValue()"><FlexRender :cell="cell" /></slot>
          </TableCell>
        </TableRow>
        <TableEmpty v-if="!table.getRowModel().rows.length" :colspan="table.getAllLeafColumns().length">
          <slot name="empty"><ContentOutlet :content="empty ?? 'No results.'" /></slot>
        </TableEmpty>
      </TableBody>
    </Table>
    <Table v-else :data="props.data ?? []" :columns="columns" :row-key="rowKey" :empty="empty"
      :sort="sort" :default-sort="defaultSort" @update:sort="emit('update:sort', $event)">
      <template v-if="slots.default" #default><slot /></template>
      <template v-if="slots.cell" #cell="scope"><slot name="cell" v-bind="scope" /></template>
      <template v-if="slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
      <template v-if="slots.empty" #empty><slot name="empty" /></template>
    </Table>
  </div>
</template>
