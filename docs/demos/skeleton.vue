<template>
  <div class="profile">
    <div :aria-busy="loading" aria-label="成员资料">
      <template v-if="loading">
        <s-skeleton class="title-bar" />
        <s-skeleton class="text-bar" />
      </template>
      <template v-else>
        <strong>林舟</strong>
        <p>产品设计 · 杭州</p>
      </template>
    </div>
    <s-button variant="outline" size="sm" @click="loading = !loading">
      {{ loading ? '显示成员资料' : '显示加载占位' }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSkeleton } from '@icecreamqaq/shadcn/skeleton'

const loading = ref(true)
</script>

<style scoped>
.profile { display: grid; gap: 1rem; width: min(100%, 17rem); }
.profile button { justify-self: start; }
.title-bar { width: 55%; height: 1.25rem; }
.text-bar { width: 85%; height: 1rem; margin-top: 0.5rem; }
.title-bar, .text-bar { background-color: var(--sv-border); }
.profile p { margin: 0.5rem 0 0; }
</style>
