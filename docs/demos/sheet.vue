<template>
  <s-sheet>
    <s-sheet-trigger as-child>
      <s-button variant="outline">交付清单 · {{ checked.length }}/{{ tasks.length }}</s-button>
    </s-sheet-trigger>
    <s-sheet-content side="right">
      <s-sheet-header>
        <s-sheet-title>交付清单</s-sheet-title>
        <s-sheet-description>逐项勾选已完成的发布准备工作。</s-sheet-description>
      </s-sheet-header>
      <div class="sv:grid sv:gap-4 sv:px-4">
        <label v-for="task in tasks" :key="task" class="sv:flex sv:items-center sv:gap-2">
          <input v-model="checked" type="checkbox" :value="task">
          {{ task }}
        </label>
      </div>
      <s-sheet-footer>
        <s-sheet-close as-child><s-button>完成</s-button></s-sheet-close>
      </s-sheet-footer>
    </s-sheet-content>
  </s-sheet>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSheet, SSheetClose, SSheetContent, SSheetDescription, SSheetFooter, SSheetHeader, SSheetTitle, SSheetTrigger } from '@icecreamqaq/shadcn/sheet'

const tasks = ['核对版本号', '检查安装包', '更新发布记录']
const checked = ref<string[]>([])
</script>
