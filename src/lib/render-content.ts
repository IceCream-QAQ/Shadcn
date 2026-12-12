import { cloneVNode, computed, defineComponent, h, isVNode, resolveComponent, toRaw, useSlots, type Component, type ComponentOptions, type FunctionalComponent, type VNode, type VNodeChild, type PropType } from "vue"

import { DisplayContent } from "./display.js"
import type { DisplayAble, DisplayValue } from "./display-able.js"

export interface ContentComponent { component: Component | string; props?: Record<string, unknown> }

/** Render callbacks and registered components receive the same props as the corresponding slot. */
export type RenderContent<Scope extends object = Record<string, never>> =
  | Promise<DisplayValue> | VNode | string | number | null | undefined | VNodeChild[]
  | ComponentOptions | Extract<Component, abstract new (...args: any) => any>
  | ContentComponent
  | ((scope: Scope, context: Parameters<FunctionalComponent>[1]) => VNodeChild | DisplayValue | Promise<DisplayValue>)

// An option or column travels with its own renderer. Keep the callback's
// contextual type while allowing different item types in the same collection.
type BoundCallback<T> = T extends (...args: infer Args) => infer Result ? { render(...args: Args): Result }["render"] : T
export type BoundRenderContent<Scope extends object> = BoundCallback<RenderContent<Scope>>

// Evaluate a factory once per reactive change, including promises returned by non-async functions.
type Renderer = (scope: any, context: Parameters<FunctionalComponent>[1]) => VNodeChild | DisplayValue | Promise<DisplayValue>

const CallbackContent = defineComponent({
  inheritAttrs: false,
  props: {
    source: { type: Function as PropType<Renderer>, required: true },
    scope: { type: Object, required: true },
  },
  setup(props, context) {
    const value = computed(() => props.source(props.source.length ? props.scope : {}, context))
    return () => {
      const result = value.value
      if (isPromise(result)) return h(DisplayContent, { value: result as DisplayAble })
      if (result && typeof result === "object" && !isVNode(result) && !Array.isArray(result)) return h(toRaw(result as Component))
      if (typeof result === "function") return h(result as Component)
      return result
    }
  },
})

function isPromise(value: unknown): value is Promise<DisplayValue> {
  return !!value && typeof (value as Promise<DisplayValue>).then === "function"
}

/** Called during render so adding or removing a conditional slot also updates its wrapper. */
export function useHasContent<P extends object>(props: P) {
  const slots = useSlots()
  return (...names: (keyof P & string)[]) => names.some(name => slots[name] || props[name] != null)
}

export function renderContent<Scope extends object>(content: RenderContent<Scope>, scope: Scope): VNodeChild {
  if (isPromise(content)) return h(DisplayContent, { value: content as DisplayAble })
  if (typeof content === "function" && content.length < 2 && !("props" in content || "emits" in content || "displayName" in content || "__vccOpts" in content)) {
    return h(CallbackContent, { source: content as Renderer, scope })
  }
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
