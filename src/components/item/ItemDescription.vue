<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-sv-ui
    data-slot="item-description"
    :class="cn(
      'sv:text-muted-foreground sv:line-clamp-2 sv:text-sm sv:leading-normal sv:font-normal sv:text-balance',
      'sv:[&>a:hover]:text-primary sv:[&>a]:underline sv:[&>a]:underline-offset-4',
      props.class,
    )"
  >
    <slot />
  </p>
</template>
