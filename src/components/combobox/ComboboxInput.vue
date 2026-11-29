<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { SearchIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { nextTick, onMounted } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"
import { ComboboxInput, useForwardPropsEmits } from "reka-ui"

defineOptions({
  name: "SComboboxInput",
  inheritAttrs: false,
})

const props = defineProps<ComboboxInputProps & {
  class?: HTMLAttributes["class"]
  defaultValue?: string
}>()

const emits = defineEmits<ComboboxInputEmits>()

const delegatedProps = reactiveOmit(props, "class", "defaultValue", "modelValue")
const query = useControllableState(() => props.modelValue, () => props.defaultValue ?? "", value => emits("update:modelValue", value))
let mounted = false
onMounted(() => { mounted = true })
function setQuery(value: string) {
  if (!mounted && (props.modelValue !== undefined || props.defaultValue !== undefined)) return
  if (value !== query.value) query.value = value
}
function syncInput(event: Event) {
  if (props.modelValue === undefined || (event as InputEvent).isComposing) return
  const input = event.target as HTMLInputElement
  nextTick(() => { if (input.value !== query.value) input.value = query.value })
}

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <div
    data-sv-ui
    data-slot="command-input-wrapper"
    class="sv:flex sv:h-9 sv:items-center sv:gap-2 sv:border-b sv:px-3"
  >
    <SearchIcon data-sv-ui class="sv:size-4 sv:shrink-0 sv:opacity-50" />
    <ComboboxInput
      data-sv-ui
      data-slot="command-input"
      :class="cn(
        'sv:placeholder:text-muted-foreground sv:flex sv:h-10 sv:w-full sv:rounded-md sv:bg-transparent sv:py-3 sv:text-sm sv:outline-hidden sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
        props.class,
      )"

      v-bind="{ ...$attrs, ...forwarded, modelValue: query, 'onUpdate:modelValue': setQuery }" @input="syncInput"
    >
      <slot />
    </ComboboxInput>
  </div>
</template>
