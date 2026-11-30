<script setup lang="ts">
import { cloneVNode, Comment, Fragment, h, Text, useId, type HTMLAttributes, type VNode } from "vue"
import { renderContent, useHasContent, type RenderContent } from "../../lib/render-content.js"
import FieldLabel from "./FieldLabel.vue"
import FieldDescription from "./FieldDescription.vue"
import FieldError from "./FieldError.vue"
import type { FieldVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { fieldVariants } from "./index.js"

defineOptions({ name: "SField" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  controlId?: string
  label?: RenderContent
  description?: RenderContent
  error?: RenderContent
  orientation?: FieldVariants["orientation"]
}>()
const slots = defineSlots<{
  default?(): VNode[]
  label?(): VNode[]
  description?(): VNode[]
  error?(): VNode[]
}>()
const has = useHasContent(props)
const generatedId = useId()

function flatten(nodes: VNode[]): VNode[] {
  return nodes.flatMap(node => node.type === Fragment && Array.isArray(node.children) ? flatten(node.children as VNode[]) : [node])
}

// Resolve the label and control from the same render, including user-supplied IDs during SSR.
function Content({ children }: { children: VNode[] }) {
  const label = has("label")
  const description = has("description")
  const invalid = has("error")
  if (!label && !description && !invalid && !props.controlId) return [null, children, null, null]

  const nodes = flatten(children)
  const index = nodes.findIndex(node => node.type !== Comment && node.type !== Text)
  const control = nodes[index]
  const inputProps = control?.props?.inputProps ?? control?.props?.["input-props"]
  const id = inputProps?.id || control?.props?.id || props.controlId || generatedId
  if (control) {
    const describedBy = [control.props?.["aria-describedby"], description && id + "-description", invalid && id + "-error"].filter(Boolean).join(" ")
    nodes[index] = cloneVNode(control, {
      id,
      "aria-describedby": describedBy || undefined,
      "aria-invalid": invalid || control.props?.["aria-invalid"],
    })
  }
  return [
    label ? h(FieldLabel, { for: id }, () => slots.label?.() ?? renderContent(props.label, {})) : null,
    nodes,
    description ? h(FieldDescription, { id: id + "-description" }, () => slots.description?.() ?? renderContent(props.description, {})) : null,
    invalid ? h(FieldError, { id: id + "-error" }, () => slots.error?.() ?? renderContent(props.error, {})) : null,
  ]
}
</script>

<template>
  <div
    data-sv-ui
    role="group"
    data-slot="field"
    :data-orientation="orientation"
    :data-invalid="has('error') || undefined"
    :class="cn(
      fieldVariants({ orientation }),
      props.class,
    )"
  >
    <Content :children="slots.default?.() ?? []" />
  </div>
</template>
