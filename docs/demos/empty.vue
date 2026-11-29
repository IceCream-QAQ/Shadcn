<template>
  <s-empty v-if="!note">
    <s-empty-header>
      <s-empty-media variant="icon"><notebook-pen /></s-empty-media>
      <s-empty-title>还没有笔记</s-empty-title>
      <s-empty-description>创建第一条笔记来记录今天的想法。</s-empty-description>
    </s-empty-header>
    <s-empty-content><s-button size="sm" @click="note = '新笔记'">创建笔记</s-button></s-empty-content>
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
import { SEmpty, SEmptyContent, SEmptyDescription, SEmptyHeader, SEmptyMedia, SEmptyTitle } from '@icecreamqaq/shadcn/empty'

const note = ref('')
</script>

<style scoped>
.note { display: flex; align-items: center; gap: 1rem; }
</style>
