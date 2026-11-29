import { Fragment, h, isVNode, type VNode, type VNodeChild } from "vue"
import { renderContent, type RenderContent } from "../../lib/render-content.js"
import TableColumn from "./TableColumn.vue"
import TableHeader from "./TableHeader.vue"
import TableHead from "./TableHead.vue"
import TableBody from "./TableBody.vue"
import TableCell from "./TableCell.vue"
import TableRow from "./TableRow.vue"
import TableEmpty from "./TableEmpty.vue"

export interface TableColumnOptions<Row = Record<string, any>> {
  prop?: Extract<keyof Row, string>
  key?: string
  label?: string
  children?: readonly TableColumnOptions<Row>[]
  sortable?: boolean
  accessor?: (row: Row) => unknown
  renderCell?: RenderContent<TableCellScope<Row>>
  renderHeader?: RenderContent<TableHeaderScope<Row>>
}
export interface TableCellScope<Row> {
  row: Row
  rowIndex: number
  column: TableColumnOptions<Row>
  value: unknown
}
export interface TableHeaderScope<Row> { column: TableColumnOptions<Row> }
export interface TableSort { key: string; order: "asc" | "desc" }
export interface TableDataProps<Row> {
  data?: readonly Row[]
  columns?: readonly TableColumnOptions<Row>[]
  rowKey?: Extract<keyof Row, string> | ((row: Row) => PropertyKey)
  sort?: TableSort | null
  defaultSort?: TableSort | null
  empty?: RenderContent
}
export interface TableSlots<Row> {
  default?: () => VNodeChild
  cell?: (scope: TableCellScope<Row>) => VNodeChild
  header?: (scope: TableHeaderScope<Row>) => VNodeChild
  empty?: () => VNodeChild
}

function declaredColumns<Row>(children: VNodeChild): TableColumnOptions<Row>[] {
  if (Array.isArray(children)) return children.flatMap(child => declaredColumns<Row>(child))
  if (!isVNode(children)) return []
  if (children.type === Fragment) return declaredColumns<Row>(children.children as VNodeChild)
  if (children.type !== TableColumn) return []
  const props = children.props ?? {}
  const slots = children.children as { default?: TableSlots<Row>["cell"]; header?: TableSlots<Row>["header"]; columns?: () => VNodeChild } | null
  return [{
    ...props,
    key: props.key === undefined ? undefined : String(props.key),
    children: slots?.columns ? declaredColumns<Row>(slots.columns()) : props.children,
    sortable: props.sortable === "" || props.sortable,
    renderCell: slots?.default ?? props.renderCell ?? props["render-cell"],
    renderHeader: slots?.header ?? props.renderHeader ?? props["render-header"],
  }]
}

function cellValue<Row>(column: TableColumnOptions<Row>, row: Row) {
  return column.accessor ? column.accessor(row) : column.prop === undefined ? undefined : row[column.prop]
}
function compare(a: unknown, b: unknown) {
  return typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? ""))
}

interface Header<Row> { column: TableColumnOptions<Row>; key: string; span: number; group: boolean }
function columnLayout<Row>(columns: readonly TableColumnOptions<Row>[]) {
  const levels: Header<Row>[][] = []
  const leaves: Header<Row>[] = []
  function visit(column: TableColumnOptions<Row>, depth: number, path: string) {
    const cell = { column, key: column.key ?? column.prop ?? path, span: 1, group: !!column.children?.length }
    const level = levels[depth] ??= []
    level.push(cell)
    if (cell.group) {
      const start = leaves.length
      column.children!.forEach((child, index) => visit(child, depth + 1, path + "." + index))
      cell.span = leaves.length - start
    } else leaves.push(cell)
  }
  columns.forEach((column, index) => visit(column, 0, String(index)))
  return { levels, leaves }
}

// Collect declarations during render, including v-if and v-for fragments. Order is identical in SSR and in the browser.
export function tableSections<Row>(props: TableDataProps<Row>, slots: TableSlots<Row>, sort: TableSort | null, setSort: (next: TableSort | null) => void): VNode[] {
  const { levels, leaves } = columnLayout([...props.columns ?? [], ...declaredColumns<Row>(slots.default?.())])
  let rows = props.data ?? []
  const orderBy = leaves.find(({ column, key }) => column.sortable && key === sort?.key)?.column
  if (orderBy && sort) {
    const direction = sort.order === "asc" ? 1 : -1
    rows = [...rows].sort((a, b) => direction * compare(cellValue(orderBy, a), cellValue(orderBy, b)))
  }
  function header({ column, key, span, group }: Header<Row>, depth: number) {
    const sortable = !group && column.sortable
    const order = sort?.key === key ? sort.order : undefined
    const scope = { column }
    const content = column.renderHeader != null ? renderContent(column.renderHeader, scope)
      : slots.header?.(scope) ?? column.label ?? column.prop ?? ""
    const toggle = () => setSort(order === "desc" ? null : { key, order: order === "asc" ? "desc" : "asc" })
    return h(TableHead, {
      key, scope: group ? "colgroup" : "col", colspan: group ? span : undefined,
      rowspan: !group && depth + 1 < levels.length ? levels.length - depth : undefined,
      "aria-sort": sortable ? (order === "asc" ? "ascending" : order === "desc" ? "descending" : "none") : undefined,
    }, () => sortable ? h("button", { type: "button", onClick: toggle }, [content, h("span", { "aria-hidden": true }, order === "asc" ? " ↑" : order === "desc" ? " ↓" : " ↕")]) : content)
  }
  function rowView(row: Row, rowIndex: number) {
    const key = typeof props.rowKey === "function" ? props.rowKey(row) : props.rowKey ? row[props.rowKey] as PropertyKey : rowIndex
    return h(TableRow, { key }, () => leaves.map(({ column, key }) => {
      const value = cellValue(column, row)
      const scope = { row, rowIndex, column, value }
      return h(TableCell, { key }, () => column.renderCell != null
        ? renderContent(column.renderCell, scope) : slots.cell?.(scope) ?? String(value ?? ""))
    }))
  }
  return [
    h(TableHeader, null, () => levels.map((level, depth) => h(TableRow, { key: depth }, () => level.map(cell => header(cell, depth))))),
    h(TableBody, null, () => rows.length ? rows.map(rowView) : h(TableEmpty, { colspan: Math.max(1, leaves.length) }, () =>
      slots.empty?.() ?? renderContent(props.empty ?? "No results.", {}))),
  ]
}
