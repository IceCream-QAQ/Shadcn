<template>
  <s-select v-model="region" :options="groups" aria-label="部署区域" placeholder="选择区域" />
</template>

<script setup lang="ts">
import { defineComponent, h, ref } from 'vue'
import { SSelect, type SelectEntry } from '@icecreamqaq/shadcn/select'

const region = ref('ap-shanghai')
const Europe = defineComponent({ render: () => h('strong', '欧洲') })
const groups = [
  { label: '亚洲', options: [
    { value: 'ap-shanghai', label: async () => '上海' },
    { value: 'ap-tokyo', label: [h('span', '东京'), h('small', '（TYO）')] },
  ] },
  { label: Europe, options: [{ value: 'eu-berlin', label: () => '柏林' }] },
] satisfies SelectEntry[]
</script>
