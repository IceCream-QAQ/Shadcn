<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { optionalMessageScrollerContext, provideMessageScroller, type MessageScrollerProviderProps, type MessageScrollerPosition } from "./useMessageScroller.js"
import MessageScrollerViewport from "./MessageScrollerViewport.vue"
import MessageScrollerContent from "./MessageScrollerContent.vue"
import MessageScrollerButton from "./MessageScrollerButton.vue"

defineOptions({ name: "SMessageScroller" })

const props = withDefaults(defineProps<MessageScrollerProviderProps & {
  locale?: LocaleValue
  viewportProps?: HTMLAttributes
  contentProps?: HTMLAttributes & { spacerClass?: HTMLAttributes["class"] }
  preserveScrollOnPrepend?: boolean
  showScrollButton?: boolean
  class?: HTMLAttributes["class"]
}>(), { preserveScrollOnPrepend: true })
useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:scrollPosition": [position: MessageScrollerPosition] }>()
const context = optionalMessageScrollerContext() ?? provideMessageScroller(props, position => emit("update:scrollPosition", position)).context
const { autoscrolling, scrollableAttr, scrollable, scrollToStart, scrollToEnd, scrollToMessage } = context
defineExpose({ scrollToStart, scrollToEnd, scrollToMessage })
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
    <MessageScrollerViewport v-bind="viewportProps" :preserve-scroll-on-prepend="preserveScrollOnPrepend">
      <MessageScrollerContent v-bind="contentProps"><slot /></MessageScrollerContent>
    </MessageScrollerViewport>
    <slot name="controls" :scrollable="scrollable" :scroll-to-start="scrollToStart" :scroll-to-end="scrollToEnd" :scroll-to-message="scrollToMessage">
      <MessageScrollerButton v-if="showScrollButton" />
    </slot>
  </div>
</template>
