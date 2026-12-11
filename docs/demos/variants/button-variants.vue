<template>
  <div class="button-variants">
    <label>尺寸
      <select v-model="size"><option value="sm">小</option><option value="default">标准</option><option value="lg">大</option></select>
    </label>
    <label><input v-model="loading" type="checkbox" />加载中</label>
    <div class="buttons">
      <s-button v-for="variant in variants" :key="variant" :variant="variant" :size="size" :loading="loading" type="button">{{ variant }}</s-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'

const size = ref<'sm' | 'default' | 'lg'>('default')
const loading = ref(false)
const variants = ['default', 'secondary', 'outline', 'destructive', 'ghost', 'link'] as const
</script>

<style scoped>
.button-variants { display: grid; justify-items: center; gap: 1rem; }
.button-variants label, .buttons { display: flex; align-items: center; gap: .5rem; }
.button-variants label { font-size: .875rem; }
.button-variants select { border: 1px solid var(--sv-border); border-radius: .3rem; padding: .2rem .4rem; background: var(--sv-background); color: var(--sv-foreground); }
.buttons { justify-content: center; flex-wrap: wrap; }
</style>
