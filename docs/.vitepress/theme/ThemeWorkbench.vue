<template>
  <div ref="studio" class="theme-studio" :class="{ 'is-editing': editorOpen, 'is-picking': pickerOpen }">
    <div class="studio-dock" :class="{ 'is-expanded': expanded }">
      <div class="studio-status" role="status" aria-live="polite" aria-atomic="true"><span v-if="notice">{{ notice }}</span></div>
      <section v-if="pickerOpen" :id="pickerId" class="studio-picker" aria-label="内置主题">
        <div class="picker-heading">
          <div class="picker-tabs" role="group" aria-label="预设类型">
            <button type="button" :aria-pressed="section === 'style'" @click="section = 'style'">内置风格 <small>{{ themeStyles.length }}</small></button>
            <button type="button" :aria-pressed="section === 'palette'" @click="section = 'palette'">内置配色 <small>{{ themePalettes.length }}</small></button>
          </div>
          <button class="picker-close" type="button" aria-label="收起内置主题" @click="closePicker"><x-icon :size="15" /></button>
        </div>
        <div class="picker-scroll">
          <div v-if="section === 'style'" class="style-cards">
            <button v-for="item in themeStyles" :key="item.id" type="button" class="style-card"
              :data-preset="item.id" :aria-pressed="style.id === item.id" :title="item.description" @click="chooseStyle(item.id)">
              <span class="style-cover" aria-hidden="true" :style="{ fontFamily: item.headingFamily }">
                <b>Aa</b><i class="cover-line" /><i class="cover-button" />
                <span v-if="style.id === item.id" class="cover-check"><check-icon :size="13" /></span>
              </span>
              <span class="style-caption">{{ item.title }}{{ item.id === DEFAULT_THEME_STYLE ? ' · 默认' : '' }}</span>
            </button>
          </div>
          <template v-else>
            <div v-for="group in paletteGroups" :key="group.id" class="palette-group">
              <h3>{{ group.label }}</h3>
              <div class="palette-list">
                <button v-for="item in group.items" :key="item.id" type="button" :data-palette="item.id"
                  :aria-pressed="palette.id === item.id" :title="item.title" @click="choosePalette(item.id)">
                  <span class="palette-swatch" :style="{ backgroundColor: item.swatch }" />
                  {{ item.label }}
                </button>
              </div>
            </div>
          </template>
        </div>
      </section>

      <div class="studio-tools" role="group" aria-label="风格预览工具">
        <button ref="pickerButton" type="button" class="dock-control" :class="{ 'dock-wide': pickerOpen || !editorOpen }"
          aria-label="选择内置风格" :title="currentTitle" :aria-expanded="pickerOpen" :aria-controls="pickerId" @click="togglePicker">
          <palette-icon aria-hidden="true" /><span v-if="pickerOpen || !editorOpen">{{ currentTitle }}</span>
        </button>
        <button ref="brushButton" type="button" class="dock-control" :class="{ 'dock-wide': editorOpen && !pickerOpen }"
          aria-label="主参数调节" title="主参数调节" :aria-expanded="editorOpen" :aria-controls="editorId" @click="toggleEditor">
          <brush-icon aria-hidden="true" /><span v-if="editorOpen && !pickerOpen">主参数调节</span>
        </button>
        <template v-if="expanded">
          <button type="button" class="dock-control" aria-label="下载风格预设" title="下载风格预设" @click="download">
            <download-icon aria-hidden="true" />
          </button>
          <button type="button" class="dock-control" aria-label="重置为默认主题" title="重置为默认主题" @click="resetTheme">
            <reset-icon aria-hidden="true" />
          </button>
        </template>
      </div>
    </div>

    <theme-palette-editor v-if="editorOpen" :id="editorId" class="studio-editor"
      :style-name="style.title" :palette-name="palette.label" :mode="mode" :colors="colors" v-bind="parameters"
      @mode="(value, event) => emit('appearance', event, value === 'dark')" @color="setColor" @font="setParameter('font', $event)"
      @font-size="setParameter('fontSize', $event)" @radius="setParameter('radius', $event)"
      @shadow="setParameter('shadow', $event)" @density="setParameter('density', $event)" @close="closeEditor" />
  </div>
</template>

<script setup lang="ts">
import { Check as CheckIcon, CloudDownload as DownloadIcon, Palette as PaletteIcon, Paintbrush as BrushIcon, Undo2 as ResetIcon, X as XIcon } from "@lucide/vue"
import { onClickOutside, useEventListener } from "@vueuse/core"
import { computed, defineAsyncComponent, nextTick, onScopeDispose, ref, useId } from "vue"
import { useData } from "vitepress"
import { DEFAULT_THEME_STYLE, themePalettes, themeStyles, type ThemeMode } from "@icecreamqaq/shadcn/themes"
import { useThemePreview } from "./theme-preview"

const ThemePaletteEditor = defineAsyncComponent(() => import("./ThemePaletteEditor.vue"))
const emit = defineEmits<{ appearance: [event: MouseEvent, dark: boolean] }>()
const studio = ref<HTMLElement | null>(null)
const pickerButton = ref<HTMLButtonElement | null>(null)
const brushButton = ref<HTMLButtonElement | null>(null)
const pickerId = useId()
const editorId = useId()
const pickerOpen = ref(false)
const editorOpen = ref(false)
const section = ref<"style" | "palette">("style")
const expanded = computed(() => pickerOpen.value || editorOpen.value)
const { isDark } = useData()
const mode = computed<ThemeMode>(() => isDark.value ? "dark" : "light")
const notice = ref("")
let timer: ReturnType<typeof setTimeout> | undefined
function report(text: string) {
  clearTimeout(timer)
  notice.value = text
  timer = setTimeout(() => { notice.value = "" }, 2800)
}
onScopeDispose(() => clearTimeout(timer))
const { preset, style, palette, parameters, colors, custom, loadRules, selectStyle, selectPalette, setColor, setParameter, reset } = useThemePreview(mode, report)
const paletteGroups = [
  { id: "base", label: "基础色", items: themePalettes.filter(p => p.group === "base") },
  { id: "accent", label: "强调色", items: themePalettes.filter(p => p.group === "accent") },
]
const currentTitle = computed(() => {
  const name = style.value.id === DEFAULT_THEME_STYLE ? style.value.title + " · 默认主题" : style.value.title
  if (custom.value) return style.value.title + " · 自定义"
  return palette.value.id === style.value.palette ? name : style.value.title + " · " + palette.value.label
})

function togglePicker() {
  notice.value = ""
  pickerOpen.value = !pickerOpen.value
  if (pickerOpen.value) loadRules()
}
function closePicker() {
  pickerOpen.value = false
  pickerButton.value?.focus({ preventScroll: true })
}
function toggleEditor() {
  notice.value = ""
  editorOpen.value = pickerOpen.value || !editorOpen.value
  pickerOpen.value = false
  if (editorOpen.value) loadRules()
}
async function closeEditor() {
  editorOpen.value = false
  await nextTick()
  brushButton.value?.focus({ preventScroll: true })
}
function chooseStyle(id: string) {
  selectStyle(id)
  notice.value = ""
}
function choosePalette(id: string) {
  selectPalette(id)
  notice.value = ""
}
function resetTheme() {
  reset()
  report(`已恢复 ${style.value.title} 默认主题`)
}
function download() {
  if (!custom.value) {
    report("内置风格无需下载")
    return
  }
  const blob = new Blob([JSON.stringify(preset.value, null, 2) + "\n"], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `shadcn-vue-${preset.value.style}-${preset.value.palette}.theme.json`
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  report("已下载自定义风格设定")
}

onClickOutside(studio, () => { pickerOpen.value = false })
useEventListener(studio, "keydown", event => {
  if (event.key !== "Escape") return
  if (pickerOpen.value) closePicker()
  else if (editorOpen.value) void closeEditor()
})
</script>

<style scoped src="./theme-workbench.css"></style>
