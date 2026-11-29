<template>
  <div class="steps">
    <s-stepper v-model="active" :linear="false" aria-label="交付流程">
      <s-stepper-item v-for="(item, index) in steps" :key="item.title" :step="index + 1">
        <s-stepper-trigger>
          <s-stepper-indicator>{{ index + 1 }}</s-stepper-indicator>
          <s-stepper-title as="span">{{ item.title }}</s-stepper-title>
        </s-stepper-trigger>
      </s-stepper-item>
    </s-stepper>
    <output>{{ steps[(active ?? 1) - 1].hint }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SStepper, SStepperIndicator, SStepperItem, SStepperTitle, SStepperTrigger } from '@icecreamqaq/shadcn/stepper'

const active = ref<number | undefined>(1)
const steps = [
  { title: '选取文件', hint: '选择这次交付的文件。' },
  { title: '核对清单', hint: '检查文件名称和版本。' },
  { title: '完成交付', hint: '确认清单后即可发送。' },
]
</script>

<style scoped>
.steps { display: grid; justify-items: center; gap: 1rem; }
output { font-size: .875rem; color: var(--sv-muted-foreground); }
</style>
