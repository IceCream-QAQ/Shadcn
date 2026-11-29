<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCardDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-sv-ui
    data-slot="card-description"
    :class="cn('sv:text-muted-foreground sv:text-sm', props.class)"
  >
    <slot />
  </p>
</template>
