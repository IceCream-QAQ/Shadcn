<template>
  <s-tags-input v-model="tags" :max="5">
    <s-tags-input-item v-for="tag in tags" :key="tag" :value="tag">
      <s-tags-input-item-text />
      <s-tags-input-item-delete :aria-label="'移除' + tag" />
    </s-tags-input-item>
    <s-tags-input-input aria-label="项目标签" placeholder="输入标签，按回车添加" />
  </s-tags-input>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { STagsInput, STagsInputInput, STagsInputItem, STagsInputItemDelete, STagsInputItemText } from "@icecreamqaq/shadcn/tags-input"

const tags = ref(["设计", "待评审"])
</script>
