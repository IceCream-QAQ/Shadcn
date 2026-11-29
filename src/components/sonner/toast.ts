import { cloneVNode, isVNode, type VNode } from "vue"
import { renderContent, type ContentComponent } from "../../lib/render-content.js"
import { toast as sonner, type ExternalToast } from "vue-sonner"

type Message = Parameters<typeof sonner>[0]
export type ToastContent = Message | VNode | ContentComponent
type Options = Omit<ExternalToast, "description"> & { description?: ToastContent }

function message(value: ToastContent): Message {
  if (isVNode(value)) return () => cloneVNode(value)
  if (value && typeof value === "object" && "component" in value) return () => renderContent(value, {})
  return value
}
function withContent(send: typeof sonner.success) {
  return (title: ToastContent, options?: Options) => {
    const { description, ...rest } = options ?? {}
    return send(message(title), description === undefined ? rest : { ...rest, description: message(description) })
  }
}
export const toast = Object.assign(withContent(sonner), {
  ...sonner,
  success: withContent(sonner.success), info: withContent(sonner.info), warning: withContent(sonner.warning),
  error: withContent(sonner.error), message: withContent(sonner.message), loading: withContent(sonner.loading),
})
