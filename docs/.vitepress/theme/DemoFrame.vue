<template>
  <div class="doc-example">
    <div class="demo-toolbar">
      <span class="demo-title"><panels-top-left :size="15" aria-hidden="true" />{{ title }}</span>
      <div class="demo-controls" role="group" aria-label="示例工具">
        <button class="doc-icon-button demo-narrow" type="button" :aria-pressed="narrow" aria-label="窄屏预览" title="窄屏预览" @click="narrow = !narrow"><smartphone :size="15" /></button>
        <button class="doc-icon-button" type="button" aria-label="重置示例" title="重置示例" @click="reset"><rotate-ccw :size="15" /></button>
        <button class="demo-code-toggle" type="button" :aria-expanded="showCode" :aria-controls="sourceId" @click="showCode = !showCode">
          <code-xml :size="15" aria-hidden="true" />源码
        </button>
      </div>
    </div>
    <div class="doc-demo-stage vp-raw" :data-api-style="apiStyle" :class="{ 'is-narrow': narrow }">
      <div class="demo-surface">
        <client-only><component :is="apiStyle === 'composition' ? compositionDemo : optionsDemo" :key="revision" /></client-only>
      </div>
    </div>
    <div v-show="showCode" :id="sourceId" ref="source" class="doc-demo-source" role="region" :aria-label="title + '源码'">
      <div class="demo-source-bar">
        <span><file-code-2 :size="14" aria-hidden="true" /><code>{{ filename }}</code></span>
        <span>{{ apiStyle === 'composition' ? '组合式 API' : '选项式 API' }}
          <button class="doc-icon-button" type="button" :aria-label="copied ? '已复制源码' : '复制源码'" title="复制源码" @click="copySource"><component :is="copied ? Check : Copy" :size="14" /></button>
        </span>
      </div>
      <api-style-code><template #composition><slot name="composition" /></template><template #options><slot name="options" /></template></api-style-code>
    </div>
    <span class="doc-visually-hidden" role="status">{{ copied ? '已复制源码' : resetMessage }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, useId, type Component } from 'vue'
import { useClipboard } from '@vueuse/core'
import { Check, CodeXml, Copy, FileCode2, PanelsTopLeft, RotateCcw, Smartphone } from '@lucide/vue'
import ApiStyleCode from './ApiStyleCode.vue'
import { useApiStyle } from './api-style'

withDefaults(defineProps<{ compositionDemo: Component; optionsDemo: Component; title?: string; filename?: string }>(), {
  title: '交互预览', filename: 'Example.vue',
})
const apiStyle = useApiStyle()
const showCode = ref(false)
const narrow = ref(false)
const revision = ref(0)
const resetMessage = ref('')
const source = ref<HTMLElement>()
const sourceId = useId()
const { copy, copied } = useClipboard({ legacy: true })
function reset() {
  revision.value++
  resetMessage.value = '示例已重置'
}
function copySource() {
  const code = source.value?.querySelector(`[data-api-style="${apiStyle.value}"] pre code`)?.textContent
  if (code) void copy(code)
}
</script>
