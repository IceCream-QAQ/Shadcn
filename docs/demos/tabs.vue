<template>
  <s-tabs default-value="draft" aria-label="文章状态" class="board">
    <s-tab-pane value="draft" label="草稿">新成员入门手册 · 编辑中</s-tab-pane>
    <s-tab-pane value="published" label="已发布">设计评审指南 · 已发布</s-tab-pane>
  </s-tabs>
</template>

<script setup lang="ts">
import { STabs, STabPane } from '@icecreamqaq/shadcn/tabs'
</script>

<style scoped>
.board { width: min(100%, 20rem); }
.board :deep([role="tabpanel"]) { padding: 1rem; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); font-size: .875rem; }
</style>
