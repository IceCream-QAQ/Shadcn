<script setup lang="ts">
import type { TagsInputRootEmits, TagsInputRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputRoot, useForwardPropsEmits } from "reka-ui"

defineOptions({ name: "STagsInput" })

const props = defineProps<TagsInputRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<TagsInputRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TagsInputRoot
    data-sv-ui
    v-slot="slotProps" v-bind="forwarded" :class="cn(
      'sv:flex sv:flex-wrap sv:gap-2 sv:items-center sv:rounded-md sv:border sv:border-input sv:bg-background sv:px-2 sv:py-1 sv:text-sm sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none',
      'sv:focus-within:border-ring sv:focus-within:ring-ring/50 sv:focus-within:ring-3',
      'sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive',
      props.class)"
  >
    <slot v-bind="slotProps" />
  </TagsInputRoot>
</template>
