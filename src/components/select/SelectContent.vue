<script setup lang="ts">
import type { SelectContentEmits, SelectContentProps } from "reka-ui"
import { shallowRef, watch, type HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  SelectContent,
  SelectPortal,
  SelectViewport,
  useForwardPropsEmits,
} from "reka-ui"
import SelectScrollDownButton from "./SelectScrollDownButton.vue"
import SelectScrollUpButton from "./SelectScrollUpButton.vue"

defineOptions({
  name: "SSelectContent",
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<SelectContentProps & { open: boolean; class?: HTMLAttributes["class"] }>(),
  {
    position: "popper",
  },
)
const emits = defineEmits<SelectContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "open", "position")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
const position = shallowRef(props.position)
// Start each opening with the available anchor. If it disappears, fall back
// to popper. A late option must not move an already open popper over the trigger.
watch([() => props.open, () => props.position], ([open, requested], [wasOpen]) => {
  if (open && (!wasOpen || requested === "popper")) position.value = requested
})
</script>

<template>
  <SelectPortal>
    <SelectContent
      :key="position"
      data-sv-ui
      data-slot="select-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :position="position"
      :data-align-trigger="position === 'item-aligned'"
      :class="cn(
        'sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:relative sv:z-50 sv:max-h-(--reka-select-content-available-height) sv:min-w-[8rem] sv:overflow-x-hidden sv:overflow-y-auto sv:rounded-md sv:border-[length:var(--sv-popup-border-width,1px)] sv:shadow-md',
        position === 'popper'
          ? 'sv:data-[side=bottom]:translate-y-1 sv:data-[side=left]:-translate-x-1 sv:data-[side=right]:translate-x-1 sv:data-[side=top]:-translate-y-1'
          : 'sv:data-[align-trigger=true]:animate-none',
        props.class,
      )
      "
    >
      <SelectScrollUpButton />
      <SelectViewport data-sv-ui :class="cn('sv:p-1', position === 'popper' && 'sv:h-(--reka-select-trigger-height) sv:w-full sv:min-w-(--reka-select-trigger-width) sv:scroll-my-1')">
        <slot />
      </SelectViewport>
      <SelectScrollDownButton />
    </SelectContent>
  </SelectPortal>
</template>
