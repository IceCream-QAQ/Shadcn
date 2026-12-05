<template>
  <main class="doc-directory">
    <header class="overview-banner" aria-labelledby="directory-title">
      <div class="overview-intro">
        <h1 id="directory-title">组件总览</h1>
        <p>浏览 {{ total }} 组 Vue 3 组件，查看交互示例、源码与 API。</p>
        <div class="overview-actions">
          <a class="overview-start" :href="withBase('/guide/getting-started.html')"><book-open />快速开始</a>
          <a class="overview-theme" :href="withBase('/guide/theming.html')"><swatch-book />定制主题</a>
          <a class="overview-theme" :href="frontmatter.githubSource" target="_blank" rel="noreferrer"><code-xml aria-hidden="true" />在 GitHub 查看源码</a>
        </div>
      </div>
      <overview-playground />
    </header>

    <section id="catalog" class="library-catalog" aria-labelledby="catalog-title">
      <div class="catalog-heading">
        <h2 id="catalog-title">组件目录</h2>
        <div class="catalog-tools">
          <label class="catalog-search">
            <search-icon :size="16" aria-hidden="true" />
            <input ref="searchField" v-model="query" type="search" placeholder="筛选组件名称或用途" aria-label="筛选组件" @keydown.esc="query = ''" />
            <kbd aria-hidden="true">/</kbd>
          </label>
          <div class="catalog-view" role="group" aria-label="目录视图">
            <button type="button" aria-label="网格视图" title="网格视图" :aria-pressed="view === 'grid'" @click="view = 'grid'"><layout-grid /></button>
            <button type="button" aria-label="列表视图" title="列表视图" :aria-pressed="view === 'list'" @click="view = 'list'"><list-icon /></button>
          </div>
        </div>
      </div>
      <div class="catalog-categories" role="group" aria-label="组件分类">
        <button type="button" :aria-pressed="!category" @click="category = ''">全部</button>
        <button v-for="group in groups" :key="group.id" type="button" :aria-pressed="category === group.id" @click="category = group.id">{{ group.title }}</button>
      </div>
      <p class="doc-visually-hidden" role="status">找到 {{ matches }} 组组件</p>
      <section v-for="group in filtered" :key="group.id" class="catalog-group" :aria-labelledby="'group-' + group.id">
        <h3 :id="'group-' + group.id"><component :is="groupIcons[group.id]" aria-hidden="true" />{{ group.title }} <span>{{ group.items.length }}</span></h3>
        <div class="catalog-items" :class="'view-' + view">
          <a v-for="item in group.items" :key="item.slug" class="catalog-card" :href="withBase('/components/' + item.slug + '.html')">
            <div v-if="view === 'grid'" class="catalog-sample" aria-hidden="true" inert><component-specimen :slug="item.slug" /></div>
            <div class="catalog-caption"><strong>{{ item.title }}</strong><span>{{ item.label }}</span></div>
            <p v-if="view === 'list'">{{ item.description }}</p>
          </a>
        </div>
      </section>
      <div v-if="!matches" class="catalog-empty">
        <search-x aria-hidden="true" />
        <p>没有找到匹配的组件</p>
        <button type="button" class="catalog-clear" @click="reset">清除筛选</button>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch, type Component } from 'vue'
import { useData, withBase } from 'vitepress'
import { useEventListener, useStorage } from '@vueuse/core'
import { Bell, BookOpen, ChartNoAxesColumn, CodeXml, LayoutGrid, List as ListIcon, MessagesSquare, PanelsTopLeft, Search as SearchIcon, SearchX, SlidersHorizontal, SwatchBook, Waypoints } from '@lucide/vue'
import { data as groups } from '../../catalog/directory.data'
import OverviewPlayground from './OverviewPlayground.vue'
import ComponentSpecimen from './ComponentSpecimen.vue'
import { preferenceKey } from './preference-key'

const { frontmatter } = useData()
const groupIcons: Record<string, Component> = { forms: SlidersHorizontal, data: ChartNoAxesColumn, navigation: Waypoints, feedback: Bell, layout: PanelsTopLeft, messages: MessagesSquare }
const total = groups.reduce((sum, group) => sum + group.items.length, 0)
const query = ref('')
const category = ref('')
const searchField = ref<HTMLInputElement>()
const view = useStorage<'grid' | 'list'>(preferenceKey('catalog-view'), 'grid', undefined, {
  initOnMounted: true, writeDefaults: false,
  serializer: { read: value => value === 'list' ? 'list' : 'grid', write: value => value },
})
const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]/g, '')
const filtered = computed(() => {
  const needle = normalize(query.value.trim())
  return groups.filter(group => !category.value || group.id === category.value)
    .map(group => ({ ...group, items: group.items.filter(item => normalize([item.slug, item.title, item.exportName, item.label, item.description].join(' ')).includes(needle)) }))
    .filter(group => group.items.length)
})
const matches = computed(() => filtered.value.reduce((sum, group) => sum + group.items.length, 0))

function reset() {
  category.value = ''
  query.value = ''
  searchField.value?.focus()
}
function readFilters() {
  const params = new URLSearchParams(location.search)
  const group = params.get('group')
  category.value = groups.find(item => item.id === group)?.id ?? ''
  query.value = params.get('q') ?? ''
}
onMounted(() => {
  readFilters()
  watch([category, query], ([group, text]) => {
    const url = new URL(location.href)
    if (group) url.searchParams.set('group', group)
    else url.searchParams.delete('group')
    if (text) url.searchParams.set('q', text)
    else url.searchParams.delete('q')
    if (url.href !== location.href) history.replaceState(history.state, '', url)
  })
})
useEventListener('popstate', readFilters)
useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.defaultPrevented || event.isComposing) return
  if ((event.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable], [role="dialog"]') || document.querySelector('[aria-modal="true"]')) return
  event.preventDefault()
  event.stopImmediatePropagation()
  searchField.value?.focus()
}, { capture: true })
</script>

<style src="./directory.css"></style>
