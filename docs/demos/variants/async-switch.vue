<template>
  <s-dialog-provider :service="dialogs">
    <s-switch v-model="enabled" :before-change="check" label="自动续费" />
  </s-dialog-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { createDialogService, SDialogProvider } from '@icecreamqaq/shadcn/alert-dialog'
import { SSwitch } from '@icecreamqaq/shadcn/switch'

const enabled = ref(false)
const dialogs = createDialogService()
const check = (next: boolean) => dialogs.confirm(next ? '启用自动续费？' : '关闭自动续费？')
</script>
