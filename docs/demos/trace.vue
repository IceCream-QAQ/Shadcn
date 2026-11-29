<template>
  <s-trace class="run">
    <s-trace-collapsible>
      <s-trace-collapsible-trigger>
        <s-trace-line>
          <s-trace-icon><check-icon /></s-trace-icon>
          <s-trace-title>文档检查完成</s-trace-title>
          <s-trace-description>2 项</s-trace-description>
        </s-trace-line>
      </s-trace-collapsible-trigger>
      <s-trace-collapsible-content>已检查内部链接和页面标题。</s-trace-collapsible-content>
    </s-trace-collapsible>
    <s-trace-line status="pending"><s-trace-title>等待发布</s-trace-title></s-trace-line>
  </s-trace>
</template>

<script setup lang="ts">
import { Check as CheckIcon } from '@lucide/vue'
import {
  STrace, STraceCollapsible, STraceCollapsibleContent, STraceCollapsibleTrigger,
  STraceDescription, STraceIcon, STraceLine, STraceTitle,
} from '@icecreamqaq/shadcn/trace'
</script>

<style scoped>
.run { max-width: 23rem; }
</style>
