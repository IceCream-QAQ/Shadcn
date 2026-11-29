<template>
  <s-select v-model="visibility">
    <s-select-trigger aria-label="项目可见范围">
      <s-select-value placeholder="选择可见范围" />
    </s-select-trigger>
    <s-select-content>
      <s-select-item value="private">仅自己可见</s-select-item>
      <s-select-item value="team">团队可见</s-select-item>
      <s-select-item value="public">公开</s-select-item>
    </s-select-content>
  </s-select>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SSelect, SSelectContent, SSelectItem, SSelectTrigger, SSelectValue } from "@icecreamqaq/shadcn/select"

const visibility = ref("team")
</script>
