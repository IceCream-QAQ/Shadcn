<script setup lang="ts">
import type { DialogOverlayProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { DialogOverlay } from "reka-ui"

defineOptions({ name: "SDialogOverlay" })

const props = defineProps<DialogOverlayProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <DialogOverlay
    data-sv-ui
    data-slot="dialog-overlay"
    v-bind="delegatedProps"
    :class="cn('sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:fixed sv:inset-0 sv:z-50 sv:bg-black/80', props.class)"
  >
    <slot />
  </DialogOverlay>
</template>
