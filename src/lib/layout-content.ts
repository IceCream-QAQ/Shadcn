import { Fragment, h, isVNode, type Component, type FunctionalComponent, type VNodeChild } from "vue"

function containsLayoutPart(node: VNodeChild, parts: readonly Component[]): boolean {
  if (Array.isArray(node)) return node.some(child => containsLayoutPart(child, parts))
  if (!isVNode(node)) return false
  if (node.type === Fragment) return containsLayoutPart(node.children as VNodeChild, parts)
  return parts.includes(node.type as Component)
}

// Evaluate the default slot once. Explicit parts already supply their own wrappers.
export const LayoutContent: FunctionalComponent<{ wrapper: Component; parts: readonly Component[]; wrapperProps?: Record<string, unknown> }> = (props, { slots }) => {
  const children = slots.default?.()
  return containsLayoutPart(children, props.parts) ? children : h(props.wrapper, props.wrapperProps, () => children)
}
LayoutContent.props = ["wrapper", "parts", "wrapperProps"]
