<template>
  <s-trace class="run">
    <s-trace-collapsible>
      <s-trace-collapsible-trigger>
        <s-trace-line title="文档检查完成" description="2 项">
          <template #icon><check-icon /></template>
        </s-trace-line>
      </s-trace-collapsible-trigger>
      <s-trace-collapsible-content>已检查内部链接和页面标题。</s-trace-collapsible-content>
    </s-trace-collapsible>
    <s-trace-line status="pending" title="等待发布" />
  </s-trace>
</template>

<script setup lang="ts">
import { Check as CheckIcon } from '@lucide/vue'
import { STrace, STraceCollapsible, STraceCollapsibleContent, STraceCollapsibleTrigger, STraceLine } from '@icecreamqaq/shadcn/trace'
</script>

<style scoped>
.run { max-width: 23rem; }
</style>
