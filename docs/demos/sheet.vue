<template>
  <s-sheet title="交付清单" description="逐项勾选已完成的发布准备工作。">
    <template #trigger>
      <s-button variant="outline">交付清单 · {{ checked.length }}/{{ tasks.length }}</s-button>
    </template>
    <div class="sv:grid sv:gap-4 sv:px-4">
      <label v-for="task in tasks" :key="task" class="sv:flex sv:items-center sv:gap-2">
        <input v-model="checked" type="checkbox" :value="task">
        {{ task }}
      </label>
    </div>
    <template #footer="{ close }"><s-button @click="close()">完成</s-button></template>
  </s-sheet>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSheet } from '@icecreamqaq/shadcn/sheet'

const tasks = ['核对版本号', '检查安装包', '更新发布记录']
const checked = ref<string[]>([])
</script>
