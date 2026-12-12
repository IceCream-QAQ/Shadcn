<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { PaginationFirstProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "../button/index.js"
import { ChevronsLeftIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PaginationFirst, useForwardProps } from "reka-ui"
import { buttonVariants } from "../button/index.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SPaginationFirst" })

const props = withDefaults(defineProps<PaginationFirstProps & {
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}>(), {
  size: "default",
})

const delegatedProps = reactiveOmit(props, "class", "size")
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <PaginationFirst
    data-sv-ui
    data-slot="pagination-first"
    :class="cn(buttonVariants({ variant: 'ghost', size }), 'sv:gap-1 sv:px-2.5 sv:sm:pr-2.5', props.class)"
    v-bind="forwarded"
  >
    <slot>
      <ChevronsLeftIcon />
      <span data-sv-ui class="sv:hidden sv:sm:block">{{ messages.first }}</span>
    </slot>
  </PaginationFirst>
</template>
