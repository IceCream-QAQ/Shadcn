<script setup lang="ts">
import type { SeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Separator } from "../separator/index.js"

defineOptions({ name: "SButtonGroupSeparator" })

const props = withDefaults(defineProps<SeparatorProps & { class?: HTMLAttributes["class"] }>(), {
  orientation: "vertical",
})
const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Separator
    data-sv-ui
    data-slot="button-group-separator"
    v-bind="delegatedProps"
    :orientation="props.orientation"
    :class="cn(
      'sv:bg-input sv:relative sv:!m-0 sv:self-stretch sv:data-[orientation=vertical]:h-auto',
      props.class,
    )"
  />
</template>
