<template>
  <s-tags-input v-model="tags" :max="5" :input-props="{ 'aria-label': '项目标签', placeholder: '输入标签，按回车添加' }">
    <template #tag="{ value }">#{{ value }}</template>
  </s-tags-input>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { STagsInput } from "@icecreamqaq/shadcn/tags-input"

const tags = ref(["设计", "待评审"])
</script>
