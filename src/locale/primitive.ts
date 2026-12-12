import { h, type Component, type FunctionalComponent } from "vue"
import { useForwardExpose } from "reka-ui"
import ConfigProvider from "../components/config-provider/ConfigProvider.vue"

/** Keep the primitive's props, slots, events and forwarded element while supplying its translations on demand. */
export function useLocaleRoot<T extends Component>(primitive: T): T {
  const { forwardRef } = useForwardExpose()
  const Root: FunctionalComponent = (_, { attrs, slots }) => h(ConfigProvider, null, {
    default: ({ locale }: { locale: string }) => h(primitive, { lang: locale, ...attrs, ref: forwardRef }, slots),
  })
  Root.inheritAttrs = false
  return Root as unknown as T
}
