<script setup lang="ts">
import type { PaginationListProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationList } from "reka-ui"

defineOptions({ name: "SPaginationContent" })

const props = defineProps<PaginationListProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <PaginationList
    data-sv-ui
    v-slot="slotProps"
    data-slot="pagination-content"
    v-bind="delegatedProps"
    :class="cn('sv:flex sv:max-w-full sv:flex-wrap sv:items-center sv:justify-center sv:gap-1', props.class)"
  >
    <slot v-bind="slotProps" />
  </PaginationList>
</template>
