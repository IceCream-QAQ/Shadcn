<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { PopoverContentEmits, PopoverContentProps } from "reka-ui"
import { useId, type EmitsToProps, type HTMLAttributes, type VNode } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import Button from "../button/Button.vue"
import Popover from "./Popover.vue"

defineOptions({ name: "SPopconfirm", inheritAttrs: false })
type Scope = { open: boolean; close: () => void }
const props = withDefaults(defineProps<{
  locale?: LocaleValue
  open?: boolean
  defaultOpen?: boolean
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  confirmLabel?: RenderContent<Scope>
  cancelLabel?: RenderContent<Scope>
  contentProps?: PopoverContentProps & HTMLAttributes & EmitsToProps<PopoverContentEmits>
  class?: HTMLAttributes["class"]
}>(), { open: undefined })
const { locale: currentLocale, messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:open": [open: boolean]; confirm: [event: MouseEvent]; cancel: [event: MouseEvent] }>()
defineSlots<{
  trigger?(scope: Scope): VNode[]
  title?(scope: Scope): VNode[]
  description?(scope: Scope): VNode[]
  "confirm-label"?(scope: Scope): VNode[]
  "cancel-label"?(scope: Scope): VNode[]
}>()
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const id = useId()
function close() { open.value = false }
function action(kind: "confirm" | "cancel", event: MouseEvent) {
  if (kind === "confirm") emit("confirm", event)
  else emit("cancel", event)
  if (!event.defaultPrevented) close()
}
</script>

<template>
  <Popover v-model:open="open" :content-props="{ ...contentProps, asChild: true, class: cn('sv:grid sv:gap-3', contentProps?.class, props.class) }">
    <template v-if="$slots.trigger" #trigger><slot name="trigger" :open="open" :close="close" /></template>
    <div data-sv-part="popconfirm" role="alertdialog"
      :aria-labelledby="contentProps?.['aria-labelledby'] ?? ($attrs['aria-label'] || contentProps?.['aria-label'] ? undefined : id + '-title')"
      :aria-describedby="contentProps?.['aria-describedby'] ?? ($slots.description || description != null ? id + '-description' : undefined)"
      :lang="contentProps?.lang ?? currentLocale" v-bind="$attrs">
      <div :id="id + '-title'" class="sv:font-medium"><slot name="title" :open="open" :close="close"><ContentOutlet :content="title ?? messages.confirmAction" :scope="{ open, close }" /></slot></div>
      <div v-if="$slots.description || description != null" :id="id + '-description'" class="sv:text-sm sv:text-muted-foreground">
        <slot name="description" :open="open" :close="close"><ContentOutlet :content="description" :scope="{ open, close }" /></slot>
      </div>
      <div class="sv:flex sv:justify-end sv:gap-2">
        <Button type="button" variant="outline" size="sm" @click="action('cancel', $event)"><slot name="cancel-label" :open="open" :close="close"><ContentOutlet :content="cancelLabel ?? messages.cancel" :scope="{ open, close }" /></slot></Button>
        <Button type="button" size="sm" @click="action('confirm', $event)"><slot name="confirm-label" :open="open" :close="close"><ContentOutlet :content="confirmLabel ?? messages.confirm" :scope="{ open, close }" /></slot></Button>
      </div>
    </div>
  </Popover>
</template>
