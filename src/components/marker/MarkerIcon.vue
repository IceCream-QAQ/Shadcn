<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SMarkerIcon" })

interface Props {
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="marker-icon"
    aria-hidden="true"
    :class="cn(`sv:size-4 sv:[&_svg:not([class*='size-'])]:size-4 sv:shrink-0`, props.class)"
  >
    <slot />
  </span>
</template>
