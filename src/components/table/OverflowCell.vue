<script setup lang="ts">
import { useMutationObserver, useResizeObserver } from "@vueuse/core"
import { onMounted, ref } from "vue"
import Tooltip from "../tooltip/Tooltip.vue"

const element = ref<HTMLElement>()
const clipped = ref(false)
const text = ref("")
const open = ref(false)
function measure() {
  const el = element.value
  if (!el) return
  clipped.value = el.scrollWidth > el.clientWidth
  text.value = el.textContent?.trim() ?? ""
  if (!clipped.value) open.value = false
}
useResizeObserver(element, measure)
useMutationObserver(element, measure, { childList: true, subtree: true, characterData: true })
onMounted(measure)
</script>

<template>
  <Tooltip :open="open && clipped" :disabled="!clipped" @update:open="value => open = value && clipped"
    :content-props="{ class: 'sv:max-w-[min(28rem,90vw)] sv:whitespace-normal sv:break-words' }">
    <template #trigger>
      <div ref="element" data-sv-ui data-slot="table-truncated" :tabindex="clipped ? 0 : undefined"
        class="sv:block sv:w-0 sv:min-w-full sv:truncate sv:focus-visible:outline-ring" @focusin="measure" @pointerenter="measure"><slot /></div>
    </template>
    <template #content><slot name="overflow">{{ text }}</slot></template>
  </Tooltip>
</template>
