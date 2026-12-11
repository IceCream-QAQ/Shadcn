<script setup lang="ts">
import { onMounted, ref, useId, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SWatermark" })
const props = withDefaults(defineProps<{
  text: string
  visible?: boolean
  fullscreen?: boolean
  rotate?: number
  tileWidth?: number
  tileHeight?: number
  class?: HTMLAttributes["class"]
}>(), { visible: true, rotate: -22, tileWidth: 200, tileHeight: 110 })
defineSlots<{ default?(): any }>()
const patternId = "sv-watermark-" + useId()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>

<template>
  <div data-sv-ui data-slot="watermark" :class="cn('sv:relative sv:grid', props.class)">
    <div data-sv-ui data-slot="watermark-region" class="sv:relative sv:min-w-0">
      <slot />
      <Teleport to="body" :disabled="!fullscreen || !mounted">
        <svg v-if="visible && text" data-sv-ui data-slot="watermark-layer" aria-hidden="true" focusable="false"
          :class="cn('sv:pointer-events-none sv:inset-0 sv:size-full sv:select-none sv:text-foreground/15', fullscreen ? 'sv:fixed sv:z-50' : 'sv:absolute sv:z-10')">
          <defs>
            <pattern :id="patternId" patternUnits="userSpaceOnUse" :width="Math.max(1, tileWidth)" :height="Math.max(1, tileHeight)">
              <text :x="tileWidth / 2" :y="tileHeight / 2" text-anchor="middle" dominant-baseline="central"
                fill="currentColor" :transform="`rotate(${rotate} ${tileWidth / 2} ${tileHeight / 2})`">{{ text }}</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" :fill="`url(#${patternId})`" />
        </svg>
      </Teleport>
    </div>
  </div>
</template>
