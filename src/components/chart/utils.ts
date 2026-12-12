import type { ChartConfig } from "./index.js"
import { isClient } from "@vueuse/core"
import { getCurrentInstance, h, hasInjectionContext, render } from "vue"
import { useComponentLocale } from "../../locale/context.js"
import { zhCN } from "../../locale/packs.js"
import ConfigProvider from "../config-provider/ConfigProvider.vue"

interface Constructor<P = any> {
  __isFragment?: never
  __isTeleport?: never
  __isSuspense?: never
  new (...args: any[]): {
    $props: P
  }
}

export function componentToString<P>(config: ChartConfig, component: Constructor<P>, props?: P) {
  if (!isClient)
    return

  const pack = hasInjectionContext() ? useComponentLocale().pack : undefined
  const app = getCurrentInstance()?.appContext

  // https://unovis.dev/docs/auxiliary/Crosshair#component-props
  return (_data: any, x: number | Date) => {
    const data = "data" in _data ? _data.data : _data
    const vnode = h(ConfigProvider, { locale: pack?.value ?? zhCN }, () => h<unknown>(component, { ...props, payload: data, config, x }))
    if (app) vnode.appContext = app
    const div = document.createElement("div")
    render(vnode, div)
    const html = div.innerHTML
    render(null, div)
    return html
  }
}
