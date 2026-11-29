<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import EmptyMedia from "./EmptyMedia.vue"
import EmptyHeader from "./EmptyHeader.vue"
import EmptyContent from "./EmptyContent.vue"
import EmptyTitle from "./EmptyTitle.vue"
import EmptyDescription from "./EmptyDescription.vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SEmpty" })

const props = defineProps<{
  title?: RenderContent
  description?: RenderContent
  icon?: RenderContent
  action?: RenderContent
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="empty"
    :class="cn(
      'sv:flex sv:min-w-0 sv:flex-1 sv:flex-col sv:items-center sv:justify-center sv:gap-6 sv:text-balance sv:rounded-lg sv:border-dashed sv:p-6 sv:text-center sv:md:p-12',
      props.class,
    )"
  >
    <slot>
      <EmptyHeader>
        <EmptyMedia v-if="$slots.icon || icon != null"><slot name="icon"><ContentOutlet :content="icon" /></slot></EmptyMedia>
        <EmptyTitle v-if="$slots.title || title != null"><slot name="title"><ContentOutlet :content="title" /></slot></EmptyTitle>
      <EmptyDescription v-if="$slots.description || description != null"><slot name="description"><ContentOutlet :content="description" /></slot></EmptyDescription>
      </EmptyHeader>
      <EmptyContent v-if="$slots.action || action != null"><slot name="action"><ContentOutlet :content="action" /></slot></EmptyContent>
    </slot>
  </div>
</template>
