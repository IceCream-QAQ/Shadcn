import { cloneVNode, Comment, Fragment, h, Text, isVNode, type Component, type VNode, type VNodeChild } from "vue"

export function declarationNodes(children: VNodeChild, allowed: readonly Component[]): VNode[] {
  if (Array.isArray(children)) return children.flatMap(child => declarationNodes(child, allowed))
  if (!isVNode(children)) return []
  if (children.type === Fragment) return declarationNodes(children.children as VNodeChild, allowed)
  return allowed.includes(children.type as Component) ? [children] : []
}

export const RenderNodes = ({ nodes }: { nodes: VNode[] }) => nodes

export function declarationSlot(node: VNode, name: string): ((scope?: any) => VNodeChild) | undefined {
  const children = node.children
  if (children && typeof children === "object" && !Array.isArray(children)) {
    const slot = children[name]
    if (typeof slot === "function") return scope => slot(scope)
  } else if (name === "default" && children != null) {
    return () => children
  }
}

/** Top-level slot children, including native elements and text, with template fragments flattened. */
export function slotNodes(children: VNodeChild, parentKey?: string): VNode[] {
  const nodes = Array.isArray(children) ? children : [children]
  return nodes.flatMap((child, index): VNode[] => {
    if (child == null || typeof child === "boolean") return []
    if (Array.isArray(child)) return slotNodes(child, parentKey)
    const node = isVNode(child) ? child : h(Text, null, String(child))
    if (node.type === Comment || (node.type === Text && !String(node.children).trim())) return []
    const key = parentKey === undefined ? node.key : JSON.stringify([parentKey, String(node.key ?? index)])
    if (node.type === Fragment) return slotNodes(node.children as VNodeChild, key == null ? undefined : String(key))
    return [parentKey === undefined || key == null ? node : cloneVNode(node, { key })]
  })
}
