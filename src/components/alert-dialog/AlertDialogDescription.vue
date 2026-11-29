<script setup lang="ts">
import type { AlertDialogDescriptionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  AlertDialogDescription,
} from "reka-ui"

defineOptions({ name: "SAlertDialogDescription" })

const props = defineProps<AlertDialogDescriptionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AlertDialogDescription
    data-sv-ui
    data-slot="alert-dialog-description"
    v-bind="delegatedProps"
    :class="cn('sv:text-muted-foreground sv:text-sm', props.class)"
  >
    <slot />
  </AlertDialogDescription>
</template>
