<script setup lang="ts">
import type { TooltipContentEmits, TooltipContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TooltipArrow, TooltipContent, TooltipPortal, useForwardPropsEmits } from "reka-ui"

defineOptions({
  name: "STooltipContent",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TooltipContentProps & { class?: HTMLAttributes["class"] }>(), {
  sideOffset: 4,
})

const emits = defineEmits<TooltipContentEmits>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TooltipPortal>
    <TooltipContent
      data-sv-ui
      data-slot="tooltip-content"
      v-bind="{ ...forwarded, ...$attrs }"
      :class="cn('sv:bg-foreground sv:text-background sv:animate-in sv:fade-in-0 sv:zoom-in-95 sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=closed]:zoom-out-95 sv:data-[side=bottom]:slide-in-from-top-2 sv:data-[side=left]:slide-in-from-right-2 sv:data-[side=right]:slide-in-from-left-2 sv:data-[side=top]:slide-in-from-bottom-2 sv:z-50 sv:w-fit sv:rounded-md sv:px-3 sv:py-1.5 sv:text-xs sv:text-balance', props.class)"
    >
      <slot />

      <TooltipArrow data-sv-ui class="sv:bg-foreground sv:fill-foreground sv:z-50 sv:size-2.5 sv:translate-y-[calc(-50%_-_2px)] sv:rotate-45 sv:rounded-xs" />
    </TooltipContent>
  </TooltipPortal>
</template>
