<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { ContentOutlet } from "../../lib/render-content.js"
import Toast from "./Toast.vue"
import ToastProvider from "./ToastProvider.vue"
import ToastViewport from "./ToastViewport.vue"
import { useToast, type ToasterToast } from "./use-toast.js"

defineOptions({ name: "SToastToaster" })

const props = defineProps<{ locale?: LocaleValue }>()
useComponentLocale(() => props.locale)
const { toasts, dismiss } = useToast()
function rootProps({ title, description, action, ...props }: ToasterToast) { return props }
const scope = (id: string) => ({ id, dismiss: () => dismiss(id) })
</script>

<template>
  <ToastProvider v-bind="$attrs">
    <slot />
    <Toast v-for="toast in toasts" :key="toast.id" v-bind="rootProps(toast)">
      <template v-if="$slots.title || toast.title != null" #title>
        <slot name="title" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.title" :scope="scope(toast.id)" /></slot>
      </template>
      <template v-if="$slots.description || toast.description != null" #description>
        <slot name="description" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.description" :scope="scope(toast.id)" /></slot>
      </template>
      <template #action><slot name="action" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.action" :scope="scope(toast.id)" /></slot></template>
    </Toast>
    <ToastViewport />
  </ToastProvider>
</template>
