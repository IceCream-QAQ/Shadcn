<template>
  <s-select v-model="visibility" aria-label="项目可见范围" placeholder="选择可见范围" clearable clear-label="清空可见范围">
    <s-option label="仅自己可见" value="private" />
    <s-option-group>
      <template #label><strong>共享范围</strong></template>
      <s-option value="team">团队可见</s-option>
      <s-option value="public">
        <template #label><em>公开</em></template>
      </s-option>
    </s-option-group>
  </s-select>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SOption, SOptionGroup, SSelect } from "@icecreamqaq/shadcn/select"

const visibility = ref<string | null>(null)
</script>
