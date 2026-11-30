<template>
  <div class="sv:grid sv:gap-3">
    <s-menubar aria-label="文档工具">
      <s-sub-menu value="file" label="文件">
        <s-menu-item value="new" label="新建文档" @select="documentName = '空白文档'" />
        <s-menu-item value="brief" label="打开项目简报" @select="documentName = '项目简报'" />
      </s-sub-menu>
      <s-sub-menu value="view" label="视图">
        <s-menu-group value="mode" type="radio-group" v-model="view">
          <s-menu-item value="阅读" label="阅读" />
          <s-menu-item value="编辑" label="编辑" />
        </s-menu-group>
      </s-sub-menu>
    </s-menubar>
    <output class="sv:text-sm sv:text-muted-foreground">{{ documentName }} · {{ view }}模式</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SMenubar, SSubMenu, SMenuItem, SMenuGroup } from '@icecreamqaq/shadcn/menubar'

const documentName = ref('项目简报')
const view = ref('阅读')
</script>
