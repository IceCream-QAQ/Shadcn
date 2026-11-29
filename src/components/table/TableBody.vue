<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STableBody" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <tbody
    data-sv-ui
    data-slot="table-body"
    :class="cn('sv:[&_tr:last-child]:border-0', props.class)"
  >
    <slot />
  </tbody>
</template>
