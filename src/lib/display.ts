import { Fragment, Text, cloneVNode, computed, defineAsyncComponent, defineComponent, h, isVNode, shallowRef, toRaw, warn, type ComputedRef, type FunctionalComponent, type PropType, type VNodeChild } from "vue"
import type { DisplayAble, DisplayValue } from "./display-able.js"

type Result = DisplayValue | Promise<DisplayValue>
type Boundary = FunctionalComponent<{}, {}, { default(scope: { label: DisplayValue }): VNodeChild; pending?(): VNodeChild }>

export function displayNode(value: DisplayValue): VNodeChild {
  if (typeof value === "string") return value
  if (Array.isArray(value)) return value.map(node => cloneVNode(node))
  return isVNode(value) ? cloneVNode(value) : h(toRaw(value))
}

export function displayText(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") return String(value)
  if (Array.isArray(value)) return value.map(displayText).join("")
  if (isVNode(value) && (value.type === Fragment || value.type === Text || typeof value.type === "string"))
    return displayText(value.children)
  return ""
}

function isFactory(source: DisplayAble): source is () => Result {
  return typeof source === "function" && source.length === 0
    && !("props" in source || "emits" in source || "displayName" in source || "__vccOpts" in source)
}

function isPromise(value: Result): value is Promise<DisplayValue> {
  return value != null && typeof (value as Promise<DisplayValue>).then === "function"
}

// A component's trigger, list, and search share a factory evaluation and an async boundary.
// Each promise owns its resolution, including during SSR and hydration.
export function createDisplayRenderer() {
  const getters = new WeakMap<() => Result, ComputedRef<Result>>()
  const promises = new WeakMap<Promise<DisplayValue>, ReturnType<typeof observe>>()
  const Pending: Boundary = (_, { slots }) => slots.pending?.()

  function read(source: DisplayAble): Result {
    if (!isFactory(source)) return source
    let result = getters.get(source)
    if (!result) {
      result = computed<Result>(() => source())
      getters.set(source, result)
    }
    return result.value
  }
  function observe(promise: Promise<DisplayValue>) {
    const resolved = shallowRef<DisplayValue>()
    const loaded = promise.then((label): Boundary => {
      resolved.value = label
      return (_, { slots }) => slots.default({ label })
    }, error => {
      warn("Could not resolve display content.", error)
      return Pending
    })
    return { resolved, component: defineAsyncComponent({ loader: () => loaded, loadingComponent: Pending, delay: 0 }) }
  }
  function boundary(promise: Promise<DisplayValue>) {
    let state = promises.get(promise)
    if (!state) {
      state = observe(promise)
      promises.set(promise, state)
    }
    return state
  }
  function resolved(source: DisplayAble) {
    const value = read(source)
    return isPromise(value) ? boundary(value).resolved.value : value
  }
  function render(source: DisplayAble, outlet: (value: DisplayValue) => VNodeChild = displayNode, pending?: () => VNodeChild): VNodeChild {
    function display(value: DisplayValue) {
      const valid = Array.isArray(value) ? value.every(isVNode)
        : typeof value === "string" || typeof value === "function" || (value !== null && typeof value === "object")
      if (valid) return outlet(value)
      warn("Display content must resolve to a string, Vue component, VNode or array of VNodes.")
      return pending?.()
    }
    const value = read(source)
    return isPromise(value)
      ? h(boundary(value).component, null, { default: ({ label }: { label: DisplayValue }) => display(label), pending })
      : display(value)
  }
  return { resolved, render }
}

export const DisplayContent = defineComponent({
  name: "DisplayContent",
  props: { value: null as unknown as PropType<DisplayAble> },
  setup(props) {
    const { render } = createDisplayRenderer()
    return () => props.value == null ? null : render(props.value)
  },
})
