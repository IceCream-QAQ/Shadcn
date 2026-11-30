import type { PrimitiveProps } from "reka-ui"
import type { PanelItem } from "../../lib/collection.js"

export interface BreadcrumbEntry extends PanelItem, PrimitiveProps {
  current?: boolean
  ellipsis?: boolean
  onClick?: (event: MouseEvent) => void
}
