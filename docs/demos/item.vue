<template>
  <s-item variant="outline" class="file" title="设计评审记录" description="会议文档 · 3 页" media-variant="icon">
    <template #media><file-text aria-hidden="true" /></template>
    <template #actions>
      <s-button size="sm" variant="outline" :aria-pressed="saved" @click="saved = !saved">
        {{ saved ? '已收藏' : '收藏' }}
      </s-button>
    </template>
  </s-item>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { FileText } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SItem } from '@icecreamqaq/shadcn/item'

const saved = ref(false)
</script>

<style scoped>
.file { width: min(100%, 25rem); }
</style>
