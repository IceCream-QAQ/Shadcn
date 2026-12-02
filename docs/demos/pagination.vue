<template>
  <div class="pages">
    <output>第 {{ (page - 1) * pageSize + 1 }}–{{ Math.min(page * pageSize, total) }} 条，共 {{ total }} 条</output>
    <s-pagination v-model:page="page" :total="total" :items-per-page="pageSize" :sibling-count="0" show-edges>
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
const pageSize = 6
</script>

<style scoped>
.pages { display: grid; width: 100%; justify-items: center; gap: .75rem; }
output { color: var(--sv-muted-foreground); font-size: .875rem; }
</style>
