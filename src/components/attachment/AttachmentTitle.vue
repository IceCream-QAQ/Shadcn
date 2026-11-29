<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAttachmentTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="attachment-title"
    :class="cn(
      'sv:font-medium sv:block sv:max-w-full sv:min-w-0 sv:truncate sv:group-data-[state=processing]/attachment:shimmer sv:group-data-[state=uploading]/attachment:shimmer',
      props.class,
    )"
  >
    <slot />
  </span>
</template>
