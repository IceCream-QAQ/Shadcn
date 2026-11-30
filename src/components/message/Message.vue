<script lang='ts' setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import { LayoutContent } from "../../lib/layout-content.js"
import MessageAvatar from "./MessageAvatar.vue"
import MessageContent from "./MessageContent.vue"
import MessageHeader from "./MessageHeader.vue"
import MessageFooter from "./MessageFooter.vue"

defineOptions({ name: "SMessage" })

interface Props extends PrimitiveProps {
  class?: HTMLAttributes["class"]
  avatar?: RenderContent
  header?: RenderContent
  footer?: RenderContent
  align?: "start" | "end"
}
const props = withDefaults(defineProps<Props>(), {
  align: "start",
  as: "div",
})
const has = useHasContent(props)
const layoutParts = [MessageAvatar, MessageContent, MessageHeader, MessageFooter]
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="message"
    :data-align="align"
    :as="as"
    :as-child="asChild"
    :class="cn(
      'sv:text-sm sv:gap-2 sv:group/message sv:relative sv:flex sv:w-full sv:min-w-0 sv:data-[align=end]:flex-row-reverse',
      props.class,
    )"
  >
    <slot v-if="asChild" />
    <template v-else-if="has('avatar', 'header', 'footer')">
      <MessageAvatar v-if="has('avatar')">
        <slot name="avatar"><ContentOutlet :content="avatar" /></slot>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader v-if="has('header')">
          <slot name="header"><ContentOutlet :content="header" /></slot>
        </MessageHeader>
        <slot />
        <MessageFooter v-if="has('footer')">
          <slot name="footer"><ContentOutlet :content="footer" /></slot>
        </MessageFooter>
      </MessageContent>
    </template>
    <LayoutContent v-else :wrapper="MessageContent" :parts="layoutParts"><slot /></LayoutContent>
  </Primitive>
</template>
