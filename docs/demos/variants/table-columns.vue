<template>
  <s-table :data="rows" :columns="columns" row-key="id" :cell-span="span" caption="团队排班" />
</template>

<script setup lang="ts">
import { STable } from '@icecreamqaq/shadcn/table'

const rows = [
  { id: 1, team: '研发', name: '阿青' }, { id: 2, team: '研发', name: '林舟' }, { id: 3, team: '设计', name: '孟雨' },
]
const columns = [{ prop: 'team', label: '团队' }, { prop: 'name', label: '值班人' }] as const
function span({ column, rowIndex }: { column: { prop?: string }; rowIndex: number }) {
  if (column.prop === 'team' && rowIndex < 2) return { rowspan: rowIndex === 0 ? 2 : 0 }
}
</script>
