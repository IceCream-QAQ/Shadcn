<script setup lang="ts">
import type { SelectLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { SelectLabel } from "reka-ui"

defineOptions({ name: "SSelectLabel" })

const props = defineProps<SelectLabelProps & { class?: HTMLAttributes["class"] }>()
</script>

<template>
  <SelectLabel
    data-sv-ui
    data-slot="select-label"
    :class="cn('sv:text-muted-foreground sv:px-2 sv:py-1.5 sv:text-xs', props.class)"
  >
    <slot />
  </SelectLabel>
</template>
