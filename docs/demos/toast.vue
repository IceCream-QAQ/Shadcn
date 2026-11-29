<template>
  <s-button variant="outline" @click="saveDraft">保存草稿</s-button>
  <s-toast-toaster />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SToastToaster, useToast } from '@icecreamqaq/shadcn/toast'

const revision = ref(0)
const { toast } = useToast()

function saveDraft() {
  revision.value++
  toast({ title: '已保存草稿', description: '当前版本为第 ' + revision.value + ' 稿。', duration: 3500 })
}
</script>
