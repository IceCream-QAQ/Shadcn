import { useStorage } from "@vueuse/core"
import { inject, provide, type InjectionKey, type Ref } from "vue"
import { preferenceKey } from "./preference-key"

type ApiStyle = "composition" | "options"
const key: InjectionKey<Ref<ApiStyle>> = Symbol("docs-api-style")

export function provideApiStyle() {
  const style = useStorage<ApiStyle>(preferenceKey("api-style"), "composition", undefined, {
    initOnMounted: true,
    writeDefaults: false,
    serializer: {
      read: value => value === "options" ? "options" : "composition",
      write: value => value,
    },
  })
  provide(key, style)
  return style
}

export function useApiStyle() {
  const style = inject(key)
  if (!style) throw new Error("文档示例需要通过布局提供 API 风格。")
  return style
}
