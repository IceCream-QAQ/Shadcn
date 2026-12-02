<script setup lang="ts">
import type { ScrollAreaScrollbarProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ScrollAreaScrollbar, ScrollAreaThumb } from "reka-ui"

defineOptions({ name: "SScrollBar" })

const props = withDefaults(defineProps<ScrollAreaScrollbarProps & { class?: HTMLAttributes["class"] }>(), {
  orientation: "vertical",
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ScrollAreaScrollbar
    data-sv-ui
    data-slot="scroll-area-scrollbar"
    v-bind="delegatedProps"
    :class="
      cn('sv:flex sv:touch-none sv:p-px sv:transition-colors sv:select-none',
         orientation === 'vertical'
           && 'sv:h-full sv:max-h-[calc(100%_-_var(--reka-scroll-area-corner-height))] sv:w-2.5 sv:border-l sv:border-l-transparent',
         orientation === 'horizontal'
           && 'sv:h-2.5 sv:flex-col sv:border-t sv:border-t-transparent',
         props.class)"
  >
    <ScrollAreaThumb
      data-sv-ui
      data-slot="scroll-area-thumb"
      class="sv:bg-border sv:relative sv:flex-1 sv:rounded-full"
    />
  </ScrollAreaScrollbar>
</template>
