<template>
  <s-tooltip :delay-duration="200" :content-props="{ side: 'top' }">
    <template #trigger>
      <s-button variant="outline" :aria-pressed="pinned" @click="pinned = !pinned">
        {{ pinned ? '已置顶' : '置顶文档' }}
      </s-button>
    </template>
    {{ pinned ? '恢复原有排序' : '在文档列表中优先显示' }}
  </s-tooltip>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STooltip } from '@icecreamqaq/shadcn/tooltip'

const pinned = ref(false)
</script>
