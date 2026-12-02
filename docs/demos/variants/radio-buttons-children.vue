<template>
  <s-radio-group default-value="list" aria-label="任务视图">
    <s-radio-button value="list"><list-icon aria-hidden="true" />列表</s-radio-button>
    <s-radio-button value="board" label="看板" />
    <s-radio-button value="timeline" label="时间线" disabled />
  </s-radio-group>
</template>

<script setup lang="ts">
import { List as ListIcon } from "@lucide/vue"
import { SRadioButton, SRadioGroup } from "@icecreamqaq/shadcn/radio-group"
</script>
