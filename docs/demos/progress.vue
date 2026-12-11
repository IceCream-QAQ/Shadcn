<template>
  <div class="checklist">
    <span>已校对 {{ completed }} / {{ total }} 份文稿</span>
    <s-progress :model-value="completed" :max="total" :status="completed === total ? 'success' : 'info'" show-text aria-label="校对进度" />
    <s-button size="sm" variant="outline" @click="completed = completed === total ? 0 : completed + 1">
      {{ completed === total ? '重新开始' : '完成一份' }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SProgress } from '@icecreamqaq/shadcn/progress'

const completed = ref(2)
const total = 4
</script>

<style scoped>
.checklist { display: grid; gap: 0.75rem; width: min(100%, 18rem); }
.checklist button { justify-self: start; }
</style>
