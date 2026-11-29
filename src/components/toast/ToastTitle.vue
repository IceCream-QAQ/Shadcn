<script setup lang="ts">
import type { ToastTitleProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { ToastTitle } from "reka-ui"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SToastTitle" })

const props = defineProps<ToastTitleProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ToastTitle data-sv-ui v-bind="delegatedProps" :class="cn('sv:text-sm sv:font-semibold sv:[&+div]:text-xs', props.class)">
    <slot />
  </ToastTitle>
</template>
