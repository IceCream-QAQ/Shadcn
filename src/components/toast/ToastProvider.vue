<script setup lang="ts">
import type { ToastProviderProps } from "reka-ui"
import { ToastProvider as RekaToastProvider } from "reka-ui"
import { useLocaleRoot } from "../../locale/primitive.js"

defineOptions({ name: "SToastProvider" })

const props = defineProps<ToastProviderProps>()
const ToastProvider = useLocaleRoot(RekaToastProvider)
</script>

<template>
  <ToastProvider v-bind="props">
    <slot />
  </ToastProvider>
</template>
