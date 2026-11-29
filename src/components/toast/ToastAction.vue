<script setup lang="ts">
import type { ToastActionProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { ToastAction } from "reka-ui"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SToastAction" })

const props = defineProps<ToastActionProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ToastAction data-sv-ui v-bind="delegatedProps" :class="cn('sv:inline-flex sv:h-8 sv:shrink-0 sv:items-center sv:justify-center sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:text-sm sv:font-medium sv:transition-colors sv:hover:bg-secondary sv:focus:outline-none sv:focus:ring-1 sv:focus:ring-ring sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:group-[.sv-destructive]:border-muted/40 sv:group-[.sv-destructive]:hover:border-destructive/30 sv:group-[.sv-destructive]:hover:bg-destructive sv:group-[.sv-destructive]:hover:text-destructive-foreground sv:group-[.sv-destructive]:focus:ring-destructive', props.class)">
    <slot />
  </ToastAction>
</template>
