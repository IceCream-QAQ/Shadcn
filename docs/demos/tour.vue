<template>
  <div class="tour-demo">
    <span ref="product">产品列表</span>
    <span ref="account">账户设置</span>
    <s-tour v-model:step="step">
      <template #trigger><s-button type="button" @click="step = 0">查看引导</s-button></template>
      <s-tour-step :target="product" title="选择产品">从这里切换正在管理的产品。</s-tour-step>
      <s-tour-step :target="account" title="账户操作">从这里查看和更新个人资料。</s-tour-step>
    </s-tour>
  </div>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STour, STourStep } from '@icecreamqaq/shadcn/tour'

const step = ref(0)
const product = useTemplateRef('product')
const account = useTemplateRef('account')
</script>

<style scoped>
.tour-demo { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; }
</style>
