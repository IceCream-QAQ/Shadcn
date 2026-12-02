<template>
  <div class="sv:grid sv:gap-3">
    <s-switch v-model="enabled" label="自动保存草稿" />
    <s-switch left-label="省电模式" />
    <s-switch default-value>
      <template #left-label><span class="sv:font-medium">日历</span></template>
      <template #label="{ checked }">
        邮件提醒
        <small aria-hidden="true" class="sv:text-muted-foreground">{{ checked ? '已开启' : '已关闭' }}</small>
      </template>
    </s-switch>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SSwitch } from "@icecreamqaq/shadcn/switch"

const enabled = ref(true)
</script>
