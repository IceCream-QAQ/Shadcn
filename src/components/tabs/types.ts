import type { PanelItem } from "../../lib/collection.js"
import type { BoundRenderContent, RenderContent } from "../../lib/render-content.js"

type TabFields = Omit<PanelItem, "content">

/** Tabs pass the pane value to content callbacks as well as named slots. */
export type TabItem = TabFields & { content?: RenderContent<TabScope> }

export interface TabScope {
  // Keep the item compatible with existing PanelItem renderers. Only Tabs
  // supply the extra value argument, not other consumers of PanelItem.
  item: TabFields & { content?: BoundRenderContent<{ item: PanelItem }> }
  value: PanelItem["value"]
}
