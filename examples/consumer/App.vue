<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import {
  SCard, SCardContent, SCardFooter, SCardHeader, SCardTitle,
  SDialog, SDialogClose, SDialogContent, SDialogDescription, SDialogFooter, SDialogHeader,
  SDialogTitle, SDialogTrigger, SLabel, SSwitch, SToaster, toast,
} from "@icecreamqaq/shadcn"

const enabled = ref(true)
const draft = ref(true)
const dark = ref(false)
const open = ref(false)

function setTheme(value: boolean) {
  dark.value = value
  document.documentElement.classList.toggle("sv-dark", value)
}

function save() {
  enabled.value = draft.value
  open.value = false
  toast.success("通知设置已保存")
}
</script>

<template>
  <main class="settings">
    <SCard>
      <SCardHeader>
        <SCardTitle>通知设置</SCardTitle>
      </SCardHeader>
      <SCardContent class="settings-content">
        <div class="setting-row">
          <span>邮件通知</span>
          <output>{{ enabled ? "已开启" : "已关闭" }}</output>
        </div>
        <div class="setting-row">
          <SLabel for="dark-theme">深色外观</SLabel>
          <SSwitch id="dark-theme" :model-value="dark" @update:model-value="setTheme" />
        </div>
      </SCardContent>
      <SCardFooter>
        <SDialog v-model:open="open">
          <SDialogTrigger as-child>
            <SButton @click="draft = enabled">编辑通知</SButton>
          </SDialogTrigger>
          <SDialogContent>
            <SDialogHeader>
              <SDialogTitle>编辑通知</SDialogTitle>
              <SDialogDescription>选择是否接收邮件通知。</SDialogDescription>
            </SDialogHeader>
            <div class="setting-row">
              <SLabel for="email-notifications">邮件通知</SLabel>
              <SSwitch id="email-notifications" v-model="draft" />
            </div>
            <SDialogFooter>
              <SDialogClose as-child><SButton variant="outline">取消</SButton></SDialogClose>
              <SButton @click="save">保存</SButton>
            </SDialogFooter>
          </SDialogContent>
        </SDialog>
      </SCardFooter>
    </SCard>
    <SToaster :theme="dark ? 'dark' : 'light'" />
  </main>
</template>

<style>
body { margin: 0; background: var(--sv-background); }
.settings { max-width: 28rem; margin: 12vh auto; padding: 0 1rem; }
.settings-content { display: grid; gap: 1.25rem; }
.setting-row { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
.setting-row output { color: var(--sv-muted-foreground); }
</style>
