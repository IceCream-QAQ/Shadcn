<template>
  <s-tooltip-provider :delay-duration="200">
    <s-tooltip>
      <s-tooltip-trigger as-child>
        <s-button variant="outline" :aria-pressed="pinned" @click="pinned = !pinned">
          {{ pinned ? '已置顶' : '置顶文档' }}
        </s-button>
      </s-tooltip-trigger>
      <s-tooltip-content side="top">
        {{ pinned ? '恢复原有排序' : '在文档列表中优先显示' }}
      </s-tooltip-content>
    </s-tooltip>
  </s-tooltip-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STooltip, STooltipContent, STooltipProvider, STooltipTrigger } from '@icecreamqaq/shadcn/tooltip'

const pinned = ref(false)
</script>
