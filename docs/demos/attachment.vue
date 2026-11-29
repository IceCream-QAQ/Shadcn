<template>
  <div>
    <s-attachment>
      <s-attachment-media><file-text aria-hidden="true" /></s-attachment-media>
      <s-attachment-content>
        <s-attachment-title>评审摘要.txt</s-attachment-title>
        <s-attachment-description>文本文档 · 点击预览</s-attachment-description>
      </s-attachment-content>
      <s-attachment-trigger aria-label="预览评审摘要" :aria-expanded="expanded" :aria-controls="previewId"
        @click="expanded = !expanded" />
    </s-attachment>
    <p v-show="expanded" :id="previewId">下周完成可用性测试，再确认发布日程。</p>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import { FileText } from '@lucide/vue'
import {
  SAttachment, SAttachmentContent, SAttachmentDescription, SAttachmentMedia, SAttachmentTitle, SAttachmentTrigger,
} from '@icecreamqaq/shadcn/attachment'

const expanded = ref(false)
const previewId = useId()
</script>
