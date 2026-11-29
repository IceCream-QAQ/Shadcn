<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCard" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="card"
    :class="
      cn(
        'sv:bg-card sv:text-card-foreground sv:flex sv:flex-col sv:gap-6 sv:rounded-xl sv:border sv:py-6 sv:shadow-sm',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
