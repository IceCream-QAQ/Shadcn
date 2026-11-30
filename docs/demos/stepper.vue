<template>
  <div class="steps">
    <s-stepper v-model="active" :linear="false" aria-label="交付流程">
      <s-stepper-item :step="1" title="选取文件" description="添加交付资料" />
      <s-stepper-item :step="2" description="确认名称和版本">
        <template #label><strong>核对清单</strong></template>
      </s-stepper-item>
      <s-stepper-item :step="3" description="提交最终版本">完成交付</s-stepper-item>
    </s-stepper>
    <output aria-live="polite">当前步骤 · {{ phases[(active ?? 1) - 1] }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SStepper, SStepperItem } from '@icecreamqaq/shadcn/stepper'

const active = ref<number | undefined>(1)
const phases = ['选取文件', '核对清单', '完成交付']
</script>

<style scoped>
.steps { display: grid; justify-items: center; gap: 1rem; }
output { font-size: .875rem; color: var(--sv-muted-foreground); }
</style>
