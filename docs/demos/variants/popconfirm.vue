<template>
  <s-popconfirm title="移除这条缓存规则？" @confirm="removed = true">
    <template #trigger><s-button type="button" variant="outline" :disabled="removed">{{ removed ? '已移除' : '移除规则' }}</s-button></template>
  </s-popconfirm>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SPopconfirm } from '@icecreamqaq/shadcn/popover'
const removed = ref(false)
</script>
