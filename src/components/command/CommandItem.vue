<script setup lang="ts">
import type { ListboxItemEmits, ListboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit, useCurrentElement, useMutationObserver } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxItem, useForwardPropsEmits, useId } from "reka-ui"
import { computed, onMounted, onUnmounted, ref, useSlots, watchEffect } from "vue"
import { useCommand, useCommandGroup } from "./index.js"

import { createDisplayRenderer, displayText, DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"
import CommandShortcut from "./CommandShortcut.vue"
import { Check } from "@lucide/vue"

defineOptions({ name: "SCommandItem" })

const props = defineProps<ListboxItemProps & { class?: HTMLAttributes["class"]; textValue?: string; label?: DisplayAble; shortcut?: DisplayAble }>()
const emits = defineEmits<ListboxItemEmits>()

const delegatedProps = reactiveOmit(props, "class", "textValue", "label", "shortcut")

const forwarded = useForwardPropsEmits(delegatedProps, emits)

const id = useId()
const { filterState, allItems, allGroups } = useCommand()
const groupContext = useCommandGroup(null)

const isRender = computed(() => {
  if (!filterState.search) {
    return true
  }
  else {
    const filteredCurrentItem = filterState.filtered.items.get(id)
    // If the filtered items is undefined means not in the all times map yet
    // Do the first render to add into the map
    if (filteredCurrentItem === undefined) {
      return true
    }

    // Check with filter
    return filteredCurrentItem > 0
  }
})

const itemRef = ref()
const currentElement = useCurrentElement(itemRef)
const slots = useSlots()
const display = createDisplayRenderer()
const Label = () => display.render(props.label ?? String(props.value ?? ""))
const domLabel = ref("")
function readLabel() {
  const element = currentElement.value
  if (element instanceof HTMLElement) domLabel.value = element.querySelector("[data-command-label]")?.textContent ?? ""
}
useMutationObserver(currentElement, readLabel, { subtree: true, childList: true, characterData: true })
onMounted(() => {
  readLabel()
  watchEffect(() => {
    const text = !slots.label && !slots.default && props.label != null ? displayText(display.resolved(props.label)) : ""
    allItems.value.set(id, props.textValue ?? (text || domLabel.value || String(props.value ?? "")))
  })

  const groupId = groupContext?.id
  if (groupId) {
    if (!allGroups.value.has(groupId)) {
      allGroups.value.set(groupId, new Set([id]))
    }
    else {
      allGroups.value.get(groupId)?.add(id)
    }
  }
})
onUnmounted(() => {
  allItems.value.delete(id)
  filterState.filtered.items.delete(id)
  if (groupContext?.id) allGroups.value.get(groupContext.id)?.delete(id)
})
</script>

<template>
  <ListboxItem
    v-slot="{ selected }"
    data-sv-ui
    v-if="isRender"
    v-bind="forwarded"
    :id="id"
    :disabled="disabled || groupContext?.disabled"
    ref="itemRef"
    data-slot="command-item"
    :class="cn(`sv:data-[highlighted]:bg-accent sv:data-[highlighted]:text-accent-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:px-2 sv:py-1.5 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`, props.class)"
    @select="() => {
      filterState.search = ''
    }"
  >
    <span data-command-label><slot name="label"><slot><Label /></slot></slot></span>
    <Check v-if="selected" data-slot="command-item-indicator" aria-hidden="true" class="sv:ms-auto sv:size-4 sv:shrink-0" />
    <CommandShortcut v-if="shortcut != null || $slots.shortcut" :class="selected ? 'sv:ml-0' : undefined"><slot name="shortcut"><DisplayContent :value="shortcut" /></slot></CommandShortcut>
  </ListboxItem>
</template>
