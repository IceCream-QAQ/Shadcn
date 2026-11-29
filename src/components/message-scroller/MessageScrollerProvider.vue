<script setup lang="ts">
import type { MessageScrollerPosition, MessageScrollerProviderProps } from "./useMessageScroller.js"
import { provideMessageScroller } from "./useMessageScroller.js"

defineOptions({ name: "SMessageScrollerProvider" })

const props = defineProps<MessageScrollerProviderProps>()

const emit = defineEmits<{ "update:scrollPosition": [position: MessageScrollerPosition] }>()
provideMessageScroller(props, position => emit("update:scrollPosition", position))
</script>

<template>
  <slot />
</template>
