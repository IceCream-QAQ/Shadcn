<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"

defineOptions({ name: "SAttachmentGroup" })

const props = defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
}>()
useComponentLocale(() => props.locale)
</script>

<template>
  <div
    data-sv-ui
    data-slot="attachment-group"
    :class="cn(
      'sv:gap-3 sv:scroll-px-1 sv:py-1 sv:flex sv:min-w-0 sv:scroll-fade-x sv:snap-x sv:snap-mandatory sv:scrollbar-none sv:overflow-x-auto sv:overscroll-x-contain sv:*:data-[slot=attachment]:flex-none sv:*:data-[slot=attachment]:snap-start',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
