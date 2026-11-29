<script setup lang="ts">
import type { ToastViewportProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { ToastViewport } from "reka-ui"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SToastViewport" })

const props = defineProps<ToastViewportProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ToastViewport data-sv-ui v-bind="delegatedProps" :class="cn('sv:fixed sv:top-0 sv:z-[100] sv:flex sv:max-h-screen sv:w-full sv:flex-col-reverse sv:p-4 sv:sm:bottom-0 sv:sm:right-0 sv:sm:top-auto sv:sm:flex-col sv:md:max-w-[420px]', props.class)" />
</template>
