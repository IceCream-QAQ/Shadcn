<template>
  <s-select v-model="region" :options="groups" aria-label="部署区域">
    <template #option="{ option }"><span>{{ option.label }}</span><small>{{ option.value }}</small></template>
  </s-select>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSelect, type SelectEntry } from '@icecreamqaq/shadcn/select'

const region = ref('ap-shanghai')
const groups: SelectEntry[] = [
  { label: '亚洲', options: [{ value: 'ap-shanghai', label: '上海' }, { value: 'ap-tokyo', label: '东京' }] },
  { label: '欧洲', options: [{ value: 'eu-berlin', label: '柏林' }] },
]
</script>

<style scoped>
small { margin-left: .5rem; color: var(--sv-muted-foreground); font-family: monospace; }
</style>
