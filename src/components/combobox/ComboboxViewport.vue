<script setup lang="ts">
import type { ComboboxViewportProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxViewport, useForwardProps } from "reka-ui"

defineOptions({ name: "SComboboxViewport" })

const props = defineProps<ComboboxViewportProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxViewport
    data-sv-ui
    data-slot="combobox-viewport"
    v-bind="forwarded"
    :class="cn('sv:max-h-[300px] sv:scroll-py-1 sv:overflow-x-hidden sv:overflow-y-auto', props.class)"
  >
    <slot />
  </ComboboxViewport>
</template>
