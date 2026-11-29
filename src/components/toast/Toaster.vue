<script setup lang="ts">
import { ContentOutlet } from "../../lib/render-content.js"
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "./index.js"
import { useToast, type ToasterToast } from "./use-toast.js"

defineOptions({ name: "SToastToaster" })

const { toasts, dismiss } = useToast()
function rootProps({ title, description, action, ...props }: ToasterToast) { return props }
const scope = (id: string) => ({ id, dismiss: () => dismiss(id) })
</script>

<template>
  <ToastProvider>
    <Toast v-for="toast in toasts" :key="toast.id" v-bind="rootProps(toast)">
      <div data-sv-ui class="sv:grid sv:gap-1">
        <ToastTitle v-if="$slots.title || toast.title != null">
          <slot name="title" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.title" :scope="scope(toast.id)" /></slot>
        </ToastTitle>
        <ToastDescription v-if="$slots.description || toast.description != null">
          <slot name="description" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.description" :scope="scope(toast.id)" /></slot>
        </ToastDescription>
        <ToastClose />
      </div>
      <slot name="action" :toast="toast" v-bind="scope(toast.id)"><ContentOutlet :content="toast.action" :scope="scope(toast.id)" /></slot>
    </Toast>
    <ToastViewport />
  </ToastProvider>
</template>
