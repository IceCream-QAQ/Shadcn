<template>
  <div class="pages">
    <output>第 {{ (page - 1) * pageSize + 1 }}–{{ Math.min(page * pageSize, total) }} 条，共 {{ total }} 条</output>
    <s-pagination v-model:page="page" :total="total" :items-per-page="pageSize" :sibling-count="0" show-edges>
      <s-pagination-content v-slot="{ items }">
        <s-pagination-previous size="sm" aria-label="上一页">上页</s-pagination-previous>
        <template v-for="(item, index) in items" :key="index">
          <s-pagination-item v-if="item.type === 'page'" :value="item.value" :is-active="item.value === page">
            {{ item.value }}
          </s-pagination-item>
          <s-pagination-ellipsis v-else :index="index" />
        </template>
        <s-pagination-next size="sm" aria-label="下一页">下页</s-pagination-next>
      </s-pagination-content>
    </s-pagination>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SPagination, SPaginationContent, SPaginationEllipsis, SPaginationItem, SPaginationNext, SPaginationPrevious } from '@icecreamqaq/shadcn/pagination'

const page = ref(1)
const total = 36
const pageSize = 6
</script>

<style scoped>
.pages { display: grid; justify-items: center; gap: .75rem; }
output { color: var(--sv-muted-foreground); font-size: .875rem; }
</style>
