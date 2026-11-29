<script lang="ts" setup>
import type { DrawerOverlayProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { DrawerOverlay } from "reka-ui"

defineOptions({ name: "SDrawerOverlay" })

const props = defineProps<DrawerOverlayProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DrawerOverlay
    data-sv-ui
    data-slot="drawer-overlay"
    v-bind="delegatedProps"
    :class="cn('sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:fixed sv:inset-0 sv:z-50 sv:bg-black/80 sv:duration-500', props.class)"
  />
</template>
