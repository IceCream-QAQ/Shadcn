<script setup lang="ts">
import type { ListboxFilterProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Search } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { ListboxFilter, useForwardProps } from "reka-ui"
import { useCommand } from "./index.js"
import { nextTick, onScopeDispose } from "vue"

defineOptions({
  name: "SCommandInput",
  inheritAttrs: false,
})

const props = defineProps<ListboxFilterProps & {
  class?: HTMLAttributes["class"]
  defaultValue?: string
}>()
const emit = defineEmits<{ "update:modelValue": [value: string] }>()

const delegatedProps = reactiveOmit(props, "class", "modelValue", "defaultValue")

const forwardedProps = useForwardProps(delegatedProps)

const { filterState, registerSearchInput } = useCommand()
onScopeDispose(registerSearchInput({ value: () => props.modelValue, initial: props.defaultValue, update: value => emit("update:modelValue", value) }))
function syncInput(event: Event) {
  if ((event as InputEvent).isComposing) return
  const input = event.target as HTMLInputElement
  nextTick(() => { if (input.value !== filterState.search) input.value = filterState.search })
}
</script>

<template>
  <div
    data-sv-ui
    data-slot="command-input-wrapper"
    class="sv:flex sv:h-9 sv:items-center sv:gap-2 sv:border-b sv:px-3"
  >
    <Search data-sv-ui class="sv:size-4 sv:shrink-0 sv:opacity-50" />
    <ListboxFilter
      data-sv-ui
      v-bind="{ ...forwardedProps, ...$attrs }"
      v-model="filterState.search"
      @input="syncInput"
      data-slot="command-input"
      auto-focus
      :class="cn('sv:placeholder:text-muted-foreground sv:flex sv:h-10 sv:w-full sv:rounded-md sv:bg-transparent sv:py-3 sv:text-sm sv:outline-hidden sv:disabled:cursor-not-allowed sv:disabled:opacity-50', props.class)"
    />
  </div>
</template>
