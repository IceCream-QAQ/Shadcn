<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import CardAction from "./CardAction.vue"
import CardContent from "./CardContent.vue"
import CardDescription from "./CardDescription.vue"
import CardFooter from "./CardFooter.vue"
import CardHeader from "./CardHeader.vue"
import CardTitle from "./CardTitle.vue"

defineOptions({ name: "SCard" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  header?: RenderContent
  title?: RenderContent
  description?: RenderContent
  actions?: RenderContent
  content?: RenderContent
  footer?: RenderContent
}>()
const has = useHasContent(props)
const hasHeader = () => has("header", "title", "description", "actions")
</script>

<template>
  <div
    data-sv-ui
    data-slot="card"
    :class="
      cn(
        'sv:bg-card sv:text-card-foreground sv:flex sv:flex-col sv:gap-6 sv:rounded-xl sv:border sv:py-6 sv:shadow-sm',
        props.class,
      )
    "
  >
    <template v-if="hasHeader() || has('content', 'footer')">
      <CardHeader v-if="hasHeader()">
        <slot v-if="has('header')" name="header"><ContentOutlet :content="header" /></slot>
        <template v-else>
          <CardTitle v-if="has('title')">
            <slot name="title"><ContentOutlet :content="title" /></slot>
          </CardTitle>
          <CardDescription v-if="has('description')">
            <slot name="description"><ContentOutlet :content="description" /></slot>
          </CardDescription>
        </template>
        <CardAction v-if="has('actions')">
          <slot name="actions"><ContentOutlet :content="actions" /></slot>
        </CardAction>
      </CardHeader>
      <CardContent v-if="$slots.default || has('content')">
        <slot name="content"><slot><ContentOutlet :content="content" /></slot></slot>
      </CardContent>
      <CardFooter v-if="has('footer')">
        <slot name="footer"><ContentOutlet :content="footer" /></slot>
      </CardFooter>
    </template>
    <slot v-else />
  </div>
</template>
