<template>
  <main ref="runner" class="property-runner">
    <div ref="surface" class="property-surface" :data-ready="ready ? token : undefined">
      <component :is="view" v-if="view" ref="demo" :key="token" />
    </div>
    <output v-if="inspection" ref="readout" class="property-reading">{{ inspection }}</output>
    <p v-if="error" role="alert">{{ error }}</p>
  </main>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onErrorCaptured, onMounted, ref, shallowRef, type Component, type ComponentPublicInstance } from "vue"
import { withBase } from "vitepress"
import { sampleCode, sampleComponent, type ApiMode, type Samples } from "../../property-demos/runtime"
import type { Observation } from "../../property-demos/schema"

const loaders = import.meta.glob<{ default: Samples }>("../generated/properties/*.js")
const view = shallowRef<Component>()
const runner = ref<HTMLElement>()
const surface = ref<HTMLElement>()
const readout = ref<HTMLElement>()
const demo = ref<ComponentPublicInstance>()
const token = ref(0), ready = ref(false), error = ref(""), inspection = ref("")
let reading: Observation | undefined
let observer: MutationObserver | undefined
let resize: ResizeObserver | undefined
let layoutFrame = 0
let lastHeight = 0
let closedHeight = 0
let request = 0
function reply(data: Record<string,unknown>) {
  if (parent !== window) parent.postMessage({ channel:"sv-property-preview", ...data }, location.origin)
}
function measureLayout() {
  layoutFrame = 0
  if (!ready.value || !runner.value || !surface.value) return
  // The runner vertically centers the example. Measure its intrinsic content
  // instead of the document height, so a closed popup can shrink the iframe.
  const style = getComputedStyle(runner.value)
  const inset = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
  const readingHeight = readout.value ? readout.value.offsetHeight + parseFloat(style.rowGap) : 0
  const natural = surface.value.offsetHeight + inset + readingHeight
  let above = 0, below = 0, sideways = 0
  for (const popup of document.querySelectorAll<HTMLElement>('[data-reka-popper-content-wrapper] > [data-side]')) {
    if (!popup.offsetHeight || popup.dataset.state === 'closed') continue
    if (popup.dataset.side === 'top') above = Math.max(above, popup.offsetHeight + 12)
    else if (popup.dataset.side === 'bottom') below = Math.max(below, popup.offsetHeight + 12)
    else sideways = Math.max(sideways, popup.offsetHeight + inset)
  }
  // The closed example already has some space on either side of its trigger.
  // Grow only towards the opening popup. A downward calendar stays under the
  // pointer instead of moving the trigger halfway down an oversized frame.
  if (above || below || sideways) closedHeight ||= window.innerHeight
  else closedHeight = 0
  const base = Math.max(natural, closedHeight, sideways)
  const spare = (base - natural) / 2
  above = Math.max(0, Math.ceil(above - spare))
  below = Math.max(0, Math.ceil(below - spare))
  const margin = above === below ? above + "px" : above + "px " + below + "px"
  if (surface.value.style.marginBlock !== margin) surface.value.style.marginBlock = margin
  const height = Math.ceil(base + above + below)
  if (height === lastHeight) return
  lastHeight = height
  reply({ kind:"layout", token:token.value, height })
}
function queueLayout() {
  if (!layoutFrame) layoutFrame = requestAnimationFrame(measureLayout)
}
function inspect() {
  if (!reading || !surface.value) { inspection.value = ""; return }
  const {selector,attribute,property,tag} = reading
  const host = surface.value
  const exposed = demo.value?.$refs.propertySubject as ComponentPublicInstance | HTMLElement | undefined
  const root = exposed instanceof HTMLElement ? exposed : exposed?.$el
  const subject = root instanceof HTMLElement ? root : null
  let el = selector ? (subject?.matches(selector) ? subject : subject?.querySelector<HTMLElement>(selector) ?? host.querySelector<HTMLElement>(selector)) : subject
  if (!el && selector) el = document.querySelector<HTMLElement>(selector)
  if (!selector && attribute && !el?.hasAttribute(attribute)) {
    const match = `[${CSS.escape(attribute)}]`
    el = subject?.querySelector<HTMLElement>(match) ?? host.querySelector<HTMLElement>(match) ?? el
  }
  if (!el && !selector) el = host.querySelector<HTMLElement>("[data-sv-ui],input,button,textarea")
  const focused = document.activeElement
  let message: string
  if (property === "activeElement") message = "当前焦点：" + (focused?.getAttribute("aria-label") || focused?.tagName.toLowerCase() || "无")
  else if (!el) message = "当前没有对应的 DOM 节点"
  else if (tag) message = "实际元素：<" + el.localName + ">"
  else if (property === "focus") message = el === focused ? "当前控件已获得焦点" : "当前控件未获得焦点"
  else if (property?.startsWith("computed:")) {
    const key = property.slice(9)
    message = key + " = " + (getComputedStyle(el).getPropertyValue(key) || Reflect.get(getComputedStyle(el),key))
  } else if (property) message = property + " = " + String(Reflect.get(el,property) ?? "未设置")
  else message = attribute + " = " + (el.hasAttribute(attribute!) ? JSON.stringify(el.getAttribute(attribute!)) : "未设置")
  inspection.value = message
}
function failed(problem: unknown) {
  ready.value = false
  error.value = "示例加载失败：" + (problem instanceof Error ? problem.message : String(problem))
  reply({ kind:"error",token:token.value,message:error.value })
}
onErrorCaptured(problem => { failed(problem); return false })
async function receive(event: MessageEvent) {
  if (event.origin !== location.origin || event.source !== parent || event.data?.channel !== "sv-property-demo") return
  const data = event.data
  if (data.kind === "viewport" && runner.value) {
    runner.value.style.maxWidth = data.contentWidth > 0 ? data.contentWidth + "px" : ""
    queueLayout()
    return
  }
  if (data.kind === "theme") {
    const html = document.documentElement
    for (const attr of [...html.attributes]) if (attr.name.startsWith("data-sv-")) html.removeAttribute(attr.name)
    for (const [key,value] of Object.entries(data.attrs as Record<string,string>)) if (key.startsWith("data-sv-")) html.setAttribute(key,String(value))
    html.classList.toggle("dark",!!data.dark); html.classList.toggle("sv-dark",!!data.dark)
    html.style.cssText = data.style
    if (html.hasAttribute("data-sv-style") && !document.querySelector("link[data-property-presets]")) {
      const link = document.createElement("link")
      link.rel = "stylesheet"; link.href = withBase("/component-presets.css"); link.dataset.propertyPresets = ""
      document.head.append(link)
    }
    return
  }
  if (data.kind !== "render") return
  const sequence = ++request
  view.value = undefined; token.value = data.token; ready.value = false; error.value = ""; inspection.value = ""; reading = undefined
  lastHeight = 0
  try {
    const load = loaders[`../generated/properties/${data.owner}.js`]
    if (!load) throw new Error("找不到组件示例")
    const samples = (await load()).default
    if (sequence !== request) return
    const sample = samples[data.prop]?.[data.choice]
    if (!sample) throw new Error("找不到属性配置")
    const mode: ApiMode = data.mode === "options" ? "options" : "composition"
    reading = sample.observe
    view.value = sampleComponent(sample,mode)
    await nextTick()
    if (sequence !== request || error.value) return
    inspect(); ready.value = true
    reply({kind:"rendered",token:data.token,source:sampleCode(sample.source,mode)})
    queueLayout()
  } catch (problem) { if (sequence === request) failed(problem) }
}
function changed(mutations: MutationRecord[]) {
  // Avoid observing the inspector's own text update as a new component change.
  if (reading && mutations.some(m => !(m.target instanceof Element ? m.target : m.target.parentElement)?.closest(".property-reading"))) inspect()
  queueLayout()
}
const events = ["focusin","focusout","input","change"]
onMounted(() => {
  document.documentElement.classList.add("property-preview-page")
  observer = new MutationObserver(changed)
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true})
  observer.observe(document.head,{subtree:true,childList:true,attributes:true})
  resize = new ResizeObserver(queueLayout)
  resize.observe(surface.value!)
  events.forEach(e=>document.addEventListener(e,inspect,true))
  window.addEventListener("message",receive)
  reply({kind:"ready"})
})
onBeforeUnmount(() => {
  request++; observer?.disconnect(); resize?.disconnect(); cancelAnimationFrame(layoutFrame)
  events.forEach(e=>document.removeEventListener(e,inspect,true))
  window.removeEventListener("message",receive)
  document.documentElement.classList.remove("property-preview-page")
})
</script>

<style>
.property-preview-page, .property-preview-page body { min-width: 0; background: var(--sv-background); color: var(--sv-foreground); }
.property-preview-page .property-runner { min-height: 100svh; display: grid; align-content: center; gap: .7rem; padding: 1rem 1.3rem; }
.property-surface { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .75rem; min-width: 0; }
.property-surface > * { min-width: 0; max-width: 100%; }
.property-surface > form { display: grid; width: min(100%, 24rem); gap: .75rem; }
.property-surface output, .property-reading { max-width: 100%; overflow-wrap: anywhere; font-size: .84rem; }
.property-reading { text-align: center; color: var(--sv-muted-foreground); }
.prop-example-outline { outline: 2px dashed #3978be; outline-offset: 2px; }
</style>
