<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useMessageScrollerContext } from "./useMessageScroller.js"

defineOptions({ name: "SMessageScroller" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const { autoscrolling, scrollableAttr } = useMessageScrollerContext()
</script>

<template>
  <div
    data-sv-ui
    data-slot="message-scroller"
    :data-scrollable="scrollableAttr"
    :data-autoscrolling="autoscrolling ? '' : undefined"
    :class="cn(
      'sv:group/message-scroller sv:relative sv:flex sv:size-full sv:min-h-0 sv:flex-col sv:overflow-hidden',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
