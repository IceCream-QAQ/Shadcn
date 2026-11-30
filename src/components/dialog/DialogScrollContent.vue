<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({
  name: "SDialogScrollContent",
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & { class?: HTMLAttributes["class"]; showCloseButton?: boolean }>(), { showCloseButton: true })
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "showCloseButton")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      data-sv-ui
      class="sv:fixed sv:inset-0 sv:z-50 sv:grid sv:place-items-center sv:overflow-y-auto sv:bg-black/80  sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[state=closed]:fade-out-0 sv:data-[state=open]:fade-in-0"
    >
      <DialogContent
        data-sv-ui
        :class="
          cn(
            'sv:relative sv:z-50 sv:grid sv:w-full sv:max-w-lg sv:my-8 sv:gap-4 sv:border sv:border-border sv:bg-background sv:p-6 sv:shadow-lg sv:duration-200 sv:sm:rounded-lg sv:md:w-full',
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
          class="sv:absolute sv:top-4 sv:right-4 sv:p-0.5 sv:transition-colors sv:rounded-md sv:hover:bg-secondary"
        >
          <X data-sv-ui class="sv:w-4 sv:h-4" />
          <span data-sv-ui class="sv:sr-only">Close</span>
        </DialogClose>
      </DialogContent>
    </DialogOverlay>
  </DialogPortal>
</template>
