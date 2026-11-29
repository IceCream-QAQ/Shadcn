<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import TableCell from "./TableCell.vue"
import TableRow from "./TableRow.vue"

defineOptions({ name: "STableEmpty" })

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  colspan?: number
}>(), {
  colspan: 1,
})

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <TableRow>
    <TableCell
      data-sv-ui
      :class="
        cn(
          'sv:p-4 sv:whitespace-nowrap sv:align-middle sv:text-sm sv:text-foreground',
          props.class,
        )
      "
      v-bind="delegatedProps"
    >
      <div data-sv-ui class="sv:flex sv:items-center sv:justify-center sv:py-10">
        <slot />
      </div>
    </TableCell>
  </TableRow>
</template>
