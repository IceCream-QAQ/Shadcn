<template>
  <article ref="card" class="property-card" :data-entry="entry.anchor" :aria-labelledby="entry.anchor">
    <header class="property-intro">
      <div class="property-heading">
        <slot />
        <code>{{ showOwner ? owner.slice(1) + '.' : '' }}{{ entry.name }}</code>
      </div>
      <p>{{ entry.description }}<template v-if="entry.hint"> {{ entry.hint }}</template></p>
      <fieldset class="property-values" @focusin="activate">
        <legend class="doc-visually-hidden">{{ owner.slice(1) }}.{{ entry.name }} 取值</legend>
        <label v-for="(label, index) in entry.choices" :key="index">
          <input v-model="choice" type="radio" :name="groupId" :value="index" />
          <span>{{ label }}</span>
        </label>
      </fieldset>
    </header>
    <div ref="viewport" class="property-viewport" :class="{ compact, 'fit-desktop': desktopSidebar && width === 2 }" :aria-busy="active && !source && !error">
      <iframe v-if="active" ref="frame" :key="frameKey" :src="withBase('/property-preview.html')"
        :title="owner.slice(1) + ' · ' + entry.title" :style="{ width: widths[width].size, minHeight: contentHeight + 'px' }" />
      <p v-if="error" class="property-error" role="alert">{{ error }}</p>
    </div>
    <footer class="property-tools">
      <button type="button" class="doc-icon-button" :title="widthTitle" :aria-label="widthTitle" @click="nextWidth">
        <component :is="widths[width].icon" :size="15" aria-hidden="true" /><span v-if="desktopSidebar">{{ widths[width].label }}</span>
      </button>
      <button type="button" class="doc-icon-button" title="重置此示例" aria-label="重置此示例" @click="reset">
        <rotate-ccw :size="15" aria-hidden="true" />
      </button>
      <button type="button" class="demo-code-toggle" :aria-controls="sourceId" :aria-expanded="showSource" @click="toggleSource">
        <code-xml :size="15" aria-hidden="true" />源码
      </button>
    </footer>
    <div v-if="showSource" :id="sourceId" class="property-source">
      <div><span>{{ apiStyle === 'composition' ? '组合式 API' : '选项式 API' }}</span>
        <button type="button" :disabled="!source" @click="copy(source)">{{ copied ? '已复制' : '复制源码' }}</button></div>
      <pre tabindex="0"><code>{{ source || '正在加载示例…' }}</code></pre>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from "vue"
import { useClipboard } from "@vueuse/core"
import { CodeXml, Monitor, MonitorSmartphone, RotateCcw, Smartphone } from "@lucide/vue"
import { withBase } from "vitepress"
import type { PropertyEntry } from "../../property-demos/runtime"
import { useApiStyle } from "./api-style"

const props = defineProps<{ owner: string; entry: PropertyEntry; showOwner?: boolean }>()
const apiStyle = useApiStyle()
const groupId = "property-" + useId()
const sourceId = groupId + "-source"
const { copy, copied } = useClipboard({ legacy: true })
const choice = ref(0)
const revision = ref(0)
const active = ref(false)
const showSource = ref(false)
const source = ref("")
const error = ref("")
const card = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const frame = ref<HTMLIFrameElement>()
const widths = [
  { size: "100%", label: "自适应", icon: MonitorSmartphone },
  { size: "390px", label: "手机 390px", icon: Smartphone },
  { size: "960px", label: "桌面 960px", icon: Monitor },
]
const desktopSidebar = props.owner === "SSidebar"
const width = ref(desktopSidebar ? 2 : 0)
const contentHeight = ref(0)
const widthTitle = computed(() => "预览宽度为" + widths[width.value].label + "，切换到" + widths[(width.value + 1) % widths.length].label)
const compact = props.entry.name !== "orientation" && [
  "SButton","SButtonGroup","SBadge","SInput","SSwitch","SCheckbox","SCheckboxGroup","SRadioGroup","SRadioGroupItem",
  "SToggle","SToggleGroup","SSeparator","SProgress","SKbd","SLabel","SAvatar","SMarker","SInputOtp","SNumberField",
].includes(props.owner)
// Sonner stores active notifications on the window. Recreate that document
// when changing the example so its previous notifications cannot carry over.
const frameKey = computed(() => props.owner === "SToaster" ? [choice.value, revision.value, apiStyle.value].join("/") : props.entry.anchor)
let connected: Window | null = null
let token = 0
let visibility: IntersectionObserver | undefined
let theme: MutationObserver | undefined
let viewportResize: ResizeObserver | undefined

function activate() {
  active.value = true
  visibility?.disconnect()
}
function nextWidth() { activate(); width.value = (width.value + 1) % widths.length }
function reset() { activate(); revision.value++ }
function toggleSource() { activate(); showSource.value = !showSource.value }
function post(data: Record<string, unknown>) {
  if (connected && connected === frame.value?.contentWindow) connected.postMessage({ channel: "sv-property-demo", ...data }, location.origin)
}
function syncTheme() {
  const html = document.documentElement
  const attrs = Object.fromEntries([...html.attributes].filter(a => a.name.startsWith("data-sv-")).map(a => [a.name, a.value]))
  post({ kind:"theme", attrs, dark:html.classList.contains("dark"), style:html.style.cssText })
}
function syncDesktopScene() {
  if (!desktopSidebar || !viewport.value) return
  // Keep desktop media queries active, but fit both sides of the miniature
  // workspace into the card at its actual text size, including on phones.
  const fit = width.value === 2
  if (fit) viewport.value.scrollLeft = 0
  post({kind:"viewport", contentWidth:fit ? viewport.value.clientWidth : 0})
}
function render() {
  source.value = ""
  error.value = ""
  post({ kind:"render", token:++token, owner:props.owner, prop:props.entry.name, choice:choice.value, mode:apiStyle.value })
}
function receive(event: MessageEvent) {
  const child = frame.value?.contentWindow
  if (!child || event.source !== child || event.origin !== location.origin || event.data?.channel !== "sv-property-preview") return
  const data = event.data
  if (data.kind === "ready") {
    connected = child
    if (!theme) {
      theme = new MutationObserver(syncTheme)
      theme.observe(document.documentElement, { attributes:true })
    }
    syncTheme()
    syncDesktopScene()
    render()
  } else if (data.token === token) {
    if (data.kind === "layout" && Number.isFinite(data.height)) contentHeight.value = data.height
    if (data.kind === "rendered") source.value = data.source
    if (data.kind === "error") error.value = data.message
  }
}
watch([choice, revision, apiStyle], render, { flush: "post" })
watch(width, syncDesktopScene, {flush:"post"})
onMounted(() => {
  window.addEventListener("message", receive)
  if (desktopSidebar) {
    viewportResize = new ResizeObserver(syncDesktopScene)
    viewportResize.observe(viewport.value!)
  }
  if (!("IntersectionObserver" in window)) return activate()
  visibility = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) activate()
  }, { rootMargin: "160px 0px" })
  visibility.observe(card.value!)
})
onBeforeUnmount(() => {
  visibility?.disconnect()
  viewportResize?.disconnect()
  theme?.disconnect()
  window.removeEventListener("message", receive)
})
</script>

<style scoped>
.property-card { margin: 1.25rem 0; min-width: 0; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); }
.property-intro { padding: 1.1rem 1.25rem 1rem; }
.property-heading, .property-values, .property-values label, .property-tools, .property-source > div { display: flex; align-items: center; }
.property-heading { flex-wrap: wrap; gap: .35rem .65rem; }
.property-heading :deep(h3) { margin: 0; font-size: 1.08rem; line-height: 1.5; scroll-margin-top: 6rem; }
.property-heading > code { font-size: .76rem; color: var(--vp-c-text-2); }
.property-intro > p { margin: .35rem 0 .65rem; color: var(--vp-c-text-2); font-size: .9rem; line-height: 1.65; }
.property-values { padding: 0; margin: 0; min-width: 0; border: 0; flex-wrap: wrap; gap: .15rem 1.1rem; }
.property-values label { gap: .4rem; min-height: 1.9rem; max-width: 100%; cursor: pointer; color: var(--vp-c-text-2); font-size: .84rem; overflow-wrap: anywhere; }
.property-values input { appearance: auto; flex: none; width: .95rem; height: .95rem; margin: 0; accent-color: var(--vp-c-text-1); cursor: pointer; }
.property-values input:checked + span { color: var(--vp-c-text-1); font-weight: 600; }
.property-values input:focus-visible { outline: 2px solid var(--vp-c-text-1); outline-offset: 3px; }
.property-viewport { --preview-height: clamp(220px, 32vh, 320px); position: relative; overflow: auto; min-height: var(--preview-height); border-block: 1px solid var(--vp-c-divider); background: var(--sv-background,var(--vp-c-bg)); }
.property-viewport.compact { --preview-height: 7.5rem; }
.property-viewport.fit-desktop { overflow-x: hidden; }
.property-viewport iframe { display: block; height: var(--preview-height); max-width: none; border: 0; margin: 0 auto; }
.property-error { padding-inline: 1rem; color: var(--vp-c-danger-1); }
.property-tools { justify-content: flex-end; gap: .5rem; min-height: 2.45rem; padding: .15rem .7rem; }
.property-source { min-width: 0; padding: .7rem 1rem; border-radius: 0 0 10px 10px; border-top: 1px solid var(--vp-c-divider); background: var(--vp-code-block-bg); }
.property-source > div { justify-content: space-between; color: var(--vp-c-text-2); font-size: .8rem; }
.property-source pre { max-height: 25rem; margin: .6rem 0 0; overflow: auto; font-size: .8rem; }
.property-source pre code { padding: 0; color: var(--vp-c-text-1); background: transparent; }
@media (max-width: 600px) { .property-intro { padding: .85rem 1rem .7rem; } }
</style>
