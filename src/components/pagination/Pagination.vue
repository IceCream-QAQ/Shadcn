<script setup lang="ts">
import type { PaginationRootEmits, PaginationRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationRoot, useForwardPropsEmits } from "reka-ui"
import PaginationContent from "./PaginationContent.vue"
import PaginationEllipsis from "./PaginationEllipsis.vue"
import PaginationItem from "./PaginationItem.vue"
import PaginationNext from "./PaginationNext.vue"
import PaginationPrevious from "./PaginationPrevious.vue"

defineOptions({ name: "SPagination" })

const props = defineProps<PaginationRootProps & {
  class?: HTMLAttributes["class"]
}>()
const emits = defineEmits<PaginationRootEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <PaginationRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="pagination"
    v-bind="forwarded"
    :class="cn('sv:mx-auto sv:flex sv:w-full sv:justify-center', props.class)"
  >
    <slot v-bind="slotProps">
      <PaginationContent v-slot="{ items }">
        <PaginationPrevious>
          <template v-if="$slots.prev" #default><slot name="prev" v-bind="slotProps" /></template>
        </PaginationPrevious>
        <template v-for="(item, index) in items" :key="item.type === 'page' ? item.value : 'ellipsis-' + index">
          <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === slotProps.page">
            <slot name="page" :page="item.value" :active="item.value === slotProps.page">{{ item.value }}</slot>
          </PaginationItem>
          <PaginationEllipsis v-else :index="index" />
        </template>
        <PaginationNext>
          <template v-if="$slots.next" #default><slot name="next" v-bind="slotProps" /></template>
        </PaginationNext>
      </PaginationContent>
    </slot>
  </PaginationRoot>
</template>
