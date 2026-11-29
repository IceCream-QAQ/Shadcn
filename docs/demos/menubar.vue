<template>
  <div class="sv:grid sv:gap-3">
    <s-menubar aria-label="文档工具">
      <s-menubar-menu>
        <s-menubar-trigger>文件</s-menubar-trigger>
        <s-menubar-content>
          <s-menubar-item @select="documentName = '空白文档'">新建文档</s-menubar-item>
          <s-menubar-item @select="documentName = '项目简报'">打开项目简报</s-menubar-item>
        </s-menubar-content>
      </s-menubar-menu>
      <s-menubar-menu>
        <s-menubar-trigger>视图</s-menubar-trigger>
        <s-menubar-content>
          <s-menubar-radio-group v-model="view">
            <s-menubar-radio-item value="阅读">阅读</s-menubar-radio-item>
            <s-menubar-radio-item value="编辑">编辑</s-menubar-radio-item>
          </s-menubar-radio-group>
        </s-menubar-content>
      </s-menubar-menu>
    </s-menubar>
    <output class="sv:text-sm sv:text-muted-foreground">{{ documentName }} · {{ view }}模式</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SMenubar, SMenubarContent, SMenubarItem, SMenubarMenu, SMenubarRadioGroup, SMenubarRadioItem, SMenubarTrigger } from '@icecreamqaq/shadcn/menubar'

const documentName = ref('项目简报')
const view = ref('阅读')
</script>
