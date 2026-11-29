<script setup lang="ts">
import type { ScrollAreaRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ScrollAreaCorner,
  ScrollAreaRoot,
  ScrollAreaViewport,
} from "reka-ui"
import ScrollBar from "./ScrollBar.vue"

defineOptions({ name: "SScrollArea" })

const props = defineProps<ScrollAreaRootProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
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
    <ScrollBar />
    <ScrollAreaCorner />
  </ScrollAreaRoot>
</template>
