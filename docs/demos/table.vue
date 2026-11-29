<template>
  <s-table>
    <s-table-caption>本周办公用品订单</s-table-caption>
    <s-table-header>
      <s-table-row><s-table-head>单号</s-table-head><s-table-head>品名</s-table-head><s-table-head>数量</s-table-head></s-table-row>
    </s-table-header>
    <s-table-body>
      <s-table-row v-for="order in orders" :key="order.id">
        <s-table-cell>{{ order.id }}</s-table-cell>
        <s-table-cell>{{ order.item }}</s-table-cell>
        <s-table-cell>{{ order.count }}</s-table-cell>
      </s-table-row>
    </s-table-body>
  </s-table>
</template>

<script setup lang="ts">
import {
  STable, STableBody, STableCaption, STableCell, STableHead, STableHeader, STableRow,
} from '@icecreamqaq/shadcn/table'

const orders = [
  { id: 'A-102', item: '笔记本', count: 3 },
  { id: 'A-103', item: '桌面支架', count: 1 },
  { id: 'A-104', item: '文件夹', count: 6 },
]
</script>
