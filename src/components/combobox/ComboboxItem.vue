<script setup lang="ts">
import type { ComboboxItemEmits, ComboboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { computed } from "vue"
import { OptionValue } from "../select/values.js"
import { cn } from "../../lib/cn.js"
import { ComboboxItem, useForwardProps } from "reka-ui"

defineOptions({ name: "SComboboxItem" })

const props = defineProps<ComboboxItemProps<any> & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<ComboboxItemEmits<any>>()

const delegatedProps = reactiveOmit(props, "class", "value")
const boxed = computed(() => new OptionValue(props.value))

const forwarded = useForwardProps(delegatedProps)
function select(event: ComboboxItemEmits<any>["select"][0]) {
  if (event.detail.value instanceof OptionValue) event.detail.value = event.detail.value.value
  emits("select", event)
}
</script>

<template>
  <ComboboxItem
    data-sv-ui
    data-slot="combobox-item"
    v-bind="forwarded" :value="boxed" @select="select"
    :class="cn(`sv:data-[highlighted]:bg-accent sv:data-[highlighted]:text-accent-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`, props.class)"
  >
    <slot />
  </ComboboxItem>
</template>
