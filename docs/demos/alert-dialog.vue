<template>
  <s-button v-if="archived" variant="outline" @click="archived = false">已归档 · 撤销</s-button>
  <s-alert-dialog v-else>
    <s-alert-dialog-trigger as-child><s-button variant="outline">归档项目</s-button></s-alert-dialog-trigger>
    <s-alert-dialog-content>
      <s-alert-dialog-header>
        <s-alert-dialog-title>归档这份项目？</s-alert-dialog-title>
        <s-alert-dialog-description>项目将移出活动列表，团队仍然可以查看历史记录。</s-alert-dialog-description>
      </s-alert-dialog-header>
      <s-alert-dialog-footer>
        <s-alert-dialog-cancel>取消</s-alert-dialog-cancel>
        <s-alert-dialog-action @click="archived = true">确认归档</s-alert-dialog-action>
      </s-alert-dialog-footer>
    </s-alert-dialog-content>
  </s-alert-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SAlertDialog, SAlertDialogAction, SAlertDialogCancel, SAlertDialogContent, SAlertDialogDescription, SAlertDialogFooter, SAlertDialogHeader, SAlertDialogTitle, SAlertDialogTrigger } from '@icecreamqaq/shadcn/alert-dialog'

const archived = ref(false)
</script>
