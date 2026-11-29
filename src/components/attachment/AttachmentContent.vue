<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAttachmentContent" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="attachment-content"
    :class="cn(
      'sv:leading-tight sv:group-data-[orientation=vertical]/attachment:px-1 sv:max-w-full sv:min-w-0 sv:flex-1',
      props.class,
    )"
    v-bind="props"
  >
    <slot />
  </div>
</template>
