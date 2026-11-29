<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SCardAction" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="card-action"
    :class="cn('sv:col-start-2 sv:row-span-2 sv:row-start-1 sv:self-start sv:justify-self-end', props.class)"
  >
    <slot />
  </div>
</template>
