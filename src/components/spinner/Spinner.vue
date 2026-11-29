<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Loader2Icon } from "@lucide/vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSpinner" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Loader2Icon
    data-sv-ui
    role="status"
    aria-label="Loading"
    :class="cn('sv:size-4 sv:animate-spin', props.class)"
  />
</template>
