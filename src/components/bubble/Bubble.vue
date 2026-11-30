<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { BubbleVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { bubbleVariants } from "./index.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { LayoutContent } from "../../lib/layout-content.js"
import BubbleContent from "./BubbleContent.vue"
import BubbleReactions from "./BubbleReactions.vue"

defineOptions({ name: "SBubble" })

interface Props extends PrimitiveProps {
  variant?: BubbleVariants["variant"]
  align?: "start" | "end"
  class?: HTMLAttributes["class"]
  reactions?: RenderContent
  reactionsSide?: "top" | "bottom"
  reactionsAlign?: "start" | "end"
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  align: "start",
  as: "div",
})
const has = useHasContent(props)
const layoutParts = [BubbleContent, BubbleReactions]
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="bubble"
    :data-variant="variant"
    :data-align="align"
    :as="as"
    :as-child="asChild"
    :class="cn(bubbleVariants({ variant }), props.class)"
  >
    <slot v-if="asChild" />
    <template v-else>
      <LayoutContent :wrapper="BubbleContent" :parts="layoutParts"><slot /></LayoutContent>
      <BubbleReactions v-if="has('reactions')" :side="reactionsSide" :align="reactionsAlign">
        <slot name="reactions"><ContentOutlet :content="reactions" /></slot>
      </BubbleReactions>
    </template>
  </Primitive>
</template>
