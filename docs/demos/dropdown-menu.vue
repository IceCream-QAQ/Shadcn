<template>
  <s-dropdown-menu :content-props="{ align: 'start' }">
    <template #trigger><s-button variant="outline">排序 · {{ sort }}</s-button></template>
    <s-menu-group v-model="sort" type="radio-group" value="sort" label="排序方式">
      <s-menu-item v-for="order in ['最近更新', '名称顺序', '创建时间']" :key="order" :value="order" :label="order" />
    </s-menu-group>
  </s-dropdown-menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDropdownMenu, SMenuGroup, SMenuItem } from '@icecreamqaq/shadcn/dropdown-menu'

const sort = ref('最近更新')
</script>
