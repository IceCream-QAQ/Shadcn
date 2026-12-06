<template>
  <dl class="show-specs" aria-label="当前组件的样式参数" :style="previewStyle">
    <div v-for="spec in specs" :key="spec.key" class="show-spec">
      <dt>{{ spec.label }}</dt><dd>{{ metrics?.[spec.key] ?? '—' }}</dd>
      <dd class="show-spec-figure" :class="'figure-' + spec.key" aria-hidden="true">{{ spec.key === 'fontSize' ? metrics?.font : '' }}</dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

const props = defineProps<{ sample: HTMLElement | null }>()
const specs = [
  { key: 'controlRadius', label: '控件圆角' }, { key: 'height', label: '控件高度' }, { key: 'padding', label: '水平内边距' },
  { key: 'cardRadius', label: '卡片圆角' }, { key: 'cardPadding', label: '卡片内边距' }, { key: 'fontSize', label: '字号 / 字体' },
] as const
type Metrics = Record<typeof specs[number]['key'] | 'font', string>
const metrics = shallowRef<Metrics>()
const previewStyle = computed(() => {
  const m = metrics.value
  if (!m) return {}
  return { '--spec-control-radius': m.controlRadius === 'full' ? '999px' : m.controlRadius, '--spec-height': m.height,
    '--spec-padding': m.padding, '--spec-card-radius': m.cardRadius, '--spec-card-padding': m.cardPadding }
})

// Read the rendered demo so presets, custom parameters and font scaling have one source of truth.
watch(() => props.sample, (sample, _, cleanup) => {
  const card = sample?.querySelector<HTMLElement>('.show-masonry [data-slot="card"]')
  const content = card?.querySelector<HTMLElement>('[data-slot="card-content"]')
  const button = card?.querySelector<HTMLElement>('[data-slot="card-footer"] [data-slot="button"]')
  if (!card || !content || !button) return
  function read() {
    const control = getComputedStyle(button!)
    const next = {
      controlRadius: parseFloat(control.borderTopLeftRadius) >= parseFloat(control.height) / 2 ? 'full' : control.borderTopLeftRadius,
      height: control.height, padding: control.paddingInlineStart, cardRadius: getComputedStyle(card!).borderTopLeftRadius,
      cardPadding: getComputedStyle(content!).paddingInlineStart, fontSize: control.fontSize,
      font: control.fontFamily.split(',')[0].replace(/["']/g, '').replace(/^SV /, ''),
    }
    if (specs.some(({ key }) => metrics.value?.[key] !== next[key]) || metrics.value?.font !== next.font) metrics.value = next
  }
  let frame = 0
  function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(read) }
  const resize = new ResizeObserver(schedule)
  resize.observe(button)
  resize.observe(content)
  const changes = new MutationObserver(schedule)
  changes.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-sv-style'] })
  function sheetLoaded(event: Event) {
    if (event.target instanceof HTMLLinkElement && event.target.hasAttribute('data-sv-theme-presets')) schedule()
  }
  document.addEventListener('load', sheetLoaded, true)
  button.addEventListener('transitionend', schedule)
  read()
  cleanup(() => {
    resize.disconnect()
    changes.disconnect()
    document.removeEventListener('load', sheetLoaded, true)
    button.removeEventListener('transitionend', schedule)
    cancelAnimationFrame(frame)
  })
}, { flush: 'post', immediate: true })
</script>

<style scoped>
.show-specs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .65rem; margin: 0; }
.show-spec { min-width: 0; padding: .85rem 1rem; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); background: var(--sv-card); color: var(--sv-card-foreground); box-shadow: var(--sv-custom-shadow, 0 1px 2px rgb(0 0 0 / 5%)); }
:global([data-sv-style="maia"]) .show-spec { border-radius: calc(var(--sv-radius) * 2); box-shadow: var(--sv-custom-shadow, 0 14px 30px -20px rgb(0 0 0 / 24%)); }
.show-spec dt { color: var(--sv-muted-foreground); font-size: .75rem; line-height: 1.5; }
.show-spec dd { margin: .1rem 0 0; font-size: 1.25rem; font-weight: 660; line-height: 1.4; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.show-spec .show-spec-figure { display: flex; align-items: center; height: 1.4rem; margin-top: .55rem; color: var(--sv-primary); }
.show-spec-figure::before { content: ''; background: currentColor; }
.figure-controlRadius::before { width: 3.5rem; height: 1.35rem; border-radius: var(--spec-control-radius, var(--sv-radius)); }
.figure-height::before { width: .5rem; height: min(100%, calc(var(--spec-height, 2rem) * .55)); border-radius: 2px; }
.figure-padding::before, .figure-cardPadding::before { height: .45rem; width: min(85%, calc(var(--spec-padding, 1rem) * 3)); border-radius: 2px; }
.figure-cardPadding::before { width: min(85%, calc(var(--spec-card-padding, 1rem) * 2.3)); }
.figure-cardRadius::before { width: 2.5rem; height: 1.4rem; background: none; border: solid currentColor; border-width: 2px 0 0 2px; border-top-left-radius: var(--spec-card-radius, var(--sv-radius)); }
.show-spec .figure-fontSize { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--sv-muted-foreground); font: 400 .75rem/1.4rem var(--sv-font-sans); letter-spacing: 0; }
@media (max-width: 600px) {
  .show-specs { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
  .show-spec { padding: .65rem .85rem; }
}
</style>
