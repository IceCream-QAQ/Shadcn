<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SBreadcrumbList" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <ol
    data-sv-ui
    data-slot="breadcrumb-list"
    :class="cn('sv:text-muted-foreground sv:flex sv:flex-wrap sv:items-center sv:gap-1.5 sv:text-sm sv:break-words sv:sm:gap-2.5', props.class)"
  >
    <slot />
  </ol>
</template>
