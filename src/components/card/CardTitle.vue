<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCardTitle" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <h3
    data-sv-ui
    data-slot="card-title"
    :class="cn(
      'sv:text-[length:var(--sv-card-title-size,inherit)]/[var(--sv-card-title-leading,1)] sv:font-semibold',
      'sv:in-[[data-slot=card][data-size=sm]]:text-[length:var(--sv-card-title-small-size,inherit)]/[var(--sv-card-title-leading,1)]',
      props.class,
    )"
  >
    <slot />
  </h3>
</template>
