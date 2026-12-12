<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { PaginationEllipsisProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { MoreHorizontal } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationEllipsis } from "reka-ui"

const { messages } = useComponentLocale()
defineOptions({ name: "SPaginationEllipsis" })

const props = defineProps<PaginationEllipsisProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <PaginationEllipsis
    data-sv-ui
    data-slot="pagination-ellipsis"
    v-bind="delegatedProps"
    :class="cn('sv:flex sv:size-9 sv:items-center sv:justify-center', props.class)"
  >
    <slot>
      <MoreHorizontal data-sv-ui class="sv:size-4" />
      <span data-sv-ui class="sv:sr-only">{{ messages.morePages }}</span>
    </slot>
  </PaginationEllipsis>
</template>
