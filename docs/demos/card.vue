<template>
  <s-card class="reading">
    <s-card-header>
      <s-card-title>接口设计手册</s-card-title>
      <s-card-description>团队阅读清单</s-card-description>
    </s-card-header>
    <s-card-content>本周阅读第三章，讨论如何给公共接口命名。</s-card-content>
    <s-card-footer>
      <s-button size="sm" variant="outline" :aria-pressed="saved" @click="saved = !saved">
        {{ saved ? '已收藏' : '加入收藏' }}
      </s-button>
    </s-card-footer>
  </s-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard, SCardContent, SCardDescription, SCardFooter, SCardHeader, SCardTitle } from '@icecreamqaq/shadcn/card'

const saved = ref(false)
</script>

<style scoped>
.reading { width: min(100%, 23rem); }
</style>
