<template>
  <div>
    <s-attachment title="评审摘要.txt" description="文本文档 · 点击预览" previewable
      :preview-props="{ 'aria-label': '预览评审摘要', 'aria-expanded': expanded, 'aria-controls': previewId }"
      @preview="expanded = !expanded">
      <template #media><file-text aria-hidden="true" /></template>
      <template #actions><a :href="downloadUrl" download="评审摘要.txt">下载</a></template>
    </s-attachment>
    <p v-show="expanded" :id="previewId">{{ summary }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import { FileText } from '@lucide/vue'
import { SAttachment } from '@icecreamqaq/shadcn/attachment'

const expanded = ref(false)
const previewId = useId()
const summary = '下周完成可用性测试，再确认发布日程。'
const downloadUrl = 'data:text/plain;charset=utf-8,' + encodeURIComponent(summary)
</script>

<style scoped>
a { text-decoration: underline; text-underline-offset: .15em; }
</style>
