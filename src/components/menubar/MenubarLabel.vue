<script setup lang="ts">
import type { MenubarLabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { MenubarLabel } from "reka-ui"

defineOptions({ name: "SMenubarLabel" })

const props = defineProps<MenubarLabelProps & { class?: HTMLAttributes["class"], inset?: boolean }>()
const delegatedProps = reactiveOmit(props, "class", "inset")
</script>

<template>
  <MenubarLabel
    data-sv-ui
    :data-inset="inset ? '' : undefined"
    v-bind="delegatedProps"
    :class="cn('sv:px-2 sv:py-1.5 sv:text-sm sv:font-medium sv:data-[inset]:pl-8', props.class)"
  >
    <slot />
  </MenubarLabel>
</template>
