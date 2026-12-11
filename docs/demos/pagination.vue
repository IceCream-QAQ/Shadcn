<template>
  <div class="pages">
    <s-pagination v-model:page="page" :total="total" v-model:items-per-page="pageSize" :page-sizes="[6, 12, 18]" page-size-label="每页条数" :sibling-count="0" show-edges>
      <template #total="{ total: count }">共 {{ count }} 条</template>
      <template #first>首页</template>
      <template #prev>上一页</template>
      <template #next>下一页</template>
      <template #last>末页</template>
    </s-pagination>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SPagination } from '@icecreamqaq/shadcn/pagination'

const page = ref(1)
const total = 36
const pageSize = ref(6)
</script>

<style scoped>
.pages { display: grid; width: 100%; justify-items: center; gap: .75rem; }
output { color: var(--sv-muted-foreground); font-size: .875rem; }
</style>
