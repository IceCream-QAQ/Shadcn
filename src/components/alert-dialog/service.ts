import { computed, inject, markRaw, shallowReactive, type ComputedRef, type InjectionKey } from "vue"
import type { RenderContent } from "../../lib/render-content.js"

export interface DialogActionScope { open: boolean; close: () => void }
export interface DialogOptions {
  title: RenderContent<DialogActionScope>
  description?: RenderContent<DialogActionScope>
  confirmLabel?: RenderContent<DialogActionScope>
  cancelLabel?: RenderContent<DialogActionScope>
  onConfirm?: (event: MouseEvent) => void
  onCancel?: (event: MouseEvent) => void
}
export interface DialogActions {
  confirm(options: string | DialogOptions): Promise<boolean>
  alert(options: string | DialogOptions): Promise<void>
}
interface DialogRequest {
  id: symbol
  kind: "confirm" | "alert"
  options: DialogOptions
  resolve: (accepted: boolean) => void
}
export const dialogHost = Symbol("dialog host")
export const dialogActionsKey: InjectionKey<DialogActions> = Symbol("dialog actions")
export interface DialogService extends DialogActions {
  readonly [dialogHost]: {
    current: ComputedRef<DialogRequest | undefined>
    attach(): () => void
    answer(request: DialogRequest, accepted: boolean): void
  }
}

export function createDialogService(): DialogService {
  const queue = shallowReactive<DialogRequest[]>([])
  let attached = false
  let disposed = false
  function enqueue(kind: DialogRequest["kind"], input: string | DialogOptions) {
    if (disposed || typeof document === "undefined") return Promise.resolve(false)
    const options = typeof input === "string" ? { title: input } : { ...input }
    return new Promise<boolean>(resolve => { queue.push({ id: Symbol(kind), kind, options, resolve }) })
  }
  return markRaw({
    confirm: input => enqueue("confirm", input),
    alert: async input => { await enqueue("alert", input) },
    [dialogHost]: {
      current: computed(() => queue[0]),
      attach() {
        if (attached) throw new Error("Each dialog service needs its own SDialogProvider.")
        attached = true
        disposed = false
        return () => {
          attached = false
          disposed = true
          for (const request of queue.splice(0)) request.resolve(false)
        }
      },
      answer(request, accepted) {
        if (queue[0] !== request) return
        queue.shift()
        request.resolve(accepted)
      },
    },
  } satisfies DialogService)
}

export function useDialog(): DialogActions {
  const actions = inject(dialogActionsKey)
  if (!actions) throw new Error("useDialog() requires an ancestor SDialogProvider.")
  return actions
}
