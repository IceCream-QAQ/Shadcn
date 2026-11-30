<template>
  <s-hover-card :open-delay="160" :close-delay="100" enable-touch :content-props="{ class: 'sv:grid sv:gap-2' }">
    <template #trigger><s-button variant="link" aria-label="查看林澈的成员资料">@林澈</s-button></template>
    <strong>林澈</strong>
    <span class="sv:text-sm">组件库维护者</span>
    <p class="sv:text-sm sv:text-muted-foreground">负责导航、键盘交互与可访问性测试。</p>
  </s-hover-card>
</template>

<script setup lang="ts">
import { SButton } from '@icecreamqaq/shadcn/button'
import { SHoverCard } from '@icecreamqaq/shadcn/hover-card'
</script>
