<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldContent" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="field-content"
    :class="cn(
      'sv:group/field-content sv:flex sv:flex-1 sv:flex-col sv:gap-1.5 sv:leading-snug',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
