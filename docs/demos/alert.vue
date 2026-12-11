<template>
  <div class="sv:grid sv:gap-3">
    <s-alert :key="String(archived)" closable close-label="关闭提示" :variant="archived ? 'destructive' : 'default'" :title="archived ? '文档已归档' : '文档开放编辑'">
      <template #description>
        {{ archived ? '归档期间仅可查看，恢复后可以继续编辑。' : '团队成员可以编辑此文档并查看修改记录。' }}
      </template>
    </s-alert>
    <s-button variant="outline" size="sm" @click="archived = !archived">
      {{ archived ? '恢复编辑' : '归档文档' }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SAlert } from '@icecreamqaq/shadcn/alert'
import { SButton } from '@icecreamqaq/shadcn/button'

const archived = ref(false)
</script>
