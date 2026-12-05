<script setup lang="ts">
import type { PopoverContentEmits, PopoverContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  PopoverContent,
  PopoverPortal,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({
  name: "SPopoverContent",
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<PopoverContentProps & { class?: HTMLAttributes["class"] }>(),
  {
    align: "center",
    sideOffset: 4,
  },
)
const emits = defineEmits<PopoverContentEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <PopoverPortal>
    <PopoverContent
      data-sv-ui
      data-slot="popover-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'sv:bg-popover sv:text-popover-foreground sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:z-50 sv:w-72 sv:max-w-(--reka-popover-content-available-width) sv:rounded-md sv:border-[length:var(--sv-popup-border-width,1px)] sv:p-4 sv:shadow-md sv:origin-(--reka-popover-content-transform-origin) sv:outline-hidden',
          props.class,
        )
      "
    >
      <slot />
    </PopoverContent>
  </PopoverPortal>
</template>
