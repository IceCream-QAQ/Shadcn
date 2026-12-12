<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { Loader2Icon } from "@lucide/vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSpinner" })

const props = defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
}>()
const { messages } = useComponentLocale(() => props.locale)
</script>

<template>
  <Loader2Icon
    data-sv-ui
    role="status"
    :aria-label="messages.loading"
    :class="cn('sv:size-4 sv:animate-spin', props.class)"
  />
</template>
