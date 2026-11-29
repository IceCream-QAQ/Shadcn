<script setup lang="ts">
import type { SelectSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SelectSeparator } from "reka-ui"

defineOptions({ name: "SSelectSeparator" })

const props = defineProps<SelectSeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <SelectSeparator
    data-sv-ui
    data-slot="select-separator"
    v-bind="delegatedProps"
    :class="cn('sv:bg-border sv:pointer-events-none sv:-mx-1 sv:my-1 sv:h-px', props.class)"
  />
</template>
