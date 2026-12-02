<script setup lang="ts">
import type { ScrollAreaRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ScrollAreaRoot,
  ScrollAreaViewport,
} from "reka-ui"
import ScrollBar from "./ScrollBar.vue"
import ScrollAreaCorner from "./ScrollAreaCorner.vue"

defineOptions({ name: "SScrollArea" })

const props = withDefaults(defineProps<ScrollAreaRootProps & { class?: HTMLAttributes["class"]; scrollbars?: "vertical" | "horizontal" | "both" }>(), { scrollbars: "vertical" })

const delegatedProps = reactiveOmit(props, "class", "scrollbars")
</script>

<template>
  <ScrollAreaRoot
    data-sv-ui
    data-slot="scroll-area"
    v-bind="delegatedProps"
    :class="cn('sv:relative', props.class)"
  >
    <ScrollAreaViewport
      data-sv-ui
      data-slot="scroll-area-viewport"
      class="sv:focus-visible:ring-ring/50 sv:size-full sv:rounded-[inherit] sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:ring-3 sv:focus-visible:outline-1"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollBar v-if="scrollbars !== 'horizontal'" orientation="vertical" />
    <ScrollBar v-if="scrollbars !== 'vertical'" orientation="horizontal" />
    <ScrollAreaCorner />
  </ScrollAreaRoot>
</template>
