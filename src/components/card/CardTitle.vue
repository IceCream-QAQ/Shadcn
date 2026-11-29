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
    :class="cn('sv:leading-none sv:font-semibold', props.class)"
  >
    <slot />
  </h3>
</template>
