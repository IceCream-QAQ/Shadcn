<template>
  <s-scroll-area type="always" scrollbars="both" role="region" aria-label="项目文件" class="files">
    <ul>
      <li v-for="file in files" :key="file">{{ file }}</li>
    </ul>
  </s-scroll-area>
</template>

<script setup lang="ts">
import { SScrollArea } from '@icecreamqaq/shadcn/scroll-area'

const files = ['组件清单.md', '导航规范.pdf', '主题色板.json', '图标目录.svg', '文案指南.md', '发布清单.md', '操作记录.csv', '测试报告.pdf']
</script>

<style scoped>
.files { height: 9rem; width: min(100%, 18rem); border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
ul { padding: 0 1rem; }
li { padding: .55rem 0; font-size: .875rem; }
li + li { border-top: 1px solid var(--sv-border); }
</style>
