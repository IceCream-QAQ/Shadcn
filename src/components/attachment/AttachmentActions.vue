<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SAttachmentActions" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="attachment-actions"
    :class="cn(
      'sv:group-data-[orientation=vertical]/attachment:absolute sv:group-data-[orientation=vertical]/attachment:top-3 sv:group-data-[orientation=vertical]/attachment:right-3 sv:relative sv:z-20 sv:group-data-[orientation=vertical]/attachment:gap-1 sv:flex sv:shrink-0 sv:items-center',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
