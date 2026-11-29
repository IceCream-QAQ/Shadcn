<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SNativeSelectOption" })

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <option data-sv-ui data-slot="native-select-option" :class="cn('sv:bg-popover sv:text-popover-foreground', props.class)">
    <slot />
  </option>
</template>
