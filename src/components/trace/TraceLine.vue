<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import TraceIcon from "./TraceIcon.vue"
import TraceTitle from "./TraceTitle.vue"
import TraceDescription from "./TraceDescription.vue"

import { createReusableTemplate } from "@vueuse/core"
import TraceCollapsible from "./TraceCollapsible.vue"
import TraceCollapsibleTrigger from "./TraceCollapsibleTrigger.vue"
import TraceCollapsibleContent from "./TraceCollapsibleContent.vue"

defineOptions({ name: "STraceLine", inheritAttrs: false })
const [DefineLine, Line] = createReusableTemplate()

const props = withDefaults(defineProps<{
  details?: RenderContent<{ open: boolean }>
  open?: boolean
  defaultOpen?: boolean
  disabled?: boolean
  icon?: RenderContent
  title?: RenderContent
  description?: RenderContent
  status?: "running" | "error" | "pending"
  class?: HTMLAttributes["class"]
}>(), { open: undefined })
const emit = defineEmits<{ "update:open": [open: boolean] }>()
const has = useHasContent(props)
</script>

<template>
  <DefineLine>
    <span
      data-sv-ui
      v-bind="$attrs"
      data-slot="trace-line"
      :data-status="status"
      :class="cn(
        'sv:gap-2 sv:text-sm sv:flex sv:w-fit sv:max-w-full sv:min-w-0 sv:items-center sv:text-muted-foreground sv:transition-colors sv:in-[a,button]:cursor-pointer sv:in-[a:hover,button:hover]:text-foreground sv:data-[status=error]:text-destructive sv:data-[status=error]:in-[a:hover,button:hover]:text-destructive sv:data-[status=running]:text-foreground sv:motion-safe:data-[status=running]:*:data-[slot=trace-title]:shimmer',
        props.class,
      )"
    >
      <TraceIcon v-if="has('icon')">
        <slot name="icon"><ContentOutlet :content="icon" /></slot>
      </TraceIcon>
      <TraceTitle v-if="has('title')">
        <slot name="title"><ContentOutlet :content="title" /></slot>
      </TraceTitle>
      <slot />
      <TraceDescription v-if="has('description')">
        <slot name="description"><ContentOutlet :content="description" /></slot>
      </TraceDescription>
    </span>
  </DefineLine>
  <TraceCollapsible v-if="has('details')" :open="open" :default-open="defaultOpen" :disabled="disabled"
    @update:open="emit('update:open', $event)" v-slot="scope">
    <TraceCollapsibleTrigger><Line /></TraceCollapsibleTrigger>
    <TraceCollapsibleContent><slot name="details" v-bind="scope"><ContentOutlet :content="details" :scope="scope" /></slot></TraceCollapsibleContent>
  </TraceCollapsible>
  <Line v-else />
</template>
