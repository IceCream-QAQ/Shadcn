<template>
  <div class="summary sv:grid sv:gap-2">
    <s-label :for="id">更新摘要</s-label>
    <s-textarea :id="id" v-model="summary" :maxlength="120" :rows="3" placeholder="记录这次改动…" />
    <output>{{ summary.length }} / 120</output>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { STextarea } from "@icecreamqaq/shadcn/textarea"

const id = useId()
const summary = ref("")
</script>

<style scoped>
.summary { width: min(100%, 24rem); }
</style>
