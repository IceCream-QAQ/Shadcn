<script setup lang="ts">
import type { AlertDialogEmits, AlertDialogProps } from "reka-ui"
import { AlertDialogRoot, useForwardPropsEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import AlertDialogContent from "./AlertDialogContent.vue"
import AlertDialogHeader from "./AlertDialogHeader.vue"
import AlertDialogTitle from "./AlertDialogTitle.vue"
import AlertDialogDescription from "./AlertDialogDescription.vue"
import AlertDialogFooter from "./AlertDialogFooter.vue"
import AlertDialogTrigger from "./AlertDialogTrigger.vue"

defineOptions({ name: "SAlertDialog" })
type Scope = { open: boolean; close: () => void }
const props = defineProps<AlertDialogProps & {
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
}>()
const emit = defineEmits<AlertDialogEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "title", "description", "footer"), emit)
</script>

<template>
  <AlertDialogRoot v-slot="scope" data-sv-ui data-slot="alert-dialog" v-bind="forwarded">
    <template v-if="title != null || description != null || footer != null || $slots.title || $slots.description || $slots.footer || $slots.trigger">
      <AlertDialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader v-if="title != null || description != null || $slots.title || $slots.description">
          <AlertDialogTitle v-if="title != null || $slots.title"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></AlertDialogTitle>
          <AlertDialogDescription v-if="description != null || $slots.description"><slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></AlertDialogDescription>
        </AlertDialogHeader>
        <slot v-bind="scope" />
        <AlertDialogFooter v-if="footer != null || $slots.footer"><slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot></AlertDialogFooter>
      </AlertDialogContent>
    </template>
    <slot v-else v-bind="scope" />
  </AlertDialogRoot>
</template>
