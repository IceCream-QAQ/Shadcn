<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { ToastCloseProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { X } from "@lucide/vue"
import { ToastClose } from "reka-ui"
import { cn } from "../../lib/cn.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SToastClose" })

const props = defineProps<ToastCloseProps & {
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ToastClose :aria-label="messages.closeNotification" data-sv-ui v-bind="delegatedProps" :class="cn('sv:absolute sv:right-1 sv:top-1 sv:rounded-md sv:p-1 sv:text-foreground/50 sv:opacity-0 sv:transition-opacity sv:hover:text-foreground sv:focus:opacity-100 sv:focus:outline-none sv:focus:ring-1 sv:group-hover:opacity-100 sv:group-[.sv-destructive]:text-red-300 sv:group-[.sv-destructive]:hover:text-red-50 sv:group-[.sv-destructive]:focus:ring-red-400 sv:group-[.sv-destructive]:focus:ring-offset-red-600', props.class)">
    <X data-sv-ui class="sv:h-4 sv:w-4" />
  </ToastClose>
</template>
