<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { computed, useId, type ButtonHTMLAttributes, type HTMLAttributes } from "vue"
import type { AttachmentMediaVariants, AttachmentSlotProps, AttachmentVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { attachmentVariants } from "./index.js"
import AttachmentActions from "./AttachmentActions.vue"
import AttachmentContent from "./AttachmentContent.vue"
import AttachmentDescription from "./AttachmentDescription.vue"
import AttachmentMedia from "./AttachmentMedia.vue"
import AttachmentTitle from "./AttachmentTitle.vue"
import AttachmentTrigger from "./AttachmentTrigger.vue"

defineOptions({ name: "SAttachment" })

interface Props {
  size?: AttachmentVariants["size"]
  orientation?: AttachmentVariants["orientation"]
  state?: AttachmentSlotProps["state"]
  title?: RenderContent<AttachmentSlotProps>
  description?: RenderContent<AttachmentSlotProps>
  media?: RenderContent<AttachmentSlotProps>
  mediaVariant?: AttachmentMediaVariants["variant"]
  actions?: RenderContent<AttachmentSlotProps>
  previewable?: boolean
  previewProps?: Omit<ButtonHTMLAttributes, "type">
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props & { locale?: LocaleValue }>(), {
  state: "done",
  size: "default",
  orientation: "horizontal",
})
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{ preview: [event: MouseEvent] }>()
const has = useHasContent(props)
const scope = computed<AttachmentSlotProps>(() => ({ state: props.state }))
const id = useId()
const titleId = `${id}-title`
const previewTextId = `${id}-preview`
</script>

<template>
  <div
    data-sv-ui
    data-slot="attachment"
    :data-state="state"
    :data-size="size"
    :data-orientation="orientation"
    :class="cn(attachmentVariants({ size, orientation }), props.class)"
  >
    <AttachmentMedia v-if="has('media')" :variant="mediaVariant">
      <slot name="media" v-bind="scope"><ContentOutlet :content="media" :scope="scope" /></slot>
    </AttachmentMedia>
    <AttachmentContent v-if="has('title', 'description')">
      <AttachmentTitle v-if="has('title')" :id="previewable ? titleId : undefined">
        <slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot>
      </AttachmentTitle>
      <AttachmentDescription v-if="has('description')">
        <slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot>
      </AttachmentDescription>
    </AttachmentContent>
    <slot v-bind="scope" />
    <AttachmentTrigger v-if="previewable"
      :aria-labelledby="has('title') && !previewProps?.['aria-label'] ? `${previewTextId} ${titleId}` : undefined"
      v-bind="previewProps" type="button" @click="emit('preview', $event)">
      <span :id="previewTextId" class="sv:sr-only">{{ messages.previewAttachment }}</span>
    </AttachmentTrigger>
    <AttachmentActions v-if="has('actions')">
      <slot name="actions" v-bind="scope"><ContentOutlet :content="actions" :scope="scope" /></slot>
    </AttachmentActions>
  </div>
</template>
