import type { ComponentPublicInstance, MaybeRefOrGetter } from "vue"
import type { RenderContent } from "../../lib/render-content.js"
import type { LocaleValue } from "../../locale/packs.js"

export interface TourStepScope { step: number; total: number }
export interface TourStepOptions {
  locale?: LocaleValue
  target: MaybeRefOrGetter<Element | ComponentPublicInstance | string | null | undefined>
  title?: RenderContent<TourStepScope>
  description?: RenderContent<TourStepScope>
  side?: "top" | "right" | "bottom" | "left"
}
