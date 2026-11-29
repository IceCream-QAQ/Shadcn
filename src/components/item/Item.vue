<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ItemMediaVariants, ItemVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { Primitive } from "reka-ui"
import { itemVariants } from "./index.js"
import ItemActions from "./ItemActions.vue"
import ItemContent from "./ItemContent.vue"
import ItemDescription from "./ItemDescription.vue"
import ItemFooter from "./ItemFooter.vue"
import ItemHeader from "./ItemHeader.vue"
import ItemMedia from "./ItemMedia.vue"
import ItemTitle from "./ItemTitle.vue"

defineOptions({ name: "SItem" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
  variant?: ItemVariants["variant"]
  size?: ItemVariants["size"]
  header?: RenderContent
  media?: RenderContent
  mediaVariant?: ItemMediaVariants["variant"]
  title?: RenderContent
  description?: RenderContent
  content?: RenderContent
  actions?: RenderContent
  footer?: RenderContent
}>(), {
  as: "div",
})
const has = useHasContent(props)
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="item"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :title="asChild && typeof title === 'string' ? title : undefined"
    :class="cn(itemVariants({ variant, size }), props.class)"
  >
    <slot v-if="asChild || !has('header', 'media', 'title', 'description', 'content', 'actions', 'footer')" />
    <template v-else>
      <ItemHeader v-if="has('header')">
        <slot name="header"><ContentOutlet :content="header" /></slot>
      </ItemHeader>
      <ItemMedia v-if="has('media')" :variant="mediaVariant">
        <slot name="media"><ContentOutlet :content="media" /></slot>
      </ItemMedia>
      <ItemContent v-if="$slots.default || has('title', 'description', 'content')">
        <ItemTitle v-if="has('title')">
          <slot name="title"><ContentOutlet :content="title" /></slot>
        </ItemTitle>
        <ItemDescription v-if="has('description')">
          <slot name="description"><ContentOutlet :content="description" /></slot>
        </ItemDescription>
        <slot name="content"><slot><ContentOutlet :content="content" /></slot></slot>
      </ItemContent>
      <ItemActions v-if="has('actions')">
        <slot name="actions"><ContentOutlet :content="actions" /></slot>
      </ItemActions>
      <ItemFooter v-if="has('footer')">
        <slot name="footer"><ContentOutlet :content="footer" /></slot>
      </ItemFooter>
    </template>
  </Primitive>
</template>
