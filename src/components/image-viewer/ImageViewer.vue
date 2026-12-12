<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { ChevronLeft, ChevronRight, Maximize, RotateCcw, RotateCw, Trash2, ZoomIn, ZoomOut } from "@lucide/vue"
import { computed, ref, watch, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import Button from "../button/Button.vue"
import Dialog from "../dialog/Dialog.vue"
import type { ViewerImage } from "./types.js"

defineOptions({ name: "SImageViewer" })
const props = withDefaults(defineProps<{
  locale?: LocaleValue
  images?: readonly ViewerImage[]
  defaultImages?: readonly ViewerImage[]
  index?: number
  defaultIndex?: number
  open?: boolean
  defaultOpen?: boolean
  editable?: boolean
  class?: HTMLAttributes["class"]
}>(), { open: undefined })
const { locale: currentLocale, messages, formatNumber } = useComponentLocale(() => props.locale)
const emit = defineEmits<{
  "update:images": [images: ViewerImage[]]
  "update:index": [index: number]
  "update:open": [open: boolean]
  remove: [event: MouseEvent, image: ViewerImage, index: number]
}>()
defineSlots<{ thumbnail?(scope: { image: ViewerImage; index: number }): any }>()
const images = useControllableState(() => props.images, () => [...props.defaultImages ?? []], value => emit("update:images", [...value]))
const index = useControllableState(() => props.index, () => props.defaultIndex ?? 0, value => emit("update:index", value))
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const activeIndex = computed(() => Math.max(0, Math.min(Math.trunc(index.value) || 0, images.value.length - 1)))
const current = computed(() => images.value[activeIndex.value])
const thumbnails = ref<HTMLElement>()
const scale = ref(1)
const angle = ref(0)
const offset = ref({ x: 0, y: 0 })
let drag: { pointer: number; x: number; y: number } | undefined
let opener: HTMLElement | null = null

const src = (image: ViewerImage) => typeof image === "string" ? image : image.src
const imageName = (i: number) => messages.value.image(formatNumber(i + 1))
const alt = (image: ViewerImage, i: number) => typeof image === "string" ? imageName(i) : image.alt ?? imageName(i)
const buttonLabel = (image: ViewerImage, i: number) => alt(image, i) || imageName(i)
function reset() {
  scale.value = 1
  angle.value = 0
  offset.value = { x: 0, y: 0 }
  drag = undefined
}
watch([open, activeIndex, () => current.value && src(current.value)], reset, { flush: "sync" })
watch(() => images.value.length, count => {
  if (index.value !== activeIndex.value) index.value = activeIndex.value
  if (!count && open.value) open.value = false
})
function show(i: number, event: MouseEvent) {
  opener = event.currentTarget as HTMLElement
  if (i !== index.value) index.value = i
  open.value = true
}
function captureFocus() {
  if (!opener?.isConnected) opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
}
function restoreFocus(event: Event) {
  const element = opener?.isConnected ? opener : thumbnails.value?.querySelectorAll<HTMLElement>("button")[activeIndex.value] ?? thumbnails.value
  if (element) { event.preventDefault(); element.focus({ preventScroll: true }) }
  opener = null
}
function move(delta: number) {
  const count = images.value.length
  if (count > 1) index.value = (activeIndex.value + delta + count) % count
}
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault()
    move(event.key === "ArrowLeft" ? -1 : 1)
  }
}
function zoom(factor: number) { scale.value = Math.min(8, Math.max(0.25, scale.value * factor)) }
function beginPan(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0) return
  const viewport = event.currentTarget as HTMLElement
  viewport.setPointerCapture(event.pointerId)
  drag = { pointer: event.pointerId, x: event.clientX - offset.value.x, y: event.clientY - offset.value.y }
}
function pan(event: PointerEvent) {
  if (drag?.pointer === event.pointerId) offset.value = { x: event.clientX - drag.x, y: event.clientY - drag.y }
}
function endPan(event: PointerEvent) {
  if (drag?.pointer === event.pointerId) drag = undefined
}
function remove(event: MouseEvent) {
  if (!props.editable || current.value == null) return
  const i = activeIndex.value
  const remaining = images.value.filter((_, position) => position !== i)
  emit("remove", event, current.value, i)
  if (!event.defaultPrevented) images.value = remaining
}
const dialogContent = {
  "aria-describedby": undefined, "data-sv-part": "image-viewer-dialog", class: "sv:sm:max-w-3xl",
  onKeydown, onOpenAutoFocus: captureFocus, onCloseAutoFocus: restoreFocus,
}
</script>

<template>
  <div ref="thumbnails" data-sv-ui data-slot="image-viewer" :lang="currentLocale" tabindex="-1" :class="cn('sv:flex sv:flex-wrap sv:gap-2', props.class)">
    <button v-for="(image, i) in images" :key="typeof image === 'object' && image.key != null ? image.key : i"
      data-sv-ui data-slot="image-viewer-thumbnail" type="button" aria-haspopup="dialog" :aria-label="buttonLabel(image, i)"
      class="sv:size-16 sv:overflow-hidden sv:rounded-md sv:border sv:bg-muted sv:focus-visible:ring-2 sv:focus-visible:ring-ring"
      @click="show(i, $event)">
      <slot name="thumbnail" :image="image" :index="i"><img :src="src(image)" alt="" class="sv:size-full sv:object-cover" /></slot>
    </button>
    <Dialog :open="open && !!current" @update:open="open = $event" :title="messages.imageViewer" :content-props="dialogContent">
      <template v-if="current" #content>
        <div data-sv-ui data-slot="image-viewer-viewport" role="group" :aria-label="buttonLabel(current, activeIndex)" tabindex="0"
          class="sv:flex sv:h-[min(55dvh,36rem)] sv:touch-none sv:items-center sv:justify-center sv:overflow-hidden sv:rounded-md sv:bg-muted sv:select-none sv:cursor-grab sv:active:cursor-grabbing"
          @pointerdown="beginPan" @pointermove="pan" @pointerup="endPan" @pointercancel="endPan" @lostpointercapture="endPan"
          @wheel.prevent="zoom($event.deltaY < 0 ? 1.25 : 0.8)">
          <img :src="src(current)" :alt="alt(current, activeIndex)" draggable="false" class="sv:max-h-full sv:max-w-full sv:object-contain"
            :style="{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(${angle}deg) scale(${scale})` }" />
        </div>
        <div data-sv-ui data-slot="image-viewer-controls" class="sv:flex sv:flex-wrap sv:items-center sv:justify-center sv:gap-1">
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.previousImage" :disabled="images.length < 2" @click="move(-1)"><ChevronLeft aria-hidden="true" /></Button>
          <span aria-live="polite" class="sv:px-1 sv:text-sm sv:tabular-nums">{{ formatNumber(activeIndex + 1) }} / {{ formatNumber(images.length) }}</span>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.nextImage" :disabled="images.length < 2" @click="move(1)"><ChevronRight aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.zoomOut" :disabled="scale <= 0.25" @click="zoom(0.8)"><ZoomOut aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.zoomIn" :disabled="scale >= 8" @click="zoom(1.25)"><ZoomIn aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.rotateLeft" @click="angle -= 90"><RotateCcw aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.rotateRight" @click="angle += 90"><RotateCw aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon-sm" :aria-label="messages.resetView" @click="reset"><Maximize aria-hidden="true" /></Button>
          <Button v-if="editable" type="button" variant="ghost" size="icon-sm" :aria-label="messages.removeImage" @click="remove"><Trash2 aria-hidden="true" /></Button>
        </div>
      </template>
    </Dialog>
  </div>
</template>
