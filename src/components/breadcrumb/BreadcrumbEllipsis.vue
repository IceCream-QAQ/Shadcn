<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { MoreHorizontal } from "@lucide/vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SBreadcrumbEllipsis" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="breadcrumb-ellipsis"
    role="presentation"
    aria-hidden="true"
    :class="cn('sv:flex sv:size-9 sv:items-center sv:justify-center', props.class)"
  >
    <slot>
      <MoreHorizontal data-sv-ui class="sv:size-4" />
    </slot>
    <span data-sv-ui class="sv:sr-only">More</span>
  </span>
</template>
