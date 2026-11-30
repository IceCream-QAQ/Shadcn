<template>
  <s-combobox v-model="selected" multiple :options="options" aria-label="选择维护团队" placeholder="选择维护团队" search-placeholder="按团队名称或代号搜索">
    <template #empty>没有匹配的团队</template>
  </s-combobox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SCombobox } from '@icecreamqaq/shadcn/combobox'

const options = [
  { label: '产品研发', options: [{ value: 'web', label: '前端', textValue: '前端 web' }, { value: 'api', label: '服务端', textValue: '服务端 api' }] },
  { value: 'ops', label: '运维', textValue: '运维 ops' },
]
const selected = ref(['web'] as string[])
</script>
