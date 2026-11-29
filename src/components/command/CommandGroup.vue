<script setup lang="ts">
import type { ListboxGroupProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxGroup, ListboxGroupLabel, useId } from "reka-ui"
import { computed, onMounted, onUnmounted } from "vue"
import { provideCommandGroupContext, useCommand } from "./index.js"

defineOptions({ name: "SCommandGroup" })

const props = defineProps<ListboxGroupProps & {
  class?: HTMLAttributes["class"]
  heading?: string
}>()

const delegatedProps = reactiveOmit(props, "class")

const { allGroups, filterState } = useCommand()
const id = useId()

const isRender = computed(() => !filterState.search ? true : filterState.filtered.groups.has(id))

provideCommandGroupContext({ id })
onMounted(() => {
  if (!allGroups.value.has(id))
    allGroups.value.set(id, new Set())
})
onUnmounted(() => {
  allGroups.value.delete(id)
})
</script>

<template>
  <ListboxGroup
    data-sv-ui
    v-bind="delegatedProps"
    :id="id"
    data-slot="command-group"
    :class="cn('sv:text-foreground sv:overflow-hidden sv:p-1', props.class)"
    :hidden="isRender ? undefined : true"
  >
    <ListboxGroupLabel data-sv-ui v-if="heading" data-slot="command-group-heading" class="sv:px-2 sv:py-1.5 sv:text-xs sv:font-medium sv:text-muted-foreground">
      {{ heading }}
    </ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>
