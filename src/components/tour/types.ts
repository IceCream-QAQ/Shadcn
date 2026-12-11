import type { ComponentPublicInstance, MaybeRefOrGetter } from "vue"
import type { RenderContent } from "../../lib/render-content.js"

export interface TourStepScope { step: number; total: number }
export interface TourStepOptions {
  target: MaybeRefOrGetter<Element | ComponentPublicInstance | string | null | undefined>
  title?: RenderContent<TourStepScope>
  description?: RenderContent<TourStepScope>
  side?: "top" | "right" | "bottom" | "left"
}
