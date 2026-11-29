<script setup lang="ts">
import type { DialogDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { DialogDescription, useForwardProps } from "reka-ui"

defineOptions({ name: "SDialogDescription" })

const props = defineProps<DialogDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <DialogDescription
    data-sv-ui
    data-slot="dialog-description"
    v-bind="forwardedProps"
    :class="cn('sv:text-muted-foreground sv:text-sm', props.class)"
  >
    <slot />
  </DialogDescription>
</template>
