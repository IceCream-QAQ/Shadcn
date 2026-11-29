<script setup lang="ts">
import type { DropdownMenuSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DropdownMenuSeparator,
} from "reka-ui"

defineOptions({ name: "SDropdownMenuSeparator" })

const props = defineProps<DropdownMenuSeparatorProps & {
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DropdownMenuSeparator
    data-sv-ui
    data-slot="dropdown-menu-separator"
    v-bind="delegatedProps"
    :class="cn('sv:bg-border sv:-mx-1 sv:my-1 sv:h-px', props.class)"
  />
</template>
