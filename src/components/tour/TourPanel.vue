<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import { computed, onMounted, ref, shallowRef, toValue, useId, watch, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { ContentOutlet } from "../../lib/render-content.js"
import Button from "../button/Button.vue"
import Popover from "../popover/Popover.vue"
import type { TourStepOptions } from "./types.js"

defineOptions({ inheritAttrs: false })
const props = defineProps<{ steps: readonly TourStepOptions[]; open: boolean; step: number; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<{ "update:open": [open: boolean]; "update:step": [step: number]; finish: [event: MouseEvent] }>()
const index = computed(() => Math.max(0, Math.min(Math.trunc(props.step) || 0, props.steps.length - 1)))
const item = computed(() => props.steps[index.value])
const { locale, messages, formatNumber } = useComponentLocale(() => item.value?.locale)
const scope = computed(() => ({ step: index.value, total: props.steps.length }))
const uid = useId()
const mounted = ref(false)
const target = shallowRef<Element>()
const bounds = shallowRef<DOMRect>()
let opener: HTMLElement | null = null
onMounted(() => { mounted.value = true })
watch(() => props.steps.length, count => {
  if (props.step !== index.value) emit("update:step", index.value)
  if (!count && props.open) emit("update:open", false)
})

// A step may point to a Vue ref, a component root, or an element mounted after the tour opens.
function elementOf(step: TourStepOptions) {
  const source = toValue(step.target)
  const element = typeof source === "string" ? document.querySelector(source) : source && "$el" in source ? source.$el : source
  return element instanceof Element && element.isConnected ? element : undefined
}
const center = { getBoundingClientRect: () => new DOMRect(window.innerWidth / 2, window.innerHeight / 2, 0, 0) }
watch(() => mounted.value && props.open && !!item.value, (active, _, cleanup) => {
  if (!active) return
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
  let frame: number
  function measure() {
    const next = elementOf(item.value)
    if (next !== target.value) {
      target.value = next
      next?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" })
    }
    const rect = next?.getBoundingClientRect()
    const old = bounds.value
    if (rect?.x !== old?.x || rect?.y !== old?.y || rect?.width !== old?.width || rect?.height !== old?.height) bounds.value = rect
    frame = requestAnimationFrame(measure)
  }
  measure()
  cleanup(() => { cancelAnimationFrame(frame); target.value = undefined; bounds.value = undefined })
}, { flush: "post" })
function restoreFocus(event: Event) {
  if (opener?.isConnected) { event.preventDefault(); opener.focus({ preventScroll: true }) }
}
const contentProps = computed(() => ({
  asChild: true, reference: target.value ?? center, side: item.value?.side, sideOffset: 10,
  updatePositionStrategy: "always" as const,
  class: cn("sv:z-[51] sv:grid sv:gap-3", props.class), onCloseAutoFocus: restoreFocus,
}))
function next(event: MouseEvent) {
  if (index.value < props.steps.length - 1) { emit("update:step", index.value + 1); return }
  emit("finish", event)
  if (!event.defaultPrevented) emit("update:open", false)
}
</script>

<template>
  <Teleport v-if="mounted && open && item" to="body">
    <div v-if="bounds" data-sv-ui data-slot="tour-highlight" aria-hidden="true"
      class="sv:pointer-events-none sv:fixed sv:z-50 sv:rounded-md sv:ring-2 sv:ring-ring"
      :style="{ left: bounds.left - 4 + 'px', top: bounds.top - 4 + 'px', width: bounds.width + 8 + 'px', height: bounds.height + 8 + 'px', boxShadow: '0 0 0 200vmax rgb(0 0 0 / 45%)' }" />
    <div v-else data-sv-ui aria-hidden="true" class="sv:pointer-events-none sv:fixed sv:inset-0 sv:z-50 sv:bg-black/45" />
  </Teleport>
  <Popover :open="mounted && open && !!item" modal @update:open="value => { if (!value || item) emit('update:open', value) }" :content-props="contentProps">
    <template v-if="$slots.trigger" #trigger><slot name="trigger" :open="open" /></template>
    <template v-if="item" #content>
      <div data-sv-part="tour" :lang="locale" aria-modal="true" :aria-labelledby="$attrs['aria-label'] ? undefined : uid + '-title'"
        :aria-describedby="$slots.description || item.description != null ? uid + '-description' : undefined" v-bind="$attrs">
        <div :id="uid + '-title'" class="sv:font-semibold">
          <slot name="title" v-bind="scope"><ContentOutlet :content="item.title ?? messages.step(formatNumber(index + 1))" :scope="scope" /></slot>
        </div>
        <div v-if="$slots.description || item.description != null" :id="uid + '-description'" class="sv:text-sm sv:text-muted-foreground">
          <slot name="description" v-bind="scope"><ContentOutlet :content="item.description" :scope="scope" /></slot>
        </div>
        <div class="sv:flex sv:flex-wrap sv:items-center sv:gap-2">
          <span aria-live="polite" class="sv:me-auto sv:text-xs sv:text-muted-foreground">{{ formatNumber(index + 1) }} / {{ formatNumber(steps.length) }}</span>
          <Button type="button" variant="ghost" size="sm" @click="emit('update:open', false)">{{ messages.close }}</Button>
          <Button v-if="index > 0" type="button" variant="outline" size="sm" @click="emit('update:step', index - 1)">{{ messages.back }}</Button>
          <Button type="button" size="sm" @click="next">{{ index === steps.length - 1 ? messages.finish : messages.nextStep }}</Button>
        </div>
      </div>
    </template>
  </Popover>
</template>
