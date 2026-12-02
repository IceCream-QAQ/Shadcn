<template>
  <div class="api-reference">
    <div class="api-tools">
      <label v-if="parts.length > 1" class="api-part">
        <boxes :size="15" aria-hidden="true" />
        <select v-model="part" aria-label="选择 API 组件"><option value="">全部组件</option>
          <option v-for="name in parts" :key="name" :value="name">{{ displayName(name) }}</option>
        </select>
        <chevron-down :size="13" aria-hidden="true" />
      </label>
      <label class="api-search"><search-icon :size="15" aria-hidden="true" />
        <input v-model="query" type="search" aria-label="筛选 API" placeholder="查找名称或类型" @keydown.esc="query = ''" />
      </label>
    </div>
    <div class="api-kinds" role="group" aria-label="API 类型">
      <button v-for="entry in kinds" :key="entry[0]" type="button" :aria-pressed="kind === entry[0]" @click="kind = entry[0]">{{ entry[1] }}</button>
    </div>
    <div ref="content" class="api-sections"><slot /></div>
    <p v-if="found === 0" class="api-empty">没有匹配的 API。<button type="button" @click="clear">清除筛选</button></p>
    <span class="doc-visually-hidden" role="status">{{ found === undefined ? '' : '匹配 ' + found + ' 个成员' }}</span>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Boxes, ChevronDown, Search as SearchIcon } from '@lucide/vue'

defineProps<{ parts: string[] }>()
const displayName = (name: string) => name.replace(/^S(?=[A-Z])/, '')
const kinds = [['', '全部'], ['props', '属性'], ['events', '事件'], ['slots', '插槽']] as const
const part = ref('')
const kind = ref('')
const query = ref('')
const found = ref<number>()
const content = ref<HTMLElement>()
function clear() { query.value = ''; part.value = ''; kind.value = '' }
function revealPropertyRow() {
  if (!location.hash.startsWith('#prop-')) return
  const row = document.getElementById(location.hash.slice(1))
  if (!row || !content.value?.contains(row)) return
  const panel = row.closest<HTMLDetailsElement>('details[data-part]')
  if (!panel) return
  if (row.closest('[hidden]')) clear()
  void nextTick(() => {
    panel.open = true
    row.scrollIntoView({ block: 'start' })
  })
}

// Enhance the generated HTML in place so every type remains readable without JavaScript
// and VitePress local search indexes the same member names that readers see.
onMounted(() => {
  const parts = Array.from(content.value!.querySelectorAll<HTMLDetailsElement>('details[data-part]'), panel => ({
    panel, name: panel.dataset.part!,
    groups: Array.from(panel.querySelectorAll<HTMLElement>('[data-kind]'), group => ({
      group, rows: Array.from(group.querySelectorAll<HTMLTableRowElement>('tbody tr'), row => ({
        row, text: Array.from(row.cells, cell => cell.textContent).join(' ').toLowerCase(),
      })),
    })),
  }))
  let prior: Set<string> | undefined
  watch([query, part, kind], () => {
    const needle = query.value.trim().toLowerCase()
    const filtering = !!(needle || part.value || kind.value)
    if (filtering && !prior) prior = new Set(parts.filter(p => p.panel.open).map(p => p.name))
    let count = 0
    for (const { name, panel, groups } of parts) {
      let visible = 0
      for (const { group, rows } of groups) {
        let groupCount = 0
        for (const { row, text } of rows) {
          const match = (!part.value || name === part.value) && (!kind.value || kind.value === group.dataset.kind)
            && (!needle || name.toLowerCase().includes(needle) || text.includes(needle))
          row.hidden = !match
          if (match) groupCount++
        }
        group.hidden = !groupCount
        visible += groupCount
      }
      panel.hidden = !visible
      if (filtering) panel.open = !!visible
      else if (prior) panel.open = prior.has(name)
      count += visible
    }
    if (!filtering) prior = undefined
    found.value = count
  })
  revealPropertyRow()
  window.addEventListener('hashchange', revealPropertyRow)
})
onBeforeUnmount(() => window.removeEventListener('hashchange', revealPropertyRow))
</script>
