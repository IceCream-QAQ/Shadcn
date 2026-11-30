<script setup lang="ts">
import type { TooltipContentProps, TooltipRootEmits, TooltipRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { TooltipRoot, injectTooltipProviderContext, Slot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import TooltipTrigger from "./TooltipTrigger.vue"
import TooltipContent from "./TooltipContent.vue"
import TooltipProvider from "./TooltipProvider.vue"

defineOptions({ name: "STooltip", inheritAttrs: false })
type Scope = { open: boolean }
const props = defineProps<TooltipRootProps & {
  content?: RenderContent<Scope>
  contentProps?: TooltipContentProps & HTMLAttributes
}>()
const emits = defineEmits<TooltipRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "contentProps"), emits)
const Provider = injectTooltipProviderContext(null) ? Slot : TooltipProvider
</script>

<template>
  <Provider>
    <TooltipRoot v-slot="scope" data-sv-ui data-slot="tooltip" v-bind="{ ...$attrs, ...forwarded }">
      <TooltipTrigger v-if="$slots.trigger" as-child>
        <slot name="trigger" v-bind="scope" />
      </TooltipTrigger>
      <TooltipContent v-bind="contentProps">
        <slot name="content" v-bind="scope">
          <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
        </slot>
      </TooltipContent>
    </TooltipRoot>
  </Provider>
</template>
