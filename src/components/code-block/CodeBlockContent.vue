<script setup lang="ts">
import type { HTMLAttributes, VNode } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { Comment, Fragment, Text, useSlots } from "vue"
import CodeBlockLine from "./CodeBlockLine.vue"

defineOptions({ name: "SCodeBlockContent" })

const props = withDefaults(defineProps<{
  wrap?: boolean
  lineNumbers?: boolean
  startLine?: number
  class?: HTMLAttributes["class"]
}>(), {
  wrap: false,
  lineNumbers: false,
  startLine: 1,
})

const slots = useSlots()

// Plain text content, or null when the slot renders elements.
function getText(nodes: VNode[]): string | null {
  let text = ""
  for (const node of nodes) {
    if (node.type === Comment)
      continue
    if (node.type === Text) {
      text += node.children as string
    }
    else if (node.type === Fragment && Array.isArray(node.children)) {
      const nested = getText(node.children as VNode[])
      if (nested === null)
        return null
      text += nested
    }
    else {
      return null
    }
  }
  return text
}

function getLines() {
  if (!props.lineNumbers)
    return null
  const text = getText(slots.default?.() ?? [])
  return text === null ? null : text.replace(/\n$/, "").split("\n")
}
</script>

<template>
  <Primitive
    data-sv-ui
    as="pre"
    data-slot="code-block-content"
    :data-wrap="wrap || undefined"
    :data-numbered="lineNumbers || undefined"
    dir="ltr"
    tabindex="0"
    :style="{ counterReset: `sv-line ${startLine - 1}` }"
    :class="cn(
      'sv:px-3 sv:py-3 sv:leading-relaxed sv:group-has-data-[slot=code-block-header]/code-block:pt-2 sv:group-has-data-[slot=code-block-footer]/code-block:pb-2 sv:group-data-[size=sm]/code-block:px-2.5 sv:group-data-[size=sm]/code-block:py-2.5 sv:group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 sv:min-h-0 sv:min-w-0 sv:scroll-fade-x sv:scrollbar-thin sv:overflow-auto sv:text-start sv:font-mono sv:outline-none sv:data-wrap:scroll-fade-y sv:data-wrap:wrap-break-word sv:data-wrap:whitespace-pre-wrap',
      props.class,
    )"
  >
    <Primitive
      data-sv-ui
      as="code"
      data-slot="code-block-code"
      class="sv:grid sv:min-h-lh sv:min-w-max sv:content-start sv:in-data-numbered:grid-cols-[auto_1fr] sv:in-data-wrap:min-w-0"
    >
      <template v-for="(lines, i) in [getLines()]" :key="i">
        <template v-if="lines">
          <CodeBlockLine v-for="(line, index) in lines" :key="index">
            {{ line }}
          </CodeBlockLine>
        </template>
        <slot v-else />
      </template>
    </Primitive>
  </Primitive>
</template>
