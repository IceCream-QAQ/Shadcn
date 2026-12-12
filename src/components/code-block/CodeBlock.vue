<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import type { CodeBlockLineInput, CodeBlockLineData, CodeBlockVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { codeBlockVariants } from "./index.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import CodeBlockContent from "./CodeBlockContent.vue"
import CodeBlockHeader from "./CodeBlockHeader.vue"
import CodeBlockTitle from "./CodeBlockTitle.vue"
import CodeBlockActions from "./CodeBlockActions.vue"
import CodeBlockLine from "./CodeBlockLine.vue"
import CodeBlockToken from "./CodeBlockToken.vue"
import CodeBlockFooter from "./CodeBlockFooter.vue"

defineOptions({ name: "SCodeBlock" })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  code?: string
  lines?: readonly CodeBlockLineInput[]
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
useComponentLocale(() => props.locale)
const has = useHasContent(props)
function normalizeLine(line: CodeBlockLineInput): CodeBlockLineData {
  if (typeof line === "string") return { text: line }
  return Array.isArray(line) ? { tokens: line } : line as CodeBlockLineData
}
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
    <CodeBlockContent :wrap="wrap" :line-numbers="lineNumbers" :start-line="startLine">
      <template v-if="lines">
        <CodeBlockLine v-for="(line, index) in lines.map(normalizeLine)" :key="line.key ?? index" :variant="line.variant">
          <slot name="line" :line="line" :index="index" :number="(startLine ?? 1) + index">
            <template v-if="line.tokens">
              <template v-for="(token, tokenIndex) in line.tokens" :key="tokenIndex">
                <slot name="token" :token="token" :index="tokenIndex" :line-index="index"><CodeBlockToken :token="token" /></slot>
              </template>
            </template>
            <template v-else>{{ line.text }}</template>
          </slot>
        </CodeBlockLine>
      </template>
      <slot v-else>{{ code }}</slot>
    </CodeBlockContent>
    <CodeBlockFooter v-if="has('footer')">
      <slot name="footer"><ContentOutlet :content="footer" /></slot>
    </CodeBlockFooter>
  </div>
</template>
