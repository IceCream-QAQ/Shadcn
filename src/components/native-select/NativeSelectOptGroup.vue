<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SNativeSelectOptGroup" })

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <optgroup data-sv-ui data-slot="native-select-optgroup" :class="cn('sv:bg-popover sv:text-popover-foreground', props.class)">
    <slot />
  </optgroup>
</template>
