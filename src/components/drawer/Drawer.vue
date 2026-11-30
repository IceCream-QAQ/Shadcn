<script setup lang="ts">
import type { DrawerContentProps, DrawerRootEmits, DrawerRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { DrawerRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import DrawerTrigger from "./DrawerTrigger.vue"
import DrawerContent from "./DrawerContent.vue"
import DrawerHeader from "./DrawerHeader.vue"
import DrawerTitle from "./DrawerTitle.vue"
import DrawerDescription from "./DrawerDescription.vue"
import DrawerFooter from "./DrawerFooter.vue"

defineOptions({ name: "SDrawer" })
type Scope = { open: boolean; close: () => void }
const props = defineProps<DrawerRootProps & {
  content?: RenderContent<Scope>
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
  contentProps?: DrawerContentProps & HTMLAttributes
}>()
const emits = defineEmits<DrawerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "title", "description", "footer", "contentProps"), emits)
const has = useHasContent(props)
</script>

<template>
  <DrawerRoot v-slot="scope" v-bind="forwarded">
    <template v-if="$slots.trigger || contentProps || has('content', 'title', 'description', 'footer')">
      <DrawerTrigger v-if="$slots.trigger" as-child>
        <slot name="trigger" v-bind="scope" />
      </DrawerTrigger>
      <DrawerContent v-bind="contentProps">
        <DrawerHeader v-if="has('title', 'description')">
          <DrawerTitle v-if="has('title')">
            <slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot>
          </DrawerTitle>
          <DrawerDescription v-if="has('description')">
            <slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot>
          </DrawerDescription>
        </DrawerHeader>
        <slot name="content" v-bind="scope">
          <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
        </slot>
        <DrawerFooter v-if="has('footer')">
          <slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot>
        </DrawerFooter>
      </DrawerContent>
    </template>
    <slot v-else v-bind="scope" />
  </DrawerRoot>
</template>
