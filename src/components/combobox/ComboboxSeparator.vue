<script setup lang="ts">
import type { ComboboxSeparatorProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxSeparator } from "reka-ui"

defineOptions({ name: "SComboboxSeparator" })

const props = defineProps<ComboboxSeparatorProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxSeparator
    data-sv-ui
    data-slot="combobox-separator"
    v-bind="delegatedProps"
    :class="cn('sv:bg-border sv:-mx-1 sv:h-px', props.class)"
  >
    <slot />
  </ComboboxSeparator>
</template>
