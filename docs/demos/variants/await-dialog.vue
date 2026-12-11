<template>
  <s-dialog-provider :service="dialogs">
    <s-button type="button" variant="outline" @click="archive">归档报告</s-button>
  </s-dialog-provider>
</template>

<script setup lang="ts">
import { createDialogService, SDialogProvider } from '@icecreamqaq/shadcn/alert-dialog'
import { SButton } from '@icecreamqaq/shadcn/button'

const dialogs = createDialogService()
async function archive() {
  if (await dialogs.confirm({ title: '归档报告？', confirmLabel: '归档' })) {
    await dialogs.alert('报告已归档')
  }
}
</script>
