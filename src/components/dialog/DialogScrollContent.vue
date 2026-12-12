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
  name: "SDialogScrollContent",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & { class?: HTMLAttributes["class"]; showCloseButton?: boolean }>(), { showCloseButton: true })
const emits = defineEmits<DialogContentEmits & { partClosed: [part: "content" | "overlay"] }>()

const delegatedProps = reactiveOmit(props, "class", "showCloseButton")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <!-- Keep percentage limits relative to the overlay even when the panel requests a wider width. -->
    <DialogOverlay class="sv:grid sv:grid-cols-1 sv:place-items-center sv:overflow-y-auto" @after-leave="emits('partClosed', 'overlay')">
      <DialogContent
        data-sv-ui
        data-slot="dialog-content"
        :lang="locale"
        :class="
          cn(
            'sv:relative sv:z-50 sv:my-4 sv:grid sv:grid-cols-1 sv:min-w-0 sv:w-full sv:max-w-[calc(100%-2rem)] sv:wrap-anywhere sv:gap-4 sv:rounded-lg sv:border sv:border-border sv:bg-background sv:p-6 sv:shadow-lg sv:duration-200 sv:sm:max-w-lg',
            props.class,
          )
        "
        v-bind="{ ...$attrs, ...forwarded }"
        @pointer-down-outside="(event) => {
          const originalEvent = event.detail.originalEvent;
          const target = originalEvent.target as HTMLElement;
          if (originalEvent.offsetX > target.clientWidth || originalEvent.offsetY > target.clientHeight) {
            event.preventDefault();
          }
        }"
      >
        <slot />

        <DialogClose v-if="showCloseButton"
          data-sv-ui
          data-slot="dialog-close"
          class="sv:absolute sv:top-4 sv:right-4 sv:p-0.5 sv:transition-colors sv:rounded-md sv:hover:bg-secondary"
        >
          <X data-sv-ui class="sv:w-4 sv:h-4" />
          <span data-sv-ui class="sv:sr-only">{{ messages.close }}</span>
        </DialogClose>
      </DialogContent>
    </DialogOverlay>
  </DialogPortal>
</template>
