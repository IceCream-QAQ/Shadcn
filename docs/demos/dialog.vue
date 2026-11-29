<template>
  <s-dialog v-model:open="open">
    <s-dialog-trigger as-child>
      <s-button variant="outline" @click="draft = name">重命名 · {{ name }}</s-button>
    </s-dialog-trigger>
    <s-dialog-content>
      <s-dialog-header>
        <s-dialog-title>重命名项目</s-dialog-title>
        <s-dialog-description>新名称会显示在团队的项目列表中。</s-dialog-description>
      </s-dialog-header>
      <form class="sv:grid sv:gap-4" @submit.prevent="save">
        <s-label :for="inputId">项目名称</s-label>
        <s-input :id="inputId" v-model="draft" required />
        <s-dialog-footer>
          <s-dialog-close as-child><s-button type="button" variant="outline">取消</s-button></s-dialog-close>
          <s-button type="submit" :disabled="!draft.trim()">保存</s-button>
        </s-dialog-footer>
      </form>
    </s-dialog-content>
  </s-dialog>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDialog, SDialogClose, SDialogContent, SDialogDescription, SDialogFooter, SDialogHeader, SDialogTitle, SDialogTrigger } from '@icecreamqaq/shadcn/dialog'
import { SInput } from '@icecreamqaq/shadcn/input'
import { SLabel } from '@icecreamqaq/shadcn/label'

const open = ref(false)
const name = ref('设计系统')
const draft = ref(name.value)
const inputId = useId()

function save() {
  if (!draft.value.trim()) return
  name.value = draft.value.trim()
  open.value = false
}
</script>
