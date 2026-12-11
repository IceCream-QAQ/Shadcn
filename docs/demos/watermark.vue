<template>
  <s-watermark text="维护模式" :visible="visible" class="example-watermark">
    <div class="watermark-actions">
      <s-button type="button" variant="outline" @click="visible = !visible">{{ visible ? '隐藏水印' : '显示水印' }}</s-button>
    </div>
  </s-watermark>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SWatermark } from '@icecreamqaq/shadcn/watermark'

const visible = ref(true)
</script>

<style scoped>
.example-watermark { width: 100%; border: 1px solid var(--sv-border); }
.watermark-actions { padding: 4rem 1rem; text-align: center; }
</style>
