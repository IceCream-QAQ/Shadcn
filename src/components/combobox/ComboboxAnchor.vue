<script setup lang="ts">
import type { ComboboxAnchorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxAnchor, useForwardProps } from "reka-ui"

defineOptions({ name: "SComboboxAnchor" })

const props = defineProps<ComboboxAnchorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxAnchor
    data-sv-ui
    data-slot="combobox-anchor"
    v-bind="forwarded"
    :class="cn('sv:w-[200px]', props.class)"
  >
    <slot />
  </ComboboxAnchor>
</template>
