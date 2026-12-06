<template>
  <docs-layout>
    <template #nav-bar-title-before><span class="doc-logo" aria-hidden="true"><layers-3 :size="19" :stroke-width="1.8" /></span></template>
    <template #nav-bar-title-after><span class="doc-version">v{{ version }}</span></template>
    <template #sidebar-nav-before>
      <div class="doc-sidebar-intro">
        <a class="doc-sidebar-home" :href="withBase('/components/')" :aria-current="page.relativePath === 'components/index.md' ? 'page' : undefined"><layout-grid :size="16" aria-hidden="true" />组件目录</a>
        <div class="doc-api-control" role="group" aria-label="示例 API 风格">
          <label :for="switchId" :class="{ 'is-current': !composition }" @click.prevent="composition = false">选项式</label>
          <button :id="switchId" type="button" role="switch" class="doc-api-switch"
            aria-label="使用组合式 API" :aria-checked="composition" @click="composition = !composition">
            <span class="doc-api-thumb" aria-hidden="true" />
          </button>
          <label :for="switchId" :class="{ 'is-current': composition }" @click.prevent="composition = true">组合式</label>
          <a class="doc-api-help" :href="withBase('/guide/getting-started.html#使用第一个组件')"
            aria-label="了解两种 API 风格" title="了解两种 API 风格">
            <circle-question-mark :size="15" aria-hidden="true" />
          </a>
        </div>
      </div>
    </template>
    <template #layout-bottom>
      <client-only><theme-workbench @appearance="changeAppearance" /></client-only>
    </template>
  </docs-layout>
</template>

<script setup lang="ts">
import { CircleQuestionMark, Layers3, LayoutGrid } from "@lucide/vue"
import DefaultTheme from "vitepress/theme"
import { useData, withBase } from "vitepress"
import { computed, defineAsyncComponent, onMounted, provide, useId, watch } from "vue"
import { version } from "../../../package.json"
import { provideApiStyle } from "./api-style"
import { useAppearanceReveal } from "./appearance-reveal"

const DocsLayout = DefaultTheme.Layout
const ThemeWorkbench = defineAsyncComponent(() => import("./ThemeWorkbench.vue"))
const apiStyle = provideApiStyle()
const switchId = useId()
const composition = computed({
  get: () => apiStyle.value === "composition",
  set: (checked: boolean) => { apiStyle.value = checked ? "composition" : "options" },
})
const { isDark, page } = useData()
const changeAppearance = useAppearanceReveal(isDark)
provide("toggle-appearance", changeAppearance)
onMounted(() => {
  watch(isDark, dark => document.documentElement.classList.toggle("sv-dark", dark), { immediate: true })
})
</script>
