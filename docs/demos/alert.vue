<template>
  <div class="sv:grid sv:gap-3">
    <s-alert :variant="archived ? 'destructive' : 'default'">
      <s-alert-title>{{ archived ? '文档已归档' : '文档开放编辑' }}</s-alert-title>
      <s-alert-description>
        {{ archived ? '归档期间仅可查看，恢复后可以继续编辑。' : '团队成员可以编辑此文档并查看修改记录。' }}
      </s-alert-description>
    </s-alert>
    <s-button variant="outline" size="sm" @click="archived = !archived">
      {{ archived ? '恢复编辑' : '归档文档' }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SAlert, SAlertDescription, SAlertTitle } from '@icecreamqaq/shadcn/alert'
import { SButton } from '@icecreamqaq/shadcn/button'

const archived = ref(false)
</script>
