<template>
  <s-card class="show-table-card">
    <template #header>
      <div class="show-table-heading">
        <h3>Table · Data</h3>
        <div class="show-row"><s-input v-model="filter" type="search" aria-label="筛选付款邮箱" placeholder="筛选邮箱…"><template #prefix><search aria-hidden="true" /></template></s-input>
          <s-button size="sm" variant="outline" @click="exportCsv"><download aria-hidden="true" />导出</s-button></div>
      </div>
    </template>
    <s-data-table :table="table">
      <template #caption><span class="doc-visually-hidden">示例付款记录</span></template>
      <template #header="{ column }">
        <s-checkbox v-if="column.key === 'selection'" :model-value="pageChecked" :disabled="!pageRows.length"
          aria-label="选择本页全部付款" @update:model-value="table.toggleAllPageRowsSelected($event === true)" />
        <span v-else-if="column.key === 'actions'" class="doc-visually-hidden">付款操作</span>
      </template>
      <template #cell="{ column, row, value }">
        <s-checkbox v-if="column.key === 'selection'" :model-value="table.getRow(row.id).getIsSelected()" :aria-label="'选择 ' + row.email"
          @update:model-value="table.getRow(row.id).toggleSelected($event === true)" />
        <s-badge v-else-if="column.key === 'status'" :variant="row.status === '失败' ? 'destructive' : 'outline'" :class="{ 'show-verified': row.status === '成功' }">
          <i class="show-dot" />{{ row.status }}
        </s-badge>
        <template v-else-if="column.key === 'amount'">¥{{ row.amount.toFixed(2) }}</template>
        <s-dropdown-menu v-else-if="column.key === 'actions'" :content-props="{ align: 'end' }">
          <template #trigger><s-button variant="ghost" size="icon-sm" :aria-label="row.email + ' 的操作'"><more-horizontal aria-hidden="true" /></s-button></template>
          <s-menu-group value="actions" label="操作">
            <s-menu-item value="copy" label="复制付款 ID" @select="copyId(row.id)" />
            <s-menu-item value="customer" label="查看客户" @select="toast(row.email)" />
            <s-menu-item value="refund" label="模拟退款" variant="destructive" :disabled="row.status !== '成功'" @select="refund(row.id)" />
          </s-menu-group>
        </s-dropdown-menu>
        <template v-else>{{ value }}</template>
      </template>
      <template #empty>没有匹配的付款记录</template>
    </s-data-table>
    <template #footer>
      <div class="show-between show-full">
        <span class="show-caption" role="status">本页已选 {{ count }} / {{ pageRows.length }} 行</span>
        <div class="show-row"><s-button variant="outline" size="sm" :disabled="!table.getCanPreviousPage()" @click="table.previousPage()">上一页</s-button><s-button variant="outline" size="sm" :disabled="!table.getCanNextPage()" @click="table.nextPage()">下一页</s-button></div>
      </div>
    </template>
  </s-card>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useClipboard } from '@vueuse/core'
import { Download, MoreHorizontal, Search } from '@lucide/vue'
import { SBadge } from '@icecreamqaq/shadcn/badge'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'
import { SCheckbox } from '@icecreamqaq/shadcn/checkbox'
import { SDropdownMenu, SMenuGroup, SMenuItem } from '@icecreamqaq/shadcn/dropdown-menu'
import { SInput } from '@icecreamqaq/shadcn/input'
import { toast } from '@icecreamqaq/shadcn/sonner'
import { SDataTable } from '@icecreamqaq/shadcn/data-table'
import {
  columnFilteringFeature, createFilteredRowModel, createPaginatedRowModel, filterFn_includesString,
  rowPaginationFeature, rowSelectionFeature, tableFeatures, useTable,
} from '@tanstack/vue-table'

const rows = ref([
  { id: 'PAY-101', status: '成功', email: 'ken99@example.com', method: '银行卡', amount: 316 },
  { id: 'PAY-102', status: '成功', email: 'abe45@example.com', method: '支付宝', amount: 242 },
  { id: 'PAY-103', status: '处理中', email: 'monserrat44@example.com', method: '银行卡', amount: 837 },
  { id: 'PAY-104', status: '成功', email: 'silas22@example.com', method: 'Apple Pay', amount: 874 },
  { id: 'PAY-105', status: '失败', email: 'carmella@example.com', method: '银行卡', amount: 721 },
  { id: 'PAY-106', status: '处理中', email: 'derek@example.com', method: '支付宝', amount: 129.5 },
  { id: 'PAY-107', status: '成功', email: 'olivia@example.com', method: 'Apple Pay', amount: 186 },
])
const filter = ref('')
type Payment = typeof rows.value[number]
const features = tableFeatures({
  columnFilteringFeature, filteredRowModel: createFilteredRowModel(),
  rowPaginationFeature, paginatedRowModel: createPaginatedRowModel(), rowSelectionFeature,
})
const table = useTable<typeof features, Payment>({
  features,
  data: rows,
  getRowId: (row: Payment) => row.id,
  columns: [
    { id: 'selection' },
    { accessorKey: 'status', header: '状态' },
    { accessorKey: 'email', header: '邮箱', filterFn: filterFn_includesString },
    { accessorKey: 'method', header: '方式' },
    { accessorKey: 'amount', header: '金额' },
    { id: 'actions' },
  ],
  initialState: { pagination: { pageIndex: 0, pageSize: 6 } },
  autoResetPageIndex: false,
})
watch(filter, value => {
  table.getColumn('email')?.setFilterValue(value.trim())
  table.firstPage()
})
const pageRows = computed(() => table.getRowModel().rows)
const count = computed(() => pageRows.value.filter(row => row.getIsSelected()).length)
const pageChecked = computed(() => table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() ? 'indeterminate' : false))
const { copy } = useClipboard({ legacy: true })
async function copyId(id: string) { await copy(id); toast.success('已复制付款 ID') }
function refund(id: string) {
  rows.value = rows.value.map(row => row.id === id && row.status === '成功' ? { ...row, status: '已退款' } : row)
  toast.success('已更新示例付款状态')
}
function exportCsv() {
  const csv = [['付款 ID', '状态', '邮箱', '方式', '金额'], ...table.getFilteredRowModel().rows.map(({ original: row }) => [row.id, row.status, row.email, row.method, row.amount.toFixed(2)])]
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv.map(line => line.join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'example-payments.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>
