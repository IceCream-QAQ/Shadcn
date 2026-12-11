<template>
  <s-upload v-model="files" :request="readFile" accept="image/*" multiple :limit="9">
    <template #trigger>选择工单图片</template>
  </s-upload>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SUpload, type UploadFile } from '@icecreamqaq/shadcn/upload'

const files = ref<UploadFile[]>([])
// 此示例用本地读取演示请求。接入接口时可将 signal 传给 fetch。
async function readFile(file: File, { signal }: { signal: AbortSignal }): Promise<UploadFile> {
  await file.arrayBuffer()
  signal.throwIfAborted()
  return { id: crypto.randomUUID(), name: file.name }
}
</script>
