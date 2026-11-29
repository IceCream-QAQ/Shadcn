<template>
  <div class="sv:grid sv:gap-3">
    <s-button variant="outline" @click="open = true">搜索工作区</s-button>
    <output class="sv:text-sm sv:text-muted-foreground">当前位置 · {{ current }}</output>
    <s-command-dialog v-model:open="open" title="切换位置" description="输入页面名称并按回车打开。">
      <s-command-input placeholder="搜索页面…" aria-label="搜索页面" />
      <s-command-list>
        <s-command-empty>没有匹配的页面</s-command-empty>
        <s-command-group heading="工作区">
          <s-command-item v-for="page in pages" :key="page" :value="page" @select="goTo(page)">
            {{ page }}
          </s-command-item>
        </s-command-group>
      </s-command-list>
    </s-command-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCommandDialog, SCommandEmpty, SCommandGroup, SCommandInput, SCommandItem, SCommandList } from '@icecreamqaq/shadcn/command'

const open = ref(false)
const current = ref('收件箱')
const pages = ['收件箱', '我的草稿', '团队文档']

function goTo(page: string) {
  current.value = page
  open.value = false
}
</script>
