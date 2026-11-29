<template>
  <s-empty v-if="!note" title="还没有笔记" description="创建第一条笔记来记录今天的想法。">
    <template #icon><notebook-pen aria-hidden="true" /></template>
    <template #action><s-button size="sm" @click="note = '新笔记'">创建笔记</s-button></template>
  </s-empty>
  <div v-else class="note">
    <span>{{ note }}</span>
    <s-button variant="outline" size="sm" @click="note = ''">移除笔记</s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { NotebookPen } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SEmpty } from '@icecreamqaq/shadcn/empty'

const note = ref('')
</script>

<style scoped>
.note { display: flex; align-items: center; gap: 1rem; }
</style>
