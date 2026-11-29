<script setup lang="ts">
import type { DropdownMenuSubContentEmits, DropdownMenuSubContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DropdownMenuSubContent,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SDropdownMenuSubContent" })

const props = defineProps<DropdownMenuSubContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<DropdownMenuSubContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DropdownMenuSubContent
    data-sv-ui
    data-slot="dropdown-menu-sub-content"
    v-bind="forwarded"
    :class="cn('sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:z-50 sv:min-w-[8rem] sv:max-w-(--reka-dropdown-menu-content-available-width) sv:origin-(--reka-dropdown-menu-content-transform-origin) sv:overflow-hidden sv:rounded-md sv:border sv:p-1 sv:shadow-lg', props.class)"
  >
    <slot />
  </DropdownMenuSubContent>
</template>
