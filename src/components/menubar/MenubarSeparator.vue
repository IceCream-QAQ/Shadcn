<script setup lang="ts">
import type { MenubarSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { MenubarSeparator, useForwardProps } from "reka-ui"

defineOptions({ name: "SMenubarSeparator" })

const props = defineProps<MenubarSeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <MenubarSeparator
    data-sv-ui
    data-slot="menubar-separator"
    :class=" cn('sv:bg-border sv:-mx-1 sv:my-1 sv:h-px', props.class)"
    v-bind="forwardedProps"
  />
</template>
