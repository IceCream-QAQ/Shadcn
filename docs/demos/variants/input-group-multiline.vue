<template>
  <s-input-group v-model="notes" multiline aria-label="评审备注" :input-props="{ rows: 3, maxlength: 120 }">
    <template #bottom><output>{{ notes.length }} / 120</output></template>
  </s-input-group>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SInputGroup } from '@icecreamqaq/shadcn/input-group'

const notes = ref('核对附件与参考链接。')
</script>
