<template>
  <s-item variant="outline" class="file">
    <s-item-media variant="icon"><file-text /></s-item-media>
    <s-item-content>
      <s-item-title>设计评审记录</s-item-title>
      <s-item-description>会议文档 · 3 页</s-item-description>
    </s-item-content>
    <s-item-actions>
      <s-button size="sm" variant="outline" :aria-pressed="saved" @click="saved = !saved">
        {{ saved ? '已收藏' : '收藏' }}
      </s-button>
    </s-item-actions>
  </s-item>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FileText } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SItem, SItemActions, SItemContent, SItemDescription, SItemMedia, SItemTitle } from '@icecreamqaq/shadcn/item'

const saved = ref(false)
</script>

<style scoped>
.file { width: min(100%, 25rem); }
</style>
