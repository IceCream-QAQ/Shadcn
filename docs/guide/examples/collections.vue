<template>
  <section aria-label="按团队筛选成员" class="directory">
    <s-select v-model="team" :options="teams" aria-label="筛选团队" />
    <s-data-table :data="visible" :columns="columns" row-key="id">
      <s-table-column prop="name" label="成员" sortable>
        <template #default="{ row }"><strong>{{ row.name }}</strong></template>
      </s-table-column>
      <template #empty>
        <s-alert :title="emptyTitle" description="换一个团队试试。" />
      </template>
    </s-data-table>
  </section>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { SAlert, SDataTable, SSelect, STableColumn, createTableColumn, type TableColumnOptions } from '@icecreamqaq/shadcn'

const team = ref('all')
const teams = [{ value: 'all', label: '所有团队' }, { value: 'design', label: '设计' }, { value: 'ops', label: '运维' }]
const members = [{ id: 1, name: '林舟', team: 'design' }, { id: 2, name: '陈夏', team: 'dev' }]
type Member = typeof members[number]
const column = createTableColumn<Member>()
const columns: TableColumnOptions<Member>[] = [
  { prop: 'id', label: '编号', renderCell: ({ value }) => h('code', value.toFixed()) },
  column({ key: 'designer', label: '设计组', accessor: row => row.team === 'design', renderCell: ({ value }) => value ? '是' : '否' }),
]
const visible = computed(() => members.filter(row => team.value === 'all' || row.team === team.value))
const emptyTitle = h('strong', '该团队暂无成员')
</script>

<style scoped>
.directory { display: grid; gap: .75rem; width: min(100%, 24rem); }
</style>
