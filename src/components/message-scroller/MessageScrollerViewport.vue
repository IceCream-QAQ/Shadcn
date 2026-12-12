<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from "vue"
import { SCROLL_KEYS, useMessageScrollerContext } from "./useMessageScroller.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SMessageScrollerViewport" })

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  preserveScrollOnPrepend?: boolean
}>(), {
  preserveScrollOnPrepend: true,
})

const {
  autoscrolling,
  handleResize,
  scrollableAttr,
  setPreserveScrollOnPrepend,
  setViewportElement,
  viewportScrolled,
  userScrollIntent,
} = useMessageScrollerContext()

const viewportEl = useTemplateRef<HTMLElement>("viewport")

watch(() => props.preserveScrollOnPrepend, setPreserveScrollOnPrepend, { immediate: true })

function onKeyDown(event: KeyboardEvent) {
  if (SCROLL_KEYS.has(event.key))
    userScrollIntent()
}

let resizeObserver: ResizeObserver | null = null
let resizeFrame = 0

onMounted(() => {
  const viewport = viewportEl.value
  setViewportElement(viewport)
  if (!viewport || typeof ResizeObserver === "undefined")
    return
  resizeObserver = new ResizeObserver(() => {
    window.cancelAnimationFrame(resizeFrame)
    resizeFrame = window.requestAnimationFrame(handleResize)
  })
  resizeObserver.observe(viewport)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(resizeFrame)
  resizeObserver?.disconnect()
  resizeObserver = null
  setViewportElement(null)
})
</script>

<template>
  <div
    data-sv-ui
    ref="viewport"
    data-slot="message-scroller-viewport"
    role="region"
    :aria-label="messages.messages"
    :tabindex="0"
    :data-scrollable="scrollableAttr"
    :data-autoscrolling="autoscrolling ? '' : undefined"
    :class="cn(
      'sv:size-full sv:min-h-0 sv:min-w-0 sv:scroll-fade-b sv:scrollbar-thin sv:scrollbar-gutter-stable sv:overflow-y-auto sv:overscroll-contain sv:contain-content sv:[overflow-anchor:none] sv:data-autoscrolling:scrollbar-thumb-transparent sv:data-autoscrolling:scrollbar-track-transparent',
      props.class,
    )"
    @scroll="viewportScrolled"
    @wheel="userScrollIntent()"
    @touchmove="userScrollIntent()"
    @keydown="onKeyDown"
  >
    <slot />
  </div>
</template>
