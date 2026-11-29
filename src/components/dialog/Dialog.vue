<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from "reka-ui"
import { DialogRoot, useForwardPropsEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import DialogContent from "./DialogContent.vue"
import DialogHeader from "./DialogHeader.vue"
import DialogTitle from "./DialogTitle.vue"
import DialogDescription from "./DialogDescription.vue"
import DialogFooter from "./DialogFooter.vue"
import DialogTrigger from "./DialogTrigger.vue"

defineOptions({ name: "SDialog" })
type Scope = { open: boolean; close: () => void }
const props = defineProps<DialogRootProps & {
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
}>()
const emit = defineEmits<DialogRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "title", "description", "footer"), emit)
</script>

<template>
  <DialogRoot v-slot="scope" data-sv-ui data-slot="dialog" v-bind="forwarded">
    <template v-if="title != null || description != null || footer != null || $slots.title || $slots.description || $slots.footer || $slots.trigger">
      <DialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></DialogTrigger>
      <DialogContent>
        <DialogHeader v-if="title != null || description != null || $slots.title || $slots.description">
          <DialogTitle v-if="title != null || $slots.title"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></DialogTitle>
          <DialogDescription v-if="description != null || $slots.description"><slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></DialogDescription>
        </DialogHeader>
        <slot v-bind="scope" />
        <DialogFooter v-if="footer != null || $slots.footer"><slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot></DialogFooter>
      </DialogContent>
    </template>
    <slot v-else v-bind="scope" />
  </DialogRoot>
</template>
