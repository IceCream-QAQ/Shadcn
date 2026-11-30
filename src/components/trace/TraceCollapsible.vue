<script setup lang="ts">
import type { CollapsibleRootEmits, CollapsibleRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useForwardPropsEmits } from "reka-ui"
import { CollapsibleRoot as Collapsible } from "reka-ui"

defineOptions({ name: "STraceCollapsible" })

const props = defineProps<CollapsibleRootProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<CollapsibleRootEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <Collapsible
    data-sv-ui
    v-slot="slotProps"
    data-slot="trace-collapsible"
    v-bind="forwarded"
    :class="cn('sv:flex sv:w-full sv:min-w-0 sv:flex-col', props.class)"
  >
    <slot v-bind="slotProps" />
  </Collapsible>
</template>
