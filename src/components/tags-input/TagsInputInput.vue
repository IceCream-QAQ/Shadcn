<script setup lang="ts">
import type { TagsInputInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputInput, useForwardProps } from "reka-ui"

defineOptions({ name: "STagsInputInput" })

const props = defineProps<TagsInputInputProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputInput data-sv-ui v-bind="forwardedProps" :class="cn('sv:text-sm sv:min-h-5 sv:focus:outline-none sv:flex-1 sv:bg-transparent sv:px-1', props.class)" />
</template>
