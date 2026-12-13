<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { PaginationRootEmits, PaginationRootProps } from "reka-ui"
import { computed, nextTick, useId, watch, type HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationRoot as RekaPaginationRoot, Slot, useForwardProps } from "reka-ui"
import { useControllableState } from "../../lib/controllable.js"
import NativeSelect from "../native-select/NativeSelect.vue"
import PaginationContent from "./PaginationContent.vue"
import PaginationEllipsis from "./PaginationEllipsis.vue"
import PaginationItem from "./PaginationItem.vue"
import PaginationFirst from "./PaginationFirst.vue"
import PaginationLast from "./PaginationLast.vue"
import PaginationNext from "./PaginationNext.vue"
import PaginationPrevious from "./PaginationPrevious.vue"

defineOptions({ name: "SPagination", inheritAttrs: false })

const props = defineProps<Omit<PaginationRootProps, "itemsPerPage"> & /* @vue-ignore */ Pick<HTMLAttributes, "aria-label"> & {
  locale?: LocaleValue
  itemsPerPage?: number
  defaultItemsPerPage?: number
  pageSizes?: readonly number[]
  pageSizeLabel?: string
  showTotal?: boolean
  showFirstLast?: boolean
  class?: HTMLAttributes["class"]
}>()
const { messages, formatNumber } = useComponentLocale(() => props.locale)
const PaginationRoot = useLocaleRoot(RekaPaginationRoot)
const emits = defineEmits<PaginationRootEmits & { "update:itemsPerPage": [size: number] }>()

const forwarded = useForwardProps(reactiveOmit(props, "locale", "class", "showFirstLast", "itemsPerPage", "defaultItemsPerPage", "pageSizes", "pageSizeLabel", "showTotal", "page", "defaultPage"))
const size = useControllableState(() => props.itemsPerPage, () => props.defaultItemsPerPage ?? 10, value => emits("update:itemsPerPage", value))
const page = useControllableState(() => props.page, () => props.defaultPage ?? 1, value => emits("update:page", value))
const sizes = computed(() => [...new Set([...(props.pageSizes ?? []), size.value])].filter(n => Number.isInteger(n) && n > 0))
const sizeId = "sv-page-size-" + useId()
let request: { size: number; page: number } | undefined
let resetting = false
function changeSize(value: unknown) {
  if (props.disabled || typeof value !== "number" || value === size.value) return
  request = { size: value, page: page.value }
  size.value = value
}
watch(size, current => {
  const accepted = request?.size === current && request.page === page.value
  request = undefined
  if (!accepted || page.value === 1) return
  // Give the owner one page request for a size edit, including when Reka also clamps this page.
  resetting = true
  page.value = 1
  nextTick(() => { resetting = false })
})
</script>

<template>
  <PaginationRoot
    data-sv-ui
    v-slot="slotProps"
    data-slot="pagination"
    v-bind="{ ...forwarded, ...$attrs }" :page="page" :items-per-page="size" @update:page="value => { if (!resetting) page = value }"
    :class="cn('sv:mx-auto sv:flex sv:w-full sv:justify-center', props.class)"
  >
    <component :is="showTotal || $slots.total || pageSizes?.length ? 'div' : Slot"
      v-bind="showTotal || $slots.total || pageSizes?.length ? { 'data-sv-ui': '', 'data-slot': 'pagination-layout', class: 'sv:flex sv:flex-wrap sv:items-center sv:justify-center sv:gap-3' } : {}">
    <span v-if="showTotal || $slots.total" data-sv-ui data-slot="pagination-total" class="sv:text-sm sv:whitespace-nowrap sv:text-muted-foreground">
      <slot name="total" :total="total ?? 0" :page="slotProps.page" :items-per-page="size">{{ messages.total(formatNumber(total ?? 0)) }}</slot>
    </span>
    <div v-if="pageSizes?.length" class="sv:inline-flex sv:items-center sv:gap-2 sv:text-sm">
      <label :for="sizeId">{{ pageSizeLabel ?? messages.itemsPerPage }}</label>
      <NativeSelect :id="sizeId" :model-value="size" :disabled="disabled" :options="sizes.map(n => ({ value: n, label: formatNumber(n) }))" @update:model-value="changeSize" />
    </div>
    <PaginationContent v-slot="{ items }">
      <PaginationFirst v-if="showFirstLast || $slots.first"><template v-if="$slots.first" #default><slot name="first" v-bind="slotProps" /></template></PaginationFirst>
      <PaginationPrevious>
        <template v-if="$slots.prev" #default><slot name="prev" v-bind="slotProps" /></template>
      </PaginationPrevious>
      <template v-for="(item, index) in items" :key="item.type === 'page' ? item.value : 'ellipsis-' + index">
        <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === slotProps.page">
          <slot name="page" :page="item.value" :active="item.value === slotProps.page">{{ formatNumber(item.value) }}</slot>
        </PaginationItem>
        <PaginationEllipsis v-else :index="index"><template v-if="$slots.ellipsis" #default><slot name="ellipsis" :index="index" /></template></PaginationEllipsis>
      </template>
      <PaginationNext>
        <template v-if="$slots.next" #default><slot name="next" v-bind="slotProps" /></template>
      </PaginationNext>
      <PaginationLast v-if="showFirstLast || $slots.last"><template v-if="$slots.last" #default><slot name="last" v-bind="slotProps" /></template></PaginationLast>
    </PaginationContent>
    </component>
  </PaginationRoot>
</template>
