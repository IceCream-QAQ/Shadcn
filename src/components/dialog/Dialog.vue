<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { reactiveOmit } from "@vueuse/core"
import { mergeProps, nextTick, onBeforeUnmount, watch, type HTMLAttributes } from "vue"
import { DialogRoot, useForwardProps, type DialogRootProps, type DialogRootEmits } from "reka-ui"
import { useControllableState } from "../../lib/controllable.js"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import DialogTrigger from "./DialogTrigger.vue"
import DialogContent from "./DialogContent.vue"
import DialogHeader from "./DialogHeader.vue"
import DialogTitle from "./DialogTitle.vue"
import DialogDescription from "./DialogDescription.vue"
import DialogFooter from "./DialogFooter.vue"
import DialogScrollContent from "./DialogScrollContent.vue"

defineOptions({ name: "SDialog" })
type Scope = { open: boolean; close: () => void }
const props = withDefaults(defineProps<DialogRootProps & {
  locale?: LocaleValue
  content?: RenderContent<Scope>
  title?: RenderContent<Scope>
  description?: RenderContent<Scope>
  footer?: RenderContent<Scope>
  contentProps?: Omit<InstanceType<typeof DialogContent>["$props"], "onPartClosed"> & HTMLAttributes
  scrollable?: boolean
  width?: number | string
  maxWidth?: number | string
  centered?: boolean
  showCloseButton?: boolean
  dismissOnOutside?: boolean
  dismissOnEscape?: boolean
}>(), { modal: true, open: undefined, showCloseButton: undefined, dismissOnOutside: true, dismissOnEscape: true })
useComponentLocale(() => props.locale)
const emit = defineEmits<DialogRootEmits & { closed: [] }>()
const open = useControllableState(() => props.open, () => props.defaultOpen ?? false, value => emit("update:open", value))
const forwarded = useForwardProps(reactiveOmit(props, "locale", "content", "title", "description", "footer", "contentProps", "scrollable",
  "width", "maxWidth", "centered", "showCloseButton", "dismissOnOutside", "dismissOnEscape", "open", "defaultOpen"))
const has = useHasContent(props)
function length(value: number | string) { return typeof value === "number" ? value + "px" : value }
function panelProps() {
  const viewport = "calc(100% - 2rem)"
  return mergeProps({
    style: {
      width: props.width == null ? undefined : length(props.width),
      maxWidth: props.maxWidth != null ? `min(${length(props.maxWidth)}, ${viewport})` : props.width != null ? viewport : undefined,
    },
    onInteractOutside: (event: Event) => { if (!props.dismissOnOutside) event.preventDefault() },
    onEscapeKeyDown: (event: Event) => { if (!props.dismissOnEscape) event.preventDefault() },
  }, { ...props.contentProps }, props.showCloseButton === undefined ? {} : { showCloseButton: props.showCloseButton })
}
// Reka Presence emits after-leave on each actual surface, including its no-animation path.
let exiting: Set<"content" | "overlay"> | undefined
watch(open, (active, wasOpen) => {
  exiting = !active && wasOpen ? new Set(props.modal ? props.scrollable ? ["overlay"] : ["overlay", "content"] : ["content"]) : undefined
}, { flush: "sync" })
onBeforeUnmount(() => { exiting = undefined })
function partClosed(part: "content" | "overlay") {
  const cycle = exiting
  if (!cycle?.delete(part) || cycle.size) return
  nextTick(() => {
    if (exiting === cycle && !open.value) { exiting = undefined; emit("closed") }
  })
}
</script>

<template>
  <DialogRoot v-bind="forwarded" v-model:open="open" v-slot="scope">
    <DialogTrigger v-if="$slots.trigger" as-child><slot name="trigger" v-bind="scope" /></DialogTrigger>
    <component :is="scrollable && modal ? DialogScrollContent : DialogContent" v-bind="panelProps()" @part-closed="partClosed">
      <DialogHeader v-if="has('title', 'description')" :class="centered && 'sv:items-center sv:text-center sv:sm:text-center'">
        <DialogTitle v-if="has('title')"><slot name="title" v-bind="scope"><ContentOutlet :content="title" :scope="scope" /></slot></DialogTitle>
        <DialogDescription v-if="has('description')"><slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot></DialogDescription>
      </DialogHeader>
      <slot name="content" v-bind="scope"><slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot></slot>
      <DialogFooter v-if="has('footer')" :class="centered && 'sv:sm:justify-center'">
        <slot name="footer" v-bind="scope"><ContentOutlet :content="footer" :scope="scope" /></slot>
      </DialogFooter>
    </component>
  </DialogRoot>
</template>
