<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { ToastRootEmits } from "reka-ui"
import type { ToastProps } from "./index.js"
import { reactiveOmit } from "@vueuse/core"
import { ToastRoot, useForwardPropsEmits } from "reka-ui"
import { cn } from "../../lib/cn.js"
import { toastVariants } from "./index.js"

import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import ToastTitle from "./ToastTitle.vue"
import ToastDescription from "./ToastDescription.vue"
import ToastClose from "./ToastClose.vue"

defineOptions({ name: "SToast" })

type Scope = { open: boolean; duration: number; remaining: number }
const props = defineProps<ToastProps & { locale?: LocaleValue; title?: RenderContent<Scope>; description?: RenderContent<Scope>; action?: RenderContent<Scope> }>()
useComponentLocale(() => props.locale)
const emits = defineEmits<ToastRootEmits>()

const delegatedProps = reactiveOmit(props, "locale", "class", "title", "description", "action", "variant", "onOpenChange")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ToastRoot
    data-sv-ui v-slot="scope"
    v-bind="forwarded"
    :class="cn(toastVariants({ variant }), props.class)"
    @update:open="onOpenChange"
  >
    <div data-sv-ui class="sv:grid sv:gap-1">
      <ToastTitle v-if="$slots.title || title != null"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></ToastTitle>
      <ToastDescription v-if="$slots.description || $slots.default || description != null">
        <slot name="description" v-bind="scope"><slot v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></slot>
      </ToastDescription>
      <ToastClose />
    </div>
    <slot name="action" v-bind="scope"><ContentOutlet :content="action" :scope="scope" /></slot>
  </ToastRoot>
</template>
