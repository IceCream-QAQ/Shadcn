<template>
  <div class="zoom-demo">
    <p class="zoom-sample" :style="{ fontSize: zoom + '%' }">预览文字</p>
    <div class="zoom-controls">
      <s-button-group aria-label="调整缩放">
        <s-button type="button" variant="outline" :disabled="zoom <= 50" @click="zoom -= 10">缩小</s-button>
        <s-button type="button" variant="outline" @click="zoom = 100">重置</s-button>
        <s-button type="button" variant="outline" :disabled="zoom >= 200" @click="zoom += 10">放大</s-button>
      </s-button-group>
      <output aria-label="缩放比例">{{ zoom }}%</output>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup } from "@icecreamqaq/shadcn/button-group"

const zoom = ref(100)
</script>

<style scoped>
.zoom-demo { display: grid; justify-items: center; gap: .75rem; }
.zoom-sample { display: grid; min-height: 2.75rem; margin: 0; place-items: center; line-height: 1.3; }
.zoom-controls { display: flex; align-items: center; gap: .75rem; }
output { min-width: 4.5ch; color: var(--sv-muted-foreground); font-size: .875rem; font-variant-numeric: tabular-nums; }
</style>
