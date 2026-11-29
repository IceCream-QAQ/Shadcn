<template>
  <div class="workspace">
    <s-menu v-model="page" :options="items" :default-expanded-keys="['settings']" aria-label="工作区导航" />
    <output>当前页面 {{ page }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SMenu, type MenuOption } from '@icecreamqaq/shadcn/menu'

const page = ref<string | number | null>('members')
const items: MenuOption[] = [
  { key: 'overview', label: '概览' },
  { key: 'settings', label: '设置', children: [
    { key: 'members', label: '成员' },
    { key: 'billing', label: '账单' },
  ] },
]
</script>

<style scoped>
.workspace { display: grid; gap: 1rem; width: min(100%, 18rem); }
output { font-size: .875rem; color: var(--sv-muted-foreground); }
</style>
