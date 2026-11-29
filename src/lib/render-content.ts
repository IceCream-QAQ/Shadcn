import { cloneVNode, h, isVNode, resolveComponent, toRaw, useSlots, type Component, type ComponentOptions, type FunctionalComponent, type VNode, type VNodeChild } from "vue"

export interface ContentComponent { component: Component | string; props?: Record<string, unknown> }

/** Render callbacks and registered components receive the same props as the corresponding slot. */
export type RenderContent<Scope extends object = Record<string, never>> =
  | VNode | string | number | null | undefined | VNodeChild[]
  | ComponentOptions
  | ContentComponent
  | ((scope: Scope) => VNodeChild)

/** Called during render so adding or removing a conditional slot also updates its wrapper. */
export function useHasContent<P extends object>(props: P) {
  const slots = useSlots()
  return (...names: (keyof P & string)[]) => names.some(name => slots[name] || props[name] != null)
}

export function renderContent<Scope extends object>(content: RenderContent<Scope>, scope: Scope): VNodeChild {
  if (typeof content === "function") return h(content as FunctionalComponent<Scope>, { ...scope })
  if (isVNode(content)) return cloneVNode(content)
  if (content && typeof content === "object" && !Array.isArray(content)) {
    if ("component" in content) {
      const component = typeof content.component === "string" ? resolveComponent(content.component) : toRaw(content.component)
      return h(component, { ...scope, ...content.props })
    }
    return h(toRaw(content), { ...scope })
  }
  return content
}

// Public props retain their concrete scope. This internal outlet also works during SSR.
export const ContentOutlet: FunctionalComponent<{ content?: RenderContent<any>; scope?: object }> =
  ({ content, scope }, { slots }) => content == null ? slots.default?.() : renderContent(content, scope ?? {})
ContentOutlet.props = ["content", "scope"]
ContentOutlet.inheritAttrs = false
