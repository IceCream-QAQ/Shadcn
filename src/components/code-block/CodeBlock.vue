<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { CodeBlockVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { codeBlockVariants } from "./index.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { LayoutContent } from "../../lib/layout-content.js"
import CodeBlockContent from "./CodeBlockContent.vue"
import CodeBlockHeader from "./CodeBlockHeader.vue"
import CodeBlockTitle from "./CodeBlockTitle.vue"
import CodeBlockActions from "./CodeBlockActions.vue"
import CodeBlockFooter from "./CodeBlockFooter.vue"

defineOptions({ name: "SCodeBlock" })

const props = withDefaults(defineProps<{
  lineNumbers?: boolean
  startLine?: number
  wrap?: boolean
  header?: RenderContent
  title?: RenderContent
  actions?: RenderContent
  footer?: RenderContent
  variant?: CodeBlockVariants["variant"]
  size?: "default" | "sm"
  class?: HTMLAttributes["class"]
}>(), {
  variant: "default",
  size: "default",
})
const has = useHasContent(props)
const layoutParts = [CodeBlockContent, CodeBlockHeader, CodeBlockFooter]
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block"
    :data-variant="variant"
    :data-size="size"
    :class="cn(codeBlockVariants({ variant }), props.class)"
  >
    <CodeBlockHeader v-if="has('header', 'title', 'actions')">
      <slot name="header">
        <ContentOutlet v-if="header != null" :content="header" />
        <template v-else>
          <CodeBlockTitle v-if="has('title')">
            <slot name="title"><ContentOutlet :content="title" /></slot>
          </CodeBlockTitle>
          <CodeBlockActions v-if="has('actions')">
            <slot name="actions"><ContentOutlet :content="actions" /></slot>
          </CodeBlockActions>
        </template>
      </slot>
    </CodeBlockHeader>
    <LayoutContent :wrapper="CodeBlockContent" :parts="layoutParts" :wrapper-props="{ wrap, lineNumbers, startLine }">
      <slot />
    </LayoutContent>
    <CodeBlockFooter v-if="has('footer')">
      <slot name="footer"><ContentOutlet :content="footer" /></slot>
    </CodeBlockFooter>
  </div>
</template>
