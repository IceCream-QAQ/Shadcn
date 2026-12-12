<script setup lang="ts">
import { ref } from "vue"
import {
  SButton, SCodeBlockCopyButton, SConfigProvider, SDialog, SSheet, SSidebar, SSidebarProvider, SSidebarTrigger, enUS,
} from "@icecreamqaq/shadcn"
import { SButton as SubpathButton } from "@icecreamqaq/shadcn/button"

const clicks = ref(0), submits = ref(0)
const english = ref(false), copied = ref(false)
const scrollable = ref(true), long = ref(false)
function clicked(event: MouseEvent) {
  event.preventDefault()
  clicks.value++
}
</script>

<template>
  <section aria-label="Button and overlay fixture">
    <form @submit.prevent="submits++">
      <SButton type="submit" title="Save" aria-label="Save changes" @click="clicked">Save</SButton>
      <SubpathButton type="button" aria-label="Subpath" @click="clicked" />
      <output id="native-clicks">{{ clicks }}|{{ submits }}</output>
    </form>
    <SConfigProvider :locale="english ? enUS : 'zh-CN'">
      <button @click="english = !english">Change copy language</button>
      <SCodeBlockCopyButton value="sample" aria-label="Copy sample" title="Example" :copied="copied"
        @update:copied="value => { if (value) copied = true }" />
      <SCodeBlockCopyButton value="sample" :copied="copied" />
    </SConfigProvider>
    <label><input type="checkbox" v-model="scrollable" />Scroll overlay</label>
    <label><input type="checkbox" v-model="long" />Long content</label>
    <SDialog title="Width test" description="Short text" :scrollable="scrollable" :width="long ? undefined : 480">
      <template #trigger><button>Open panel</button></template>
      <template #default="{ close }">
        <template v-if="long">
          <div>{{ 'A'.repeat(150) }}</div>
          <canvas width="420" height="420" />
          <svg width="420" height="420" viewBox="0 0 21 21" aria-label="Square graphic"><rect width="7" height="7" /></svg>
          <pre>{{ 'B'.repeat(150) }}</pre>
          <p v-for="i in 40" :key="i">Line {{ i }}</p>
        </template>
        <button @click="close">Finish panel</button>
      </template>
    </SDialog>
    <SSheet title="Outer sheet" description="Container">
      <template #trigger><button>Open sheet</button></template>
      <SDialog title="Width test" description="Nested" :scrollable="scrollable" width="480px" :max-width="460">
        <template #trigger><button>Open nested panel</button></template>
      </SDialog>
    </SSheet>
    <SSidebarProvider :default-open="false">
      <SSidebarTrigger title="Navigation" aria-label="Toggle navigation" />
      <SSidebar :class="['nav-fixture', { 'sv:p-4': true }]">
        <template #content>Navigation</template>
      </SSidebar>
    </SSidebarProvider>
  </section>
</template>
