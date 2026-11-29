<template>
  <s-tabs default-value="draft" class="board">
    <s-tabs-list aria-label="文章状态">
      <s-tabs-trigger value="draft">草稿</s-tabs-trigger>
      <s-tabs-trigger value="published">已发布</s-tabs-trigger>
    </s-tabs-list>
    <s-tabs-content value="draft">新成员入门手册 · 编辑中</s-tabs-content>
    <s-tabs-content value="published">设计评审指南 · 已发布</s-tabs-content>
  </s-tabs>
</template>

<script setup lang="ts">
import { STabs, STabsContent, STabsList, STabsTrigger } from '@icecreamqaq/shadcn/tabs'
</script>

<style scoped>
.board { width: min(100%, 20rem); }
.board [role="tabpanel"] { padding: 1rem; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); font-size: .875rem; }
</style>
