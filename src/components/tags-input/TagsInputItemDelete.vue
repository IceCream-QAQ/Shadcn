<script setup lang="ts">
import type { TagsInputItemDeleteProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputItemDelete, useForwardProps } from "reka-ui"

defineOptions({ name: "STagsInputItemDelete" })

const props = defineProps<TagsInputItemDeleteProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TagsInputItemDelete data-sv-ui v-bind="forwardedProps" :class="cn('sv:flex sv:rounded sv:bg-transparent sv:mr-1', props.class)">
    <slot>
      <X data-sv-ui class="sv:w-4 sv:h-4" />
    </slot>
  </TagsInputItemDelete>
</template>
