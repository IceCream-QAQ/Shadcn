<template>
  <s-button v-if="archived" variant="outline" @click="archived = false">已归档 · 撤销</s-button>
  <s-alert-dialog v-else title="归档这份项目？" description="项目将移出活动列表，团队仍然可以查看历史记录。"
    cancel-label="取消" confirm-label="确认归档" @confirm="archived = true">
    <template #trigger><s-button variant="outline">归档项目</s-button></template>
  </s-alert-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SAlertDialog } from '@icecreamqaq/shadcn/alert-dialog'

const archived = ref(false)
</script>
