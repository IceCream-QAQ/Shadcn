<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldLegend" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  variant?: "legend" | "label"
}>()
</script>

<template>
  <legend
    data-sv-ui
    data-slot="field-legend"
    :data-variant="variant"
    :class="cn(
      'sv:mb-3 sv:font-medium',
      'sv:data-[variant=legend]:text-base',
      'sv:data-[variant=label]:text-sm',
      props.class,
    )"
  >
    <slot />
  </legend>
</template>
