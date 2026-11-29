<template>
  <s-dropdown-menu>
    <s-dropdown-menu-trigger as-child>
      <s-button variant="outline">排序 · {{ sort }}</s-button>
    </s-dropdown-menu-trigger>
    <s-dropdown-menu-content align="start">
      <s-dropdown-menu-label>排序方式</s-dropdown-menu-label>
      <s-dropdown-menu-radio-group v-model="sort">
        <s-dropdown-menu-radio-item value="最近更新">最近更新</s-dropdown-menu-radio-item>
        <s-dropdown-menu-radio-item value="名称顺序">名称顺序</s-dropdown-menu-radio-item>
        <s-dropdown-menu-radio-item value="创建时间">创建时间</s-dropdown-menu-radio-item>
      </s-dropdown-menu-radio-group>
    </s-dropdown-menu-content>
  </s-dropdown-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDropdownMenu, SDropdownMenuContent, SDropdownMenuLabel, SDropdownMenuRadioGroup, SDropdownMenuRadioItem, SDropdownMenuTrigger } from '@icecreamqaq/shadcn/dropdown-menu'

const sort = ref('最近更新')
</script>
