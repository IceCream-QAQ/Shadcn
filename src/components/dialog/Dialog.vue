<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import type { HTMLAttributes } from "vue"
import { DialogRoot, useForwardProps, type DialogRootProps, type DialogRootEmits, type DialogContentProps } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import DialogTrigger from "./DialogTrigger.vue"
import DialogContent from "./DialogContent.vue"
import DialogHeader from "./DialogHeader.vue"
import DialogTitle from "./DialogTitle.vue"
import DialogDescription from "./DialogDescription.vue"
import DialogFooter from "./DialogFooter.vue"
import DialogScrollContent from "./DialogScrollContent.vue"

defineOptions({ name: "SDialog" })
type Scope = { open: boolean; close: () => void }
const props = withDefaults(defineProps<DialogRootProps & {
  content?: RenderContent<Scope>
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
  contentProps?: DialogContentProps & HTMLAttributes & { showCloseButton?: boolean }
  scrollable?: boolean
}>(), { modal: true })
const emit = defineEmits<DialogRootEmits>()
const forwarded = useForwardProps(reactiveOmit(props, "content", "title", "description", "footer", "contentProps", "scrollable"))
const has = useHasContent(props)
</script>

<template>
  <DialogRoot v-bind="forwarded" v-slot="scope" @update:open="emit('update:open', $event)">
    <DialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></DialogTrigger>
    <component :is="scrollable && modal ? DialogScrollContent : DialogContent" v-bind="contentProps">
      <DialogHeader v-if="has('title', 'description')">
        <DialogTitle v-if="has('title')"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></DialogTitle>
        <DialogDescription v-if="has('description')"><slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></DialogDescription>
      </DialogHeader>
      <slot name="content" v-bind="scope"><slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot></slot>
      <DialogFooter v-if="has('footer')">
        <slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot>
      </DialogFooter>
    </component>
  </DialogRoot>
</template>
