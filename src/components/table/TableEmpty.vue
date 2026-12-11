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
      style="padding-inline: 0"
      :class="
        cn(
          'sv:p-0 sv:align-middle sv:text-sm sv:text-foreground',
          props.class,
        )
      "
      v-bind="delegatedProps"
    >
      <div data-sv-ui data-slot="table-empty" class="sv:sticky sv:inset-s-0 sv:flex sv:w-[min(100%,100cqi)] sv:items-center sv:justify-center sv:px-4 sv:py-10 sv:whitespace-normal sv:text-center">
        <slot />
      </div>
    </TableCell>
  </TableRow>
</template>
