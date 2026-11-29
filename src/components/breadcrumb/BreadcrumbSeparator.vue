<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SBreadcrumbSeparator" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-sv-ui
    data-slot="breadcrumb-separator"
    role="presentation"
    aria-hidden="true"
    :class="cn('sv:[&>svg]:size-3.5', props.class)"
  >
    <slot>
      <ChevronRight />
    </slot>
  </li>
</template>
