<script setup lang="ts">
import type { TagsInputItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputItem, useForwardProps } from "reka-ui"

defineOptions({ name: "STagsInputItem" })

const props = defineProps<TagsInputItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputItem data-sv-ui v-bind="forwardedProps" :class="cn('sv:flex sv:h-5 sv:items-center sv:rounded-md sv:bg-secondary sv:data-[state=active]:ring-ring sv:data-[state=active]:ring-2 sv:data-[state=active]:ring-offset-2 sv:ring-offset-background', props.class)">
    <slot />
  </TagsInputItem>
</template>
