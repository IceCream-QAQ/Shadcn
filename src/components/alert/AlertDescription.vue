<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAlertDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="alert-description"
    :class="cn('sv:text-muted-foreground sv:min-w-0 sv:text-sm sv:[&_p]:leading-relaxed', props.class)"
  >
    <slot />
  </div>
</template>
