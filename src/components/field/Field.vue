<script setup lang="ts">
import { cloneVNode, Comment, computed, Fragment, h, inject, Text, useId, type HTMLAttributes, type VNode } from "vue"
import { renderContent, useHasContent, type RenderContent } from "../../lib/render-content.js"
import FieldLabel from "./FieldLabel.vue"
import FieldContent from "./FieldContent.vue"
import FieldDescription from "./FieldDescription.vue"
import FieldError from "./FieldError.vue"
import type { FieldControlAttributes } from "./types.js"
import type { FieldVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { fieldVariants } from "./index.js"
import { fieldLayoutKey } from "./layout.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"

defineOptions({ name: "SField" })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
  controlId?: string
  label?: RenderContent
  description?: RenderContent
  errors?: readonly (string | { message?: string } | undefined)[]
  error?: RenderContent
  orientation?: FieldVariants["orientation"]
  required?: boolean
}>(), { required: undefined })
useComponentLocale(() => props.locale)
const group = inject(fieldLayoutKey, undefined)
const orientation = computed(() => props.orientation ?? group?.value.orientation)
const slots = defineSlots<{
  default?(): VNode[]
  control?(scope: { controlProps: FieldControlAttributes }): VNode[]
  label?(): VNode[]
  description?(): VNode[]
  error?(): VNode[]
}>()
const has = useHasContent(props)
const generatedId = useId()
const messages = computed(() => {
  const text = (props.errors ?? []).map(error => typeof error === "string" ? error : error?.message)
  return [...new Set(text.filter((message): message is string => !!message))]
})
const hasError = () => has("error") || messages.value.length > 0

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap(node => node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node])
}

// Resolve the label and control from the same render, including user-supplied IDs during SSR.
function Content() {
  const children = slots.control ? [] : slots.default?.() ?? []
  const label = has("label")
  const description = has("description")
  const invalid = hasError()
  if (!label && !description && !invalid && !props.controlId && !slots.control && props.required === undefined && !group?.value.hasColumn) return [null, children, null, null]

  const nodes = flatten(children)
  const index = nodes.findIndex(node => node.type !== Comment && node.type !== Text)
  const control = nodes[index]
  const inputProps = control?.props?.inputProps ?? control?.props?.["input-props"]
  const id = inputProps?.id || control?.props?.id || props.controlId || generatedId
  const descriptions = [control?.props?.["aria-describedby"], description && id + "-description", invalid && id + "-error"].filter(Boolean)
  const bindings = {
    ...(props.required === undefined ? {} : { required: props.required }),
    id, "aria-describedby": [...new Set(descriptions.join(" ").split(/\s+/).filter(Boolean))].join(" ") || undefined,
    "aria-invalid": invalid || control?.props?.["aria-invalid"],
  }
  if (control) nodes[index] = cloneVNode(control, bindings)
  const required = props.required ?? (inputProps?.required ?? control?.props?.required)
  const title = label ? h(FieldLabel, { for: id }, () => [
    required === true || required === "" ? h("span", { "data-sv-ui": "", "data-slot": "field-required", "aria-hidden": true, class: "sv:text-destructive" }, "*") : null,
    slots.label?.() ?? renderContent(props.label, {}),
  ]) : null
  const body = () => [
    slots.control ? slots.control({ controlProps: bindings }) : nodes,
    description ? h(FieldDescription, { id: id + "-description" }, () => slots.description?.() ?? renderContent(props.description, {})) : null,
    invalid ? h(FieldError, { id: id + "-error", errors: messages.value },
      has("error") ? () => slots.error?.() ?? renderContent(props.error, {}) : undefined) : null,
  ]
  return [title, orientation.value && orientation.value !== "vertical" ? h(FieldContent, null, body) : body()]
}
</script>

<template>
  <div
    data-sv-ui
    role="group"
    data-slot="field"
    :data-orientation="orientation"
    :data-label-column="group?.hasColumn ? orientation : undefined"
    :data-invalid="hasError() || undefined"
    :class="cn(
      fieldVariants({ orientation }),
      props.class,
    )"
  >
    <Content />
  </div>
</template>
