<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"
import SheetOverlay from "./SheetOverlay.vue"

interface SheetContentProps extends DialogContentProps {
  class?: HTMLAttributes["class"]
  side?: "top" | "right" | "bottom" | "left"
}

const { locale, messages } = useComponentLocale()
defineOptions({
  name: "SSheetContent",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SheetContentProps>(), {
  side: "right",
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "side")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <SheetOverlay />
    <DialogContent
      data-sv-ui
      data-slot="sheet-content"
      :lang="locale"
      :class="cn(
        'sv:bg-background sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:fixed sv:z-50 sv:flex sv:flex-col sv:gap-4 sv:shadow-lg sv:transition sv:ease-in-out sv:data-[state=closed]:duration-300 sv:data-[state=open]:duration-500',
        side === 'right'
          && 'sv:data-[state=closed]:slide-out-to-right sv:data-[state=open]:slide-in-from-right sv:inset-y-0 sv:right-0 sv:h-full sv:w-3/4 sv:border-l sv:sm:max-w-sm',
        side === 'left'
          && 'sv:data-[state=closed]:slide-out-to-left sv:data-[state=open]:slide-in-from-left sv:inset-y-0 sv:left-0 sv:h-full sv:w-3/4 sv:border-r sv:sm:max-w-sm',
        side === 'top'
          && 'sv:data-[state=closed]:slide-out-to-top sv:data-[state=open]:slide-in-from-top sv:inset-x-0 sv:top-0 sv:h-auto sv:border-b',
        side === 'bottom'
          && 'sv:data-[state=closed]:slide-out-to-bottom sv:data-[state=open]:slide-in-from-bottom sv:inset-x-0 sv:bottom-0 sv:h-auto sv:border-t',
        props.class)"
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />

      <DialogClose
        data-sv-ui
        class="sv:ring-offset-background sv:focus:ring-ring sv:data-[state=open]:bg-secondary sv:absolute sv:top-4 sv:right-4 sv:rounded-xs sv:opacity-70 sv:transition-opacity sv:hover:opacity-100 sv:focus:ring-2 sv:focus:ring-offset-2 sv:focus:outline-hidden sv:disabled:pointer-events-none"
      >
        <X data-sv-ui class="sv:size-4" />
        <span data-sv-ui class="sv:sr-only">{{ messages.close }}</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
