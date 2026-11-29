<script setup lang="ts">
import type { ComboboxItemIndicatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxItemIndicator, useForwardProps } from "reka-ui"

defineOptions({ name: "SComboboxItemIndicator" })

const props = defineProps<ComboboxItemIndicatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxItemIndicator
    data-sv-ui
    data-slot="combobox-item-indicator"
    v-bind="forwarded"
    :class="cn('sv:ml-auto', props.class)"
  >
    <slot />
  </ComboboxItemIndicator>
</template>
