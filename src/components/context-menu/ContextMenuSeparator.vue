<script setup lang="ts">
import type { ContextMenuSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ContextMenuSeparator,
} from "reka-ui"

defineOptions({ name: "SContextMenuSeparator" })

const props = defineProps<ContextMenuSeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ContextMenuSeparator
    data-sv-ui
    data-slot="context-menu-separator"
    v-bind="delegatedProps"
    :class="cn('sv:bg-border sv:-mx-1 sv:my-1 sv:h-px', props.class)"
  />
</template>
