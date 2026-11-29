<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <p
    data-sv-ui
    data-slot="field-description"
    :class="cn(
      'sv:text-muted-foreground sv:text-sm sv:leading-normal sv:font-normal sv:group-has-[[data-orientation=horizontal]]/field:text-balance',
      'sv:last:mt-0 sv:nth-last-2:-mt-1 sv:[[data-variant=legend]+&]:-mt-1.5',
      'sv:[&>a:hover]:text-primary sv:[&>a]:underline sv:[&>a]:underline-offset-4',
      props.class,
    )"
  >
    <slot />
  </p>
</template>
