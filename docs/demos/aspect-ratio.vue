<template>
  <div class="canvas">
    <s-aspect-ratio :ratio="wide ? 16 / 9 : 4 / 3">
      <div class="frame">{{ wide ? '16 ∶ 9' : '4 ∶ 3' }}</div>
    </s-aspect-ratio>
    <s-button size="sm" variant="outline" @click="wide = !wide">切换画幅</s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SAspectRatio } from '@icecreamqaq/shadcn/aspect-ratio'
import { SButton } from '@icecreamqaq/shadcn/button'

const wide = ref(true)
</script>

<style scoped>
.canvas { width: min(100%, 18rem); }
.frame { display: grid; place-items: center; height: 100%; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); background: var(--sv-muted); font: 600 1.5rem monospace; }
.canvas button { margin-top: 0.75rem; }
</style>
