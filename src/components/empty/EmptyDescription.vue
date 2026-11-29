<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SEmptyDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-sv-ui
    data-slot="empty-description"
    :class="cn(
      'sv:text-muted-foreground sv:[&>a:hover]:text-primary sv:text-sm/relaxed sv:[&>a]:underline sv:[&>a]:underline-offset-4',
      props.class,
    )"
  >
    <slot />
  </p>
</template>
