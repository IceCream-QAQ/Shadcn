<template>
  <div class="thread">
    <s-message-scroller-provider auto-scroll>
      <s-message-scroller class="scroller">
        <s-message-scroller-viewport>
          <s-message-scroller-content class="messages" aria-label="项目动态">
            <s-message-scroller-item v-for="(text, index) in messages" :key="index" :message-id="String(index)">
              {{ text }}
            </s-message-scroller-item>
          </s-message-scroller-content>
        </s-message-scroller-viewport>
        <s-message-scroller-button aria-label="滚动到最新动态" />
      </s-message-scroller>
    </s-message-scroller-provider>
    <s-button variant="outline" size="sm" @click="messages.push('项目更新 ' + (messages.length + 1))">添加动态</s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SMessageScroller, SMessageScrollerButton, SMessageScrollerContent, SMessageScrollerItem,
  SMessageScrollerProvider, SMessageScrollerViewport,
} from '@icecreamqaq/shadcn/message-scroller'

const messages = ref(['提交设计稿', '完成评审', '开始验收'])
</script>

<style scoped>
.thread { display: grid; gap: 0.75rem; width: min(100%, 22rem); }
.thread > button { justify-self: start; }
.scroller { height: 9rem; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
.messages { padding: 0.75rem; gap: 0.75rem; }
</style>
