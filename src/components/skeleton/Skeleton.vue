<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SSkeleton" })

interface SkeletonProps {
  class?: HTMLAttributes["class"]
}

const props = defineProps<SkeletonProps>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="skeleton"
    :class="cn('sv:animate-pulse sv:rounded-md sv:bg-primary/10', props.class)"
  />
</template>
