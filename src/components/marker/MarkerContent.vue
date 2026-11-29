<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SMarkerContent" })

interface Props {
  class?: HTMLAttributes["class"]
}

const props = defineProps<Props>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="marker-content"
    :class="cn('sv:group-data-[variant=separator]/marker:flex-none sv:group-data-[variant=separator]/marker:text-center sv:*:[a]:hover:text-foreground sv:*:[a]:underline sv:*:[a]:underline-offset-3 sv:min-w-0 sv:wrap-break-word', props.class)"
  >
    <slot />
  </span>
</template>
