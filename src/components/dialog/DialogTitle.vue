<script setup lang="ts">
import type { DialogTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { DialogTitle, useForwardProps } from "reka-ui"

defineOptions({ name: "SDialogTitle" })

const props = defineProps<DialogTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DialogTitle
    data-sv-ui
    data-slot="dialog-title"
    v-bind="forwardedProps"
    :class="cn('sv:text-lg sv:leading-none sv:font-semibold', props.class)"
  >
    <slot />
  </DialogTitle>
</template>
