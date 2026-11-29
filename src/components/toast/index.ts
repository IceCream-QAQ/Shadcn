import type { ToastRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"

export { default as SToast, default as Toast } from "./Toast.vue"
export { default as SToastAction, default as ToastAction } from "./ToastAction.vue"
export { default as SToastClose, default as ToastClose } from "./ToastClose.vue"
export { default as SToastDescription, default as ToastDescription } from "./ToastDescription.vue"
export { default as SToastToaster, default as SToaster, default as Toaster } from "./Toaster.vue"
export { default as SToastProvider, default as ToastProvider } from "./ToastProvider.vue"
export { default as SToastTitle, default as ToastTitle } from "./ToastTitle.vue"
export { default as SToastViewport, default as ToastViewport } from "./ToastViewport.vue"
export { toast, useToast } from "./use-toast.js"
export type { ToastRenderScope, ToasterToast } from "./use-toast.js"

import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export const toastVariants = cva(
  "sv:group sv:pointer-events-auto sv:relative sv:flex sv:w-full sv:items-center sv:justify-between sv:space-x-2 sv:overflow-hidden sv:rounded-md sv:border sv:p-4 sv:pr-6 sv:shadow-lg sv:transition-all sv:data-[swipe=cancel]:translate-x-0 sv:data-[swipe=end]:translate-x-[var(--reka-toast-swipe-end-x)] sv:data-[swipe=move]:translate-x-[var(--reka-toast-swipe-move-x)] sv:data-[swipe=move]:transition-none sv:data-[state=open]:animate-in sv:data-[state=closed]:animate-out sv:data-[swipe=end]:animate-out sv:data-[state=closed]:fade-out-80 sv:data-[state=closed]:slide-out-to-right-full sv:data-[state=open]:slide-in-from-top-full sv:data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "sv:border sv:bg-background sv:text-foreground",
        destructive:
                    "sv-destructive sv:group sv:border-destructive sv:bg-destructive sv:text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

type ToastVariants = VariantProps<typeof toastVariants>

export interface ToastProps extends ToastRootProps {
  class?: HTMLAttributes["class"]
  variant?: ToastVariants["variant"]
  onOpenChange?: ((value: boolean) => void) | undefined
}
