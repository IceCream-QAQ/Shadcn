<template>
  <s-context-menu :content-props="{ 'aria-label': '文件操作' }">
    <template #trigger>
      <button type="button" class="file">
        <strong>会议纪要.md</strong>
        <span>{{ favorite ? '已收藏' : '右键或长按查看操作' }}</span>
      </button>
    </template>
    <s-menu-item value="favorite" type="checkbox" v-model:checked="favorite" label="加入收藏" />
  </s-context-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SContextMenu, SMenuItem } from '@icecreamqaq/shadcn/context-menu'

const favorite = ref(false)
</script>

<style scoped>
.file { display: grid; gap: .5rem; min-width: 12rem; padding: 1.5rem; border: 1px dashed var(--sv-border); border-radius: var(--sv-radius); text-align: start; }
.file span { color: var(--sv-muted-foreground); font-size: .875rem; }
</style>
