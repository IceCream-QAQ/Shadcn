<script setup lang="ts">
import type { PaginationRootEmits, PaginationRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationRoot, useForwardPropsEmits } from "reka-ui"
import PaginationContent from "./PaginationContent.vue"
import PaginationEllipsis from "./PaginationEllipsis.vue"
import PaginationItem from "./PaginationItem.vue"
import PaginationFirst from "./PaginationFirst.vue"
import PaginationLast from "./PaginationLast.vue"
import PaginationNext from "./PaginationNext.vue"
import PaginationPrevious from "./PaginationPrevious.vue"

defineOptions({ name: "SPagination" })

const props = defineProps<PaginationRootProps & {
  showFirstLast?: boolean
  class?: HTMLAttributes["class"]
}>()
const emits = defineEmits<PaginationRootEmits>()

const delegatedProps = reactiveOmit(props, "class", "showFirstLast")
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
    <PaginationContent v-slot="{ items }">
      <PaginationFirst v-if="showFirstLast || $slots.first"><template v-if="$slots.first" #default><slot name="first" v-bind="slotProps" /></template></PaginationFirst>
      <PaginationPrevious>
        <template v-if="$slots.prev" #default><slot name="prev" v-bind="slotProps" /></template>
      </PaginationPrevious>
      <template v-for="(item, index) in items" :key="item.type === 'page' ? item.value : 'ellipsis-' + index">
        <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === slotProps.page">
          <slot name="page" :page="item.value" :active="item.value === slotProps.page">{{ item.value }}</slot>
        </PaginationItem>
        <PaginationEllipsis v-else :index="index"><template v-if="$slots.ellipsis" #default><slot name="ellipsis" :index="index" /></template></PaginationEllipsis>
      </template>
      <PaginationNext>
        <template v-if="$slots.next" #default><slot name="next" v-bind="slotProps" /></template>
      </PaginationNext>
      <PaginationLast v-if="showFirstLast || $slots.last"><template v-if="$slots.last" #default><slot name="last" v-bind="slotProps" /></template></PaginationLast>
    </PaginationContent>
  </PaginationRoot>
</template>
