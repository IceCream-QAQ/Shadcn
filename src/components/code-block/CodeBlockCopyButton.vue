<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"

import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "../button/index.js"
import { CheckIcon, CopyIcon } from "@lucide/vue"
import { useClipboard } from "@vueuse/core"
import { watch } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"
import { Button } from "../button/index.js"

defineOptions({
  name: "SCodeBlockCopyButton", inheritAttrs: false })

const props = withDefaults(defineProps<PrimitiveProps & {
  value: string
  copied?: boolean
  defaultCopied?: boolean
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: HTMLAttributes["class"]
}>(), {
  as: "button",
  copied: undefined,
  variant: "ghost",
  size: "icon-xs",
})

const emit = defineEmits<{ "update:copied": [copied: boolean] }>()
const copied = useControllableState(() => props.copied, () => props.defaultCopied, value => emit("update:copied", value))
const clipboard = useClipboard({ copiedDuring: 2000, legacy: true })
async function copy() {
  await clipboard.copy(props.value)
  if (clipboard.copied.value) copied.value = true
}
watch(clipboard.copied, value => { if (!value) copied.value = false })
</script>

<template>
  <Button
    data-sv-ui
    v-bind="$attrs"
    data-slot="code-block-copy-button"
    :data-copied="copied || undefined"
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    :aria-label="copied ? 'Copied' : 'Copy'"
    :class="cn('', props.class)"
    @click="copy"
  >
    <slot :copied="copied"><CheckIcon v-if="copied" /><CopyIcon v-else /></slot>
  </Button>
  <span data-sv-ui aria-live="polite" class="sv:sr-only">{{ copied ? "Copied" : "" }}</span>
</template>
