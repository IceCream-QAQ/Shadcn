<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { computed, provide, toValue, watch } from "vue"
import AlertDialog from "./AlertDialog.vue"
import { createDialogService, dialogActionsKey, dialogHost, type DialogService } from "./service.js"

defineOptions({ name: "SDialogProvider", inheritAttrs: false })
const props = defineProps<{ locale?: LocaleValue; service?: DialogService }>()
useComponentLocale(() => props.locale)
defineSlots<{ default?(): any }>()
const own = createDialogService()
const service = computed(() => props.service ?? own)
provide(dialogActionsKey, {
  confirm: input => service.value.confirm(input),
  alert: input => service.value.alert(input),
})
watch(service, (current, _, cleanup) => cleanup(current[dialogHost].attach()), { immediate: true, flush: "sync" })
// Capture both the request and its host for events fired while the next dialog is mounting.
const dialogs = computed(() => {
  const host = service.value[dialogHost]
  const request = host.current.value
  return request ? [{ host, request }] : []
})
let opener: HTMLElement | null = null
const contentProps = {
  onOpenAutoFocus() {
    if (!opener?.isConnected) opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
  },
  onCloseAutoFocus(event: Event) {
    event.preventDefault()
    if (dialogs.value.length) return
    if (opener?.isConnected) opener.focus({ preventScroll: true })
    opener = null
  },
}
</script>

<template>
  <slot />
  <AlertDialog v-for="{ host, request } in dialogs" :key="request.id" open :locale="toValue(request.options.locale)"
    :title="request.options.title" :description="request.options.description" :content-props="contentProps"
    :confirm-label="request.options.confirmLabel" :cancel-label="request.options.cancelLabel" :show-cancel="request.kind === 'confirm'"
    @update:open="open => { if (!open) host.answer(request, false) }"
    @confirm="event => { request.options.onConfirm?.(event); if (!event.defaultPrevented) host.answer(request, true) }"
    @cancel="event => { request.options.onCancel?.(event); if (!event.defaultPrevented) host.answer(request, false) }" />
</template>
