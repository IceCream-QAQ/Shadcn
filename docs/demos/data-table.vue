<template>
  <section class="directory" aria-label="团队成员">
    <s-input v-model="query" type="search" aria-label="按姓名筛选" placeholder="按姓名筛选" />
    <s-data-table :table="table">
      <template #empty>没有找到匹配的成员。</template>
    </s-data-table>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { tableFeatures, useTable } from '@tanstack/vue-table'
import { SDataTable } from '@icecreamqaq/shadcn/data-table'
import { SInput } from '@icecreamqaq/shadcn/input'

const members = [{ name: '林舟', team: '产品' }, { name: '孟雨', team: '设计' }, { name: '陈夏', team: '工程' }]
const query = ref('')
const filtered = computed(() => members.filter(row => row.name.includes(query.value.trim())))
const table = useTable({
  features: tableFeatures({}),
  get data() { return filtered.value },
  columns: [
    { accessorKey: 'name', header: '姓名' },
    { accessorKey: 'team', header: '团队' },
  ],
})
</script>

<style scoped>
.directory { display: grid; gap: 0.75rem; width: min(100%, 24rem); }
</style>
