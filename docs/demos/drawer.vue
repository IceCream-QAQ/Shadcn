<template>
  <s-drawer swipe-direction="down" title="每日阅读目标" description="以五页为单位调整每日目标。">
    <template #trigger><s-button variant="outline">阅读目标 · {{ pages }} 页</s-button></template>
    <div class="goal counter">
      <s-button variant="outline" aria-label="减少五页" :disabled="pages <= 5" @click="pages -= 5">−</s-button>
      <output>{{ pages }} 页</output>
      <s-button variant="outline" aria-label="增加五页" :disabled="pages >= 100" @click="pages += 5">＋</s-button>
    </div>
    <template #footer="{ close }"><s-button @click="close()">完成</s-button></template>
  </s-drawer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDrawer } from '@icecreamqaq/shadcn/drawer'

const pages = ref(20)
</script>

<style scoped>
.goal { width: min(100%, 22rem); margin: 0 auto; }
.counter { display: flex; align-items: center; justify-content: space-around; padding: 1rem; }
.counter output { font-size: 1.5rem; font-weight: 600; }
</style>
