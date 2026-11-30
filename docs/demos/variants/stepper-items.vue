<template>
  <s-stepper v-model="active" :items="steps" :linear="false" aria-label="版本发布">
    <template #icon="{ step, state }">{{ state === 'completed' ? '✓' : step }}</template>
  </s-stepper>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SStepper } from '@icecreamqaq/shadcn/stepper'

const steps = [
  { step: 1, label: '草稿', completed: true },
  { step: 2, label: '评审' },
  { step: 3, label: '归档', disabled: true, description: '评审结束后开放' },
]
const active = ref(2 as number | undefined)
</script>
