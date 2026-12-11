<template>
  <aside ref="panel" role="dialog" aria-label="风格调色盘" class="theme-editor"
    :style="{ '--editor-primary': primary, '--editor-ink': headerInk, '--editor-header-base': mode === 'light' ? '#fff' : '#0a0a0a' }" @keydown.esc.stop="emit('close')">
    <header class="editor-header">
      <div class="title-row">
        <h2><palette-icon :size="19" aria-hidden="true" />风格调色盘</h2>
        <button ref="closeButton" class="close" type="button" aria-label="关闭风格调色盘" title="关闭" @click="emit('close')">
          <close-icon :size="18" aria-hidden="true" />
        </button>
      </div>
      <div class="theme-line">
        <span class="theme-names"><b>{{ styleName }}</b><span>{{ paletteName }}</span></span>
        <span class="theme-chips" aria-hidden="true">
          <i v-for="token in ['foreground', 'primary', 'background']" :key="token" :style="{ background: colors[token] }" />
        </span>
      </div>
    </header>

    <div class="mode-row">
      <span>外观模式</span>
      <div class="mode-switch" role="group" aria-label="配色模式">
        <button type="button" :aria-pressed="mode === 'light'" @click="emit('mode', 'light', $event)">
          <sun-icon :size="14" aria-hidden="true" />浅色
        </button>
        <button type="button" :aria-pressed="mode === 'dark'" @click="emit('mode', 'dark', $event)">
          <moon-icon :size="14" aria-hidden="true" />深色
        </button>
      </div>
    </div>

    <div class="editor-tabs" role="tablist" aria-label="风格参数分类"
      :aria-orientation="verticalTabs ? 'vertical' : 'horizontal'" @keydown="navigateTabs">
      <button v-for="tab in tabs" :id="id + '-' + tab.key" :key="tab.key" type="button" role="tab"
        :aria-selected="category === tab.key" :tabindex="category === tab.key ? 0 : -1"
        :aria-controls="id + '-content'" @click="category = tab.key">
        <component :is="tab.icon" :size="16" :stroke-width="1.7" aria-hidden="true" />{{ tab.label }}
      </button>
    </div>

    <div :id="id + '-content'" ref="scrollBody" class="editor-body" role="tabpanel" :aria-labelledby="id + '-' + category" tabindex="0">
      <template v-if="category === 'color'">
        <div :key="mode" class="base-color">
          <theme-color-field token="primary" label="主题色" :value="primary" show-token @change="emit('color', 'primary', $event)" />
          <div class="recommended">
            <span>推荐色</span>
            <div role="group" aria-label="推荐主题色" class="swatches">
              <button v-for="swatch in recommendations" :key="swatch.value" type="button"
                :aria-label="'将主题色设为' + swatch.name + ' ' + swatch.value" :title="swatch.name + ' ' + swatch.value"
                :aria-pressed="primary.toUpperCase() === swatch.value" :style="{ '--swatch': swatch.value }"
                @click="emit('color', 'primary', swatch.value)">
                <span><check-icon v-if="primary.toUpperCase() === swatch.value" :size="13" :stroke-width="3" aria-hidden="true" /></span>
              </button>
            </div>
          </div>
        </div>
        <details v-for="group in colorGroups" :key="group.title" :open="group.open" class="color-section">
          <summary>{{ group.title }}<chevron-down :size="15" aria-hidden="true" /></summary>
          <div :key="mode" class="color-rows">
            <theme-color-field v-for="token in group.tokens" :key="token" :label="tokenLabels[token] ?? token"
              :token="token" :value="colors[token]" @change="emit('color', token, $event)" />
          </div>
        </details>
      </template>

      <section v-else-if="category === 'font'" class="parameter-card">
        <label class="section-label" :for="id + '-font-select'">字体族</label>
        <div class="font-select">
          <select :id="id + '-font-select'" :value="font" @change="changeFont">
            <option v-for="option in fonts" :key="option.value" :value="option.value">{{ option.label }}</option>
          </select>
          <chevron-down :size="16" aria-hidden="true" />
        </div>
        <theme-number-control label="字号比例" :value="fontSize" :min="80" :max="125" unit="%" @change="emit('fontSize', $event)" />
        <div class="sample">
          <h3>字体预览</h3>
          <div class="type-sample" :style="{ fontSize: 16 * fontSize / 100 + 'px' }">
            <strong>Aa 字形</strong>
            <p>设计系统 · 0123456789</p>
          </div>
        </div>
      </section>

      <section v-else-if="category === 'radius'" class="parameter-card">
        <theme-number-control label="圆角半径" :value="radius" :min="0" :max="24" unit="px" @change="emit('radius', $event)" />
        <div role="group" aria-label="常用圆角" class="quick-values">
          <button v-for="value in [0, 4, 8, 12, 24]" :key="value" type="button" :aria-pressed="radius === value"
            @click="emit('radius', value)">{{ value }} px</button>
        </div>
        <div class="sample">
          <h3>圆角预览</h3>
          <div class="radius-sample" :style="{ '--sample-radius': radius + 'px' }"><span>标签</span><b>按钮</b></div>
        </div>
      </section>

      <section v-else-if="category === 'shadow'" class="parameter-card">
        <h3 class="section-label">阴影强度</h3>
        <div role="group" aria-label="阴影强度" class="shadow-grid">
          <button v-for="option in shadows" :key="option.value" type="button" :aria-pressed="shadow === option.value"
            @click="emit('shadow', option.value)">
            <i :style="{ boxShadow: option.sample }" aria-hidden="true" />
            <span>{{ option.label }}</span>
            <check-icon v-if="shadow === option.value" class="choice-check" :size="14" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section v-else class="parameter-card">
        <theme-number-control label="组件密度" :value="density" :min="80" :max="125" unit="%" @change="emit('density', $event)" />
        <div role="group" aria-label="常用尺寸" class="quick-values">
          <button v-for="option in densities" :key="option.value" type="button" :aria-pressed="density === option.value"
            @click="emit('density', option.value)">{{ option.label }}</button>
        </div>
        <div class="sample">
          <h3>间距预览</h3>
          <dl class="density-sample" :style="{ '--sample-space': 10 * density / 100 + 'px' }">
            <div><dt>邮件通知</dt><dd>已开启</dd></div><div><dt>每周摘要</dt><dd>周一</dd></div>
          </dl>
        </div>
      </section>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Check as CheckIcon, ChevronDown, Layers3, Moon as MoonIcon, Palette as PaletteIcon, Ruler, SquareRoundCorner, Sun as SunIcon, Type as TypeIcon, X as CloseIcon } from '@lucide/vue'
import { useMediaQuery } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import ThemeColorField from './ThemeColorField.vue'
import ThemeNumberControl from './ThemeNumberControl.vue'

import type { ThemeFont as Font, ThemeShadow as Shadow, ThemeMode as Mode } from '@icecreamqaq/shadcn/themes'
const props = defineProps<{
  styleName: string, paletteName: string, mode: Mode, colors: Record<string, string>,
  font: Font, fontSize: number, radius: number, shadow: Shadow, density: number,
}>()
const emit = defineEmits<{
  close: [], mode: [value: Mode, event: MouseEvent], color: [token: string, value: string], font: [value: Font],
  fontSize: [value: number], radius: [value: number], shadow: [value: Shadow], density: [value: number],
}>()

const tabs = [
  { key: 'color', label: '色彩', icon: PaletteIcon }, { key: 'font', label: '字体', icon: TypeIcon },
  { key: 'radius', label: '圆角', icon: SquareRoundCorner }, { key: 'shadow', label: '阴影', icon: Layers3 },
  { key: 'density', label: '尺寸', icon: Ruler },
] as const
const category = ref<typeof tabs[number]['key']>('color')
const verticalTabs = useMediaQuery('(min-width: 761px)')
const id = useId()
const panel = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const scrollBody = ref<HTMLElement | null>(null)
let opener: HTMLElement | null = null
onMounted(() => {
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
  closeButton.value?.focus({ preventScroll: true })
})
onBeforeUnmount(() => {
  if (opener?.isConnected && panel.value?.contains(document.activeElement)) opener.focus({ preventScroll: true })
})
watch(category, () => { if (scrollBody.value) scrollBody.value.scrollTop = 0 }, { flush: 'post' })

function navigateTabs(event: KeyboardEvent) {
  const current = tabs.findIndex(tab => tab.key === category.value)
  const positions: Record<string, number> = {
    [verticalTabs.value ? 'ArrowUp' : 'ArrowLeft']: (current + tabs.length - 1) % tabs.length,
    [verticalTabs.value ? 'ArrowDown' : 'ArrowRight']: (current + 1) % tabs.length,
    Home: 0, End: tabs.length - 1,
  }
  const next = positions[event.key]
  if (next === undefined) return
  event.preventDefault()
  category.value = tabs[next].key
  nextTick(() => document.getElementById(id + '-' + category.value)?.focus())
}

const neutralPrimary = computed(() => props.mode === 'light' ? '#171717' : '#E5E5E5')
const recommendations = computed(() => [
  { name: '中性灰', value: neutralPrimary.value },
  { name: '靛蓝', value: '#0052D9' }, { name: '湖蓝', value: '#047DAA' }, { name: '青绿', value: '#13755E' },
  { name: '琥珀', value: '#AF640F' }, { name: '珊瑚', value: '#C94A3E' }, { name: '玫红', value: '#AF396B' },
  { name: '紫罗兰', value: '#7956B8' },
])
const tokenLabels: Record<string, string> = {
  'primary-foreground': '主色文字', background: '页面背景', foreground: '正文', card: '卡片背景', 'card-foreground': '卡片文字',
  popover: '浮层背景', 'popover-foreground': '浮层文字', secondary: '次要背景', 'secondary-foreground': '次要文字',
  muted: '柔和背景', 'muted-foreground': '辅助文字', accent: '强调背景', 'accent-foreground': '强调文字',
  border: '边框', input: '输入框边框', ring: '焦点环', destructive: '危险色', 'destructive-foreground': '危险色文字',
  success: '成功色', 'success-foreground': '成功状态文字', warning: '警告色', 'warning-foreground': '警告状态文字',
  info: '信息色', 'info-foreground': '信息状态文字',
  'chart-1': '系列 1', 'chart-2': '系列 2', 'chart-3': '系列 3', 'chart-4': '系列 4', 'chart-5': '系列 5',
  sidebar: '侧栏背景', 'sidebar-foreground': '侧栏正文', 'sidebar-primary': '侧栏主色', 'sidebar-primary-foreground': '侧栏主色文字',
  'sidebar-accent': '侧栏强调背景', 'sidebar-accent-foreground': '侧栏强调文字', 'sidebar-border': '侧栏边框', 'sidebar-ring': '侧栏焦点环',
}
const colorGroups = computed(() => {
  const available = Object.keys(props.colors).filter(key => key !== 'primary' && /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(props.colors[key]))
  const groups = [
    { title: '文字与背景', open: true, tokens: ['primary-foreground', 'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground'] },
    { title: '交互与边框', tokens: ['secondary', 'secondary-foreground', 'muted', 'muted-foreground', 'accent', 'accent-foreground', 'ring', 'border', 'input', 'destructive', 'destructive-foreground'] },
    { title: '语义状态', tokens: ['success', 'success-foreground', 'warning', 'warning-foreground', 'info', 'info-foreground'] },
    { title: '图表配色', tokens: available.filter(key => key.startsWith('chart-')) },
    { title: '侧栏配色', tokens: available.filter(key => key.startsWith('sidebar')) },
  ]
  const assigned = new Set(groups.flatMap(group => group.tokens))
  groups.push({ title: '其他色彩', tokens: available.filter(key => !assigned.has(key)) })
  return groups.map(group => ({ ...group, tokens: group.tokens.filter(key => available.includes(key)) })).filter(group => group.tokens.length)
})
const primary = computed(() => props.colors.primary || neutralPrimary.value)
// Keep the inspector controls legible even while the user edits foreground colors.
const headerInk = computed(() => {
  const raw = primary.value.slice(1)
  const alpha = raw.length === 8 ? parseInt(raw.slice(6), 16) / 255 : 1
  const fallback = props.mode === 'light' ? 255 : 10
  const channels = [0, 2, 4].map(start => {
    const byte = parseInt(raw.slice(start, start + 2), 16)
    const value = (byte * alpha + fallback * (1 - alpha)) / 255
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4
  })
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2] > .179 ? '#000000' : '#ffffff'
})

const fonts = [
  { value: 'preset', label: '跟随风格' },
  { value: 'system', label: '系统字体' },
  { value: 'sans', label: '无衬线' },
  { value: 'serif', label: '衬线' },
  { value: 'mono', label: '等宽' },
] as const
function changeFont(event: Event) {
  emit('font', (event.target as HTMLSelectElement).value as Font)
}
const shadows = [
  { value: 'preset', label: '跟随风格', sample: 'var(--sv-shadow-sm, 0 2px 5px #0002)' },
  { value: 'none', label: '无阴影', sample: 'none' },
  { value: 'soft', label: '柔和', sample: '0 2px 4px #0002' },
  { value: 'medium', label: '适中', sample: '0 4px 8px -2px #0005' },
  { value: 'strong', label: '明显', sample: '0 7px 12px -3px #0007' },
] as const
const densities = [{ label: '紧凑', value: 85 }, { label: '标准', value: 100 }, { label: '宽松', value: 115 }]
</script>

<style scoped src="./theme-palette-editor.css"></style>
