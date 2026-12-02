<script setup lang="ts">
import { useResizeObserver } from "@vueuse/core"
import { injectScrollAreaRootContext } from "reka-ui"
import { computed, onBeforeUnmount, ref, watch } from "vue"

const root = injectScrollAreaRootContext()
const tracks = computed(() => {
  const x = root.scrollbarX.value
  const y = root.scrollbarY.value
  return root.type.value !== "scroll" && x && y ? [x, y] : []
})
const width = ref(0)
const height = ref(0)
let frame = 0

// Corner offsets resize the observed tracks themselves. Commit the measurements
// in the next frame, after ResizeObserver has finished delivering its batch.
function scheduleMeasurement() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const [x, y] = tracks.value
    width.value = y?.offsetWidth ?? 0
    height.value = x?.offsetHeight ?? 0
    root.onCornerWidthChange(width.value)
    root.onCornerHeightChange(height.value)
  })
}
watch(tracks, scheduleMeasurement, { flush: "post" })
useResizeObserver(tracks, scheduleMeasurement, { box: "border-box" })
onBeforeUnmount(() => { if (frame) cancelAnimationFrame(frame) })
</script>

<template>
  <div v-if="width && height" data-sv-ui data-slot="scroll-area-corner" aria-hidden="true"
    class="sv:absolute sv:end-0 sv:bottom-0" :style="{ width: width + 'px', height: height + 'px' }" />
</template>
