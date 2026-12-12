<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { PrimitiveProps } from "reka-ui"

import type { ButtonHTMLAttributes } from "vue"
import type { ButtonVariants } from "../button/index.js"
import { CheckIcon, CopyIcon } from "@lucide/vue"
import { useClipboard } from "@vueuse/core"
import { watch } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"
import { Button } from "../button/index.js"

defineOptions({
  name: "SCodeBlockCopyButton", inheritAttrs: false })

interface Props extends PrimitiveProps, /* @vue-ignore */ ButtonHTMLAttributes {
  locale?: LocaleValue
  value: string
  copied?: boolean
  defaultCopied?: boolean
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
  class?: ButtonHTMLAttributes["class"]
}
const props = withDefaults(defineProps<Props>(), {
  as: "button",
  copied: undefined,
  variant: "ghost",
  size: "icon-xs",
})
const { locale, messages } = useComponentLocale(() => props.locale)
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
    :aria-label="copied ? messages.copied : messages.copy"
    v-bind="$attrs"
    data-slot="code-block-copy-button"
    :data-copied="copied || undefined"
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    :class="cn('', props.class)"
    @click="copy"
  >
    <slot :copied="copied"><CheckIcon v-if="copied" /><CopyIcon v-else /></slot>
  </Button>
  <span data-sv-ui aria-live="polite" :lang="locale" class="sv:sr-only">{{ copied ? messages.copied : "" }}</span>
</template>
