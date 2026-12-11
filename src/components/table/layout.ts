import { onBeforeUnmount, onMounted, type CSSProperties, type Ref } from "vue"

export interface TableColumnLayout {
  width?: number | string
  minWidth?: number | string
  align?: "start" | "center" | "end" | "left" | "right"
  fixed?: "left" | "right" | "start" | "end"
  showOverflowTooltip?: boolean
}
export function cssSize(size: number | string | undefined) { return typeof size === "number" ? size + "px" : size }

export function cellLayout(layout: TableColumnLayout, leaves: readonly TableColumnLayout[], first: number, span = 1, leafHeader = false) {
  const last = Math.min(first + span, leaves.length) - 1
  const fixed = leaves[first]?.fixed
  const pinned = fixed && (span === 1 || leaves.slice(first, last + 1).every(leaf => leaf.fixed === fixed)) ? fixed : undefined
  const style: CSSProperties = { width: cssSize(layout.width), minWidth: cssSize(layout.minWidth ?? layout.width), textAlign: layout.align }
  if (pinned) {
    const offset = (index: number) => `var(--sv-table-inset-${index}, 0px)`
    const edge = pinned === "start" ? "insetInlineStart" : pinned === "end" ? "insetInlineEnd" : pinned
    style[edge] = first === last ? offset(first) : `min(${offset(first)}, ${offset(last)})`
  }
  return {
    style, "data-fixed": pinned, "data-sv-leaf": leafHeader && pinned ? first : undefined,
    class: pinned ? "sv:sticky sv:z-[1] sv:bg-card sv:text-card-foreground" : undefined,
  }
}

// Sticky offsets use rendered leaf widths, including automatic sizing, hidden columns and grouped headers.
export function usePinnedColumns(element: Ref<HTMLTableElement | null>) {
  let cleanup: (() => void) | undefined
  onMounted(() => {
    const table = element.value!
    let headers: HTMLTableCellElement[] = []
    let previous = new Map<string, string>()
    let frame = 0
    function measure() {
      frame = 0
      const rtl = getComputedStyle(table).direction === "rtl"
      const measures = headers.map(cell => ({
        index: Number(cell.dataset.svLeaf), width: cell.getBoundingClientRect().width,
        left: cell.dataset.fixed === "left" || cell.dataset.fixed === (rtl ? "end" : "start"),
      })).sort((a, b) => rtl ? b.index - a.index : a.index - b.index)
      const next = new Map<string, string>()
      for (const side of [measures.filter(cell => cell.left), measures.filter(cell => !cell.left).reverse()]) {
        let offset = 0
        for (const cell of side) {
          next.set("--sv-table-inset-" + cell.index, offset + "px")
          offset += cell.width
        }
      }
      for (const [key, value] of next) if (previous.get(key) !== value) table.style.setProperty(key, value)
      for (const key of previous.keys()) if (!next.has(key)) table.style.removeProperty(key)
      previous = next
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure) }
    const size = new ResizeObserver(schedule)
    const changes = new MutationObserver(connect)
    function connect() {
      changes.disconnect()
      size.disconnect()
      changes.observe(table, { childList: true, attributes: true, attributeFilter: ["dir", "class"] })
      const head = table.tHead
      headers = head ? Array.from(head.querySelectorAll<HTMLTableCellElement>("th[data-sv-leaf]")).filter(cell => cell.closest("thead") === head) : []
      if (head) changes.observe(head, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-sv-leaf", "data-fixed"] })
      if (headers.length) {
        for (let parent = table.parentElement; parent; parent = parent.parentElement)
          changes.observe(parent, { attributes: true, attributeFilter: ["dir", "class", "style"] })
        for (const cell of headers) size.observe(cell)
      }
      if (headers.length || previous.size) schedule()
    }
    connect()
    cleanup = () => { changes.disconnect(); size.disconnect(); cancelAnimationFrame(frame) }
  })
  onBeforeUnmount(() => cleanup?.())
}
