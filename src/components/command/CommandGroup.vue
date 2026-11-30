<script setup lang="ts">
import type { ListboxGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxGroup, ListboxGroupLabel, useId } from "reka-ui"
import { computed, onMounted, onUnmounted } from "vue"
import { provideCommandGroupContext, useCommand } from "./index.js"

import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import CommandSeparator from "./CommandSeparator.vue"
import CommandItem from "./CommandItem.vue"

defineOptions({ name: "SCommandGroup", inheritAttrs: false })

const props = defineProps<ListboxGroupProps & {
  class?: HTMLAttributes["class"]
  label?: DisplayAble
  heading?: string
  separator?: boolean
  disabled?: boolean
}>()

defineSlots<{ label?(): any; default?(): any }>()

const delegatedProps = reactiveOmit(props, "class", "heading", "label", "separator", "disabled")

const { allGroups, filterState } = useCommand()
const id = useId()

const isRender = computed(() => !filterState.search ? true : filterState.filtered.groups.has(id))

provideCommandGroupContext({ id, get disabled() { return props.disabled } })
onMounted(() => {
  if (!allGroups.value.has(id))
    allGroups.value.set(id, new Set())
})
onUnmounted(() => {
  allGroups.value.delete(id)
})
</script>

<template>
  <CommandSeparator v-if="separator && isRender" />
  <ListboxGroup
    data-sv-ui
    v-bind="{ ...$attrs, ...delegatedProps }"
    :id="id"
    :aria-disabled="disabled || undefined"
    data-slot="command-group"
    :class="cn('sv:text-foreground sv:overflow-hidden sv:p-1', props.class)"
    :hidden="isRender ? undefined : true"
  >
    <ListboxGroupLabel data-sv-ui v-if="heading || label != null || $slots.label" data-slot="command-group-heading" class="sv:px-2 sv:py-1.5 sv:text-xs sv:font-medium sv:text-muted-foreground">
      <slot name="label"><DisplayContent :value="label ?? heading" /></slot>
    </ListboxGroupLabel>
    <RenderNodes :nodes="declarationNodes($slots.default?.(), [CommandItem])" />
  </ListboxGroup>
</template>
