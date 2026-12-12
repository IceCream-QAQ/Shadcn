<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { DialogContentProps, DialogRootEmits, DialogRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { DialogRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import SheetTrigger from "./SheetTrigger.vue"
import SheetContent from "./SheetContent.vue"
import SheetHeader from "./SheetHeader.vue"
import SheetTitle from "./SheetTitle.vue"
import SheetDescription from "./SheetDescription.vue"
import SheetFooter from "./SheetFooter.vue"

defineOptions({ name: "SSheet" })
type Scope = { open: boolean; close: () => void }
const props = defineProps<DialogRootProps & {
  locale?: LocaleValue
  content?: RenderContent<Scope>
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
  contentProps?: DialogContentProps & HTMLAttributes & { side?: "top" | "right" | "bottom" | "left" }
}>()
useComponentLocale(() => props.locale)
const emits = defineEmits<DialogRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "locale", "content", "title", "description", "footer", "contentProps"), emits)
const has = useHasContent(props)
</script>

<template>
  <DialogRoot v-slot="scope" data-sv-ui data-slot="sheet" v-bind="forwarded">
    <SheetTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" v-bind="scope" />
    </SheetTrigger>
    <SheetContent v-bind="contentProps">
      <SheetHeader v-if="has('title', 'description')">
        <SheetTitle v-if="has('title')">
          <slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot>
        </SheetTitle>
        <SheetDescription v-if="has('description')">
          <slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot>
        </SheetDescription>
      </SheetHeader>
      <slot name="content" v-bind="scope">
        <slot v-bind="scope">
          <div v-if="content != null" data-sv-ui data-slot="sheet-body" class="sv:min-w-0 sv:px-4">
            <ContentOutlet :content="content" :scope="scope" />
          </div>
        </slot>
      </slot>
      <SheetFooter v-if="has('footer')">
        <slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot>
      </SheetFooter>
    </SheetContent>
  </DialogRoot>
</template>
