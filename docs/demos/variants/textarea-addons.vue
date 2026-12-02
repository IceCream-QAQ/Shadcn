<template>
  <s-textarea v-model="notes" top="评审备注" aria-label="评审备注" :rows="3" :maxlength="120" class="notes">
    <template #bottom="{ value }"><output>{{ String(value).length }} / 120</output></template>
  </s-textarea>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { STextarea } from '@icecreamqaq/shadcn/textarea'

const notes = ref('核对附件与参考链接。')
</script>

<style scoped>
.notes { width: min(100%, 24rem); }
</style>
