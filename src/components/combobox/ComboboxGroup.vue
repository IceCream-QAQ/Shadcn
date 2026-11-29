<script setup lang="ts">
import type { ComboboxGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ComboboxGroup, ComboboxLabel } from "reka-ui"

defineOptions({ name: "SComboboxGroup" })

const props = defineProps<ComboboxGroupProps & {
  class?: HTMLAttributes["class"]
  heading?: string
}>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <ComboboxGroup
    data-sv-ui
    data-slot="combobox-group"
    v-bind="delegatedProps"
    :class="cn('sv:overflow-hidden sv:p-1 sv:text-foreground', props.class)"
  >
    <ComboboxLabel data-sv-ui v-if="heading" class="sv:px-2 sv:py-1.5 sv:text-xs sv:font-medium sv:text-muted-foreground">
      {{ heading }}
    </ComboboxLabel>
    <slot />
  </ComboboxGroup>
</template>
