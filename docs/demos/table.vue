<template>
  <div class="sv:grid sv:w-full sv:gap-3">
    <s-input v-model="query" aria-label="筛选订单" placeholder="搜索单号或品名" />
    <s-table :data="visible" row-key="id" caption="本周办公用品订单">
      <s-table-column prop="id" label="单号" />
      <s-table-column prop="item" label="品名">
        <template #cell="{ value }"><strong>{{ value }}</strong></template>
      </s-table-column>
      <s-table-column prop="count" label="数量" sortable />
      <template #empty>没有匹配的订单</template>
      <template #footer="{ rows }">
        <tr><th scope="row" colspan="2" class="sv:p-2 sv:text-left">合计</th><td class="sv:p-2">{{ total(rows) }}</td></tr>
      </template>
    </s-table>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { SInput } from '@icecreamqaq/shadcn/input'
import { STable, STableColumn } from '@icecreamqaq/shadcn/table'

const query = ref('')
const orders = [
  { id: 'A-102', item: '笔记本', count: 3 },
  { id: 'A-103', item: '桌面支架', count: 1 },
  { id: 'A-104', item: '文件夹', count: 6 },
]
const visible = computed(() => orders.filter(row => (row.id + row.item).includes(query.value.trim())))
const total = (rows: readonly { count: number }[]) => rows.reduce((sum, row) => sum + row.count, 0)
</script>
