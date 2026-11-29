<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SBreadcrumbItem" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-sv-ui
    data-slot="breadcrumb-item"
    :class="cn('sv:inline-flex sv:items-center sv:gap-1.5', props.class)"
  >
    <slot />
  </li>
</template>
