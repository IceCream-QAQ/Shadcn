<template>
  <s-select v-model="team" :options="teams" aria-label="筛选团队" />
  <s-table :data="visible" :columns="columns" row-key="id">
    <s-table-column prop="name" label="成员" sortable>
      <template #default="{ row }"><strong>{{ row.name }}</strong></template>
    </s-table-column>
  </s-table>
  <s-alert v-if="!visible.length" :title="emptyTitle">
    <template #description>换一个团队试试。</template>
  </s-alert>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { SAlert, SSelect, STable, STableColumn, type TableColumnOptions } from '@icecreamqaq/shadcn'

const team = ref('all')
const teams = [{ value: 'all', label: '所有团队' }, { value: 'design', label: '设计' }, { value: 'ops', label: '运维' }]
const members = [{ id: 1, name: '林舟', team: 'design' }, { id: 2, name: '陈夏', team: 'dev' }]
const columns: TableColumnOptions<typeof members[number]>[] = [
  { prop: 'id', label: '编号', renderCell: ({ row }) => h('code', String(row.id)) },
]
const visible = computed(() => members.filter(row => team.value === 'all' || row.team === team.value))
const emptyTitle = h('strong', '该团队暂无成员')
</script>
