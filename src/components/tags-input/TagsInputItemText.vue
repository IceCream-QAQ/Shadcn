<script setup lang="ts">
import type { TagsInputItemTextProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputItemText, useForwardProps } from "reka-ui"

defineOptions({ name: "STagsInputItemText" })

const props = defineProps<TagsInputItemTextProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputItemText data-sv-ui v-bind="forwardedProps" :class="cn('sv:py-0.5 sv:px-2 sv:text-sm sv:rounded sv:bg-transparent', props.class)">
    <slot />
  </TagsInputItemText>
</template>
