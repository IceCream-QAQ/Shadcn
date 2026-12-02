<template>
  <s-scroll-area type="always" scrollbars="both" role="region" aria-label="项目文件" class="files">
    <ul>
      <li v-for="file in files" :key="file">{{ file }}</li>
    </ul>
  </s-scroll-area>
</template>

<script setup lang="ts">
import { SScrollArea } from '@icecreamqaq/shadcn/scroll-area'

const files = [
  'docs/components/组件清单.md',
  'docs/design/navigation/导航规范.pdf',
  'src/themes/tokens/主题色板.json',
  'assets/icons/图标目录.svg',
  'docs/content/文案指南.md',
  'docs/release/发布清单.md',
  'reports/activity/操作记录.csv',
  'reports/components/visual-regression/mobile/测试报告.pdf',
]
</script>

<style scoped>
.files { height: 9rem; width: min(100%, 18rem); border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
ul { width: max-content; min-width: 100%; padding: 0 1rem; }
li { padding: .55rem 0; font-size: .875rem; white-space: nowrap; }
li + li { border-top: 1px solid var(--sv-border); }
</style>
