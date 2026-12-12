<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { DialogClose } from "reka-ui"
import { Button } from "../button/index.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SDialogFooter" })

const props = withDefaults(defineProps<{
  class?: HTMLAttributes["class"]
  showCloseButton?: boolean
}>(), {
  showCloseButton: false,
})
</script>

<template>
  <div
    data-sv-ui
    data-slot="dialog-footer"
    :class="cn('sv:flex sv:flex-col-reverse sv:gap-2 sv:sm:flex-row sv:sm:justify-end', props.class)"
  >
    <slot />
    <DialogClose v-if="showCloseButton" as-child>
      <Button variant="outline">
        {{ messages.close }}
      </Button>
    </DialogClose>
  </div>
</template>
