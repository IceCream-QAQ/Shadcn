<script setup lang="ts">
import type { HoverCardContentProps, HoverCardRootEmits, HoverCardRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { HoverCardRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import HoverCardTrigger from "./HoverCardTrigger.vue"
import HoverCardContent from "./HoverCardContent.vue"

defineOptions({ name: "SHoverCard" })
type Scope = { open: boolean }
const props = defineProps<HoverCardRootProps & {
  content?: RenderContent<Scope>
  contentProps?: HoverCardContentProps & HTMLAttributes
}>()
const emits = defineEmits<HoverCardRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "contentProps"), emits)
const has = useHasContent(props)
</script>

<template>
  <HoverCardRoot v-slot="scope" data-sv-ui data-slot="hover-card" v-bind="forwarded">
    <template v-if="$slots.trigger || contentProps || has('content')">
      <HoverCardTrigger v-if="$slots.trigger" as-child>
        <slot name="trigger" v-bind="scope" />
      </HoverCardTrigger>
      <HoverCardContent v-bind="contentProps">
        <slot name="content" v-bind="scope">
          <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
        </slot>
      </HoverCardContent>
    </template>
    <slot v-else v-bind="scope" />
  </HoverCardRoot>
</template>
