<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAttachmentDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="attachment-description"
    :class="cn(
      'sv:mt-0.5 sv:text-xs sv:block sv:min-w-0 sv:truncate sv:text-muted-foreground sv:group-data-[state=error]/attachment:text-destructive/80',
      'sv:max-w-full',
      props.class,
    )"
  >
    <slot />
  </span>
</template>
