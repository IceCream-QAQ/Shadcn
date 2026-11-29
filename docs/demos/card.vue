<template>
  <s-card class="reading" title="接口设计手册" description="团队阅读清单">
    本周阅读第三章，讨论如何给公共接口命名。
    <template #footer>
      <s-button size="sm" variant="outline" :aria-pressed="saved" @click="saved = !saved">
        {{ saved ? '已收藏' : '加入收藏' }}
      </s-button>
    </template>
  </s-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'

const saved = ref(false)
</script>

<style scoped>
.reading { width: min(100%, 23rem); }
</style>
