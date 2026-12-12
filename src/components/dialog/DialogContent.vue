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
import DialogOverlay from "./DialogOverlay.vue"

const { locale, messages } = useComponentLocale()
defineOptions({
  name: "SDialogContent",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & { class?: HTMLAttributes["class"], showCloseButton?: boolean }>(), {
  showCloseButton: true,
})
const emits = defineEmits<DialogContentEmits & { partClosed: [part: "content" | "overlay"] }>()

const delegatedProps = reactiveOmit(props, "class", "showCloseButton")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay @after-leave="emits('partClosed', 'overlay')" />
    <DialogContent
      data-sv-ui
      data-slot="dialog-content"
      :lang="locale"
      v-bind="{ ...$attrs, ...forwarded }"
      @after-leave="emits('partClosed', 'content')"
      :class="
        cn(
          'sv:bg-background sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0 sv:data-[state=closed]:zoom-out-95 sv:data-[state=open]:zoom-in-95 sv:fixed sv:top-[50%] sv:left-[50%] sv:z-50 sv:grid sv:grid-cols-1 sv:w-full sv:max-h-[calc(100dvh-2rem)] sv:max-w-[calc(100%-2rem)] sv:wrap-anywhere sv:overflow-y-auto sv:translate-x-[-50%] sv:translate-y-[-50%] sv:gap-4 sv:rounded-lg sv:border sv:p-6 sv:shadow-lg sv:duration-200 sv:sm:max-w-lg',
          props.class,
        )"
    >
      <slot />

      <DialogClose
        data-sv-ui
        v-if="showCloseButton"
        data-slot="dialog-close"
        class="sv:ring-offset-background sv:focus:ring-ring sv:data-[state=open]:bg-accent sv:data-[state=open]:text-muted-foreground sv:absolute sv:top-4 sv:right-4 sv:rounded-xs sv:opacity-70 sv:transition-opacity sv:hover:opacity-100 sv:focus:ring-2 sv:focus:ring-offset-2 sv:focus:outline-hidden sv:disabled:pointer-events-none sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4"
      >
        <X />
        <span data-sv-ui class="sv:sr-only">{{ messages.close }}</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
