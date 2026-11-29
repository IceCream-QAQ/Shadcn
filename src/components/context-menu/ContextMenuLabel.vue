<script setup lang="ts">
import type { ContextMenuLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ContextMenuLabel } from "reka-ui"

defineOptions({ name: "SContextMenuLabel" })

const props = defineProps<ContextMenuLabelProps & { class?: HTMLAttributes["class"], inset?: boolean }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ContextMenuLabel
    data-sv-ui
    data-slot="context-menu-label"
    :data-inset="inset ? '' : undefined"
    v-bind="delegatedProps"
    :class="cn('sv:text-foreground sv:px-2 sv:py-1.5 sv:text-sm sv:font-medium sv:data-[inset]:pl-8', props.class)"
  >
    <slot />
  </ContextMenuLabel>
</template>
