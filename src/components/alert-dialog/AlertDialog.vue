<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { reactiveOmit } from "@vueuse/core"
import type { HTMLAttributes } from "vue"
import { AlertDialogRoot, useForwardProps, type AlertDialogProps, type AlertDialogEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import AlertDialogTrigger from "./AlertDialogTrigger.vue"
import AlertDialogContent from "./AlertDialogContent.vue"
import AlertDialogHeader from "./AlertDialogHeader.vue"
import AlertDialogTitle from "./AlertDialogTitle.vue"
import AlertDialogDescription from "./AlertDialogDescription.vue"
import AlertDialogFooter from "./AlertDialogFooter.vue"
import AlertDialogCancel from "./AlertDialogCancel.vue"
import AlertDialogAction from "./AlertDialogAction.vue"
import type { DialogActionScope as Scope } from "./service.js"

defineOptions({ name: "SAlertDialog" })
const props = withDefaults(defineProps<AlertDialogProps & {
  locale?: LocaleValue
  content?: RenderContent<Scope>
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
  contentProps?: InstanceType<typeof AlertDialogContent>["$props"] & HTMLAttributes
  confirmLabel?: RenderContent<Scope>
  cancelLabel?: RenderContent<Scope>
  showCancel?: boolean
}>(), { showCancel: true, open: undefined })
const { locale: currentLocale, messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<AlertDialogEmits & { confirm: [event: MouseEvent]; cancel: [event: MouseEvent] }>()
const forwarded = useForwardProps(reactiveOmit(props, "locale", "content", "title", "description", "footer", "contentProps", "confirmLabel", "cancelLabel", "showCancel"))
const has = useHasContent(props)

// Run the cancellable action before the primitive's close handler.
function action(kind: "confirm" | "cancel", event: MouseEvent) {
  if (kind === "confirm") emit("confirm", event)
  else emit("cancel", event)
  if (event.defaultPrevented) event.stopImmediatePropagation()
}
</script>

<template>
  <AlertDialogRoot v-bind="forwarded" v-slot="scope" @update:open="emit('update:open', $event)">
    <AlertDialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></AlertDialogTrigger>
    <AlertDialogContent :lang="currentLocale" v-bind="contentProps">
      <AlertDialogHeader v-if="has('title', 'description')">
        <AlertDialogTitle v-if="has('title')"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></AlertDialogTitle>
        <AlertDialogDescription v-if="has('description')"><slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></AlertDialogDescription>
      </AlertDialogHeader>
      <slot name="content" v-bind="scope"><slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot></slot>
      <AlertDialogFooter>
        <slot name="footer" v-bind="scope">
          <ContentOutlet v-if="footer != null" :content="footer" :scope="scope" />
          <template v-else>
            <AlertDialogCancel v-if="showCancel" @click.capture="action('cancel', $event)"><slot name="cancel-label" v-bind="scope"><ContentOutlet :content="cancelLabel ?? messages.cancel" :scope="scope" /></slot></AlertDialogCancel>
            <AlertDialogAction @click.capture="action('confirm', $event)"><slot name="confirm-label" v-bind="scope"><ContentOutlet :content="confirmLabel ?? messages.confirm" :scope="scope" /></slot></AlertDialogAction>
          </template>
        </slot>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialogRoot>
</template>
