<template>
  <s-dialog v-model:open="open" title="重命名项目" description="新名称会显示在团队的项目列表中。" :width="480" :dismiss-on-outside="false" @closed="draft = ''">
    <template #trigger><s-button variant="outline" @click="draft = name">重命名 · {{ name }}</s-button></template>
    <form :id="inputId + '-form'" class="sv:grid sv:gap-4" @submit.prevent="save">
      <s-label :for="inputId">项目名称</s-label>
      <s-input :id="inputId" v-model="draft" required />
    </form>
    <template #footer="{ close }">
      <s-button type="button" variant="outline" @click="close()">取消</s-button>
      <s-button type="submit" :form="inputId + '-form'" :disabled="!draft.trim()">保存</s-button>
    </template>
  </s-dialog>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDialog } from '@icecreamqaq/shadcn/dialog'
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
