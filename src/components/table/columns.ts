import { Fragment, h, isVNode, type VNode, type VNodeChild } from "vue"
import { renderContent, type BoundRenderContent, type RenderContent } from "../../lib/render-content.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import TableFooter from "./TableFooter.vue"
import TableColumn from "./TableColumn.vue"
import TableHeader from "./TableHeader.vue"
import TableHead from "./TableHead.vue"
import TableBody from "./TableBody.vue"
import TableCell from "./TableCell.vue"
import TableRow from "./TableRow.vue"
import TableEmpty from "./TableEmpty.vue"
import OverflowCell from "./OverflowCell.vue"
import { cellLayout, type TableColumnLayout } from "./layout.js"

type FieldKey<Row> = Extract<keyof Row, string>

export interface ColumnDefinition<Row, Value = unknown, Key extends FieldKey<Row> = FieldKey<Row>> extends TableColumnLayout {
  prop?: Key
  key?: string
  label?: DisplayAble
  children?: readonly TableColumnOptions<Row>[]
  sortable?: boolean
  accessor?: (row: Row) => Value
  renderCell?: BoundRenderContent<TableCellScope<Row, NoInfer<Value>>>
  renderHeader?: RenderContent<TableHeaderScope<Row>>
  renderOverflow?: BoundRenderContent<TableCellScope<Row, NoInfer<Value>>>
}

type FieldColumn<Row> = {
  [Key in FieldKey<Row>]-?: ColumnDefinition<Row, Row[Key], Key> & { prop: Key; accessor?: never }
}[FieldKey<Row>]
type AccessorColumn<Row, Value> = ColumnDefinition<Row, Value> & { accessor: (row: Row) => Value }
type DisplayColumn<Row> = ColumnDefinition<Row> & { prop?: never; accessor?: never }

export type TableColumnOptions<Row = Record<string, any>, Value = unknown> =
  | FieldColumn<Row> | AccessorColumn<Row, Value> | DisplayColumn<Row>

/** Give each accessor its own inferred return type before combining the columns. */
export function createTableColumn<Row>() {
  function define<Value>(column: AccessorColumn<Row, Value>): AccessorColumn<Row, Value>
  function define(column: FieldColumn<Row> | DisplayColumn<Row>): FieldColumn<Row> | DisplayColumn<Row>
  function define(column: TableColumnOptions<Row>) { return column }
  return define
}

export interface TableCellScope<Row, Value = unknown> {
  row: Row
  rowIndex: number
  column: TableColumnOptions<Row>
  value: Value
}

/** Narrow the shared cell slot only when cellValue read this field directly. */
export function isTableFieldCell<Row, Key extends FieldKey<Row>>(
  cell: TableCellScope<Row>, prop: Key,
): cell is TableCellScope<Row, string extends keyof Row ? unknown : Row[Key]> {
  return cell.column.prop === prop && cell.column.accessor === undefined
}

export interface TableHeaderScope<Row> { column: TableColumnOptions<Row> }
export interface TableSort { key: string; order: "asc" | "desc" }
export interface TableCellSpan { rowspan?: number; colspan?: number }
export interface TableFooterScope<Row> { rows: readonly Row[]; columnCount: number }
export interface TableDataProps<Row> {
  caption?: DisplayAble
  cellSpan?: (scope: TableCellScope<Row>) => TableCellSpan | undefined
  data?: readonly Row[]
  // Resolve the row from data before contextually typing inline column callbacks.
  columns?: readonly NoInfer<TableColumnOptions<Row>>[]
  rowKey?: Extract<keyof Row, string> | ((row: Row) => PropertyKey)
  sort?: TableSort | null
  defaultSort?: TableSort | null
  empty?: RenderContent
  stickyHeader?: boolean
  maxHeight?: number | string
}
export interface TableSlots<Row> {
  default?: () => VNodeChild
  cell?: (scope: TableCellScope<Row>) => VNodeChild
  header?: (scope: TableHeaderScope<Row>) => VNodeChild
  caption?: () => VNodeChild
  footer?: (scope: TableFooterScope<Row>) => VNodeChild
  empty?: () => VNodeChild
  overflow?: (scope: TableCellScope<Row>) => VNodeChild
}

function declaredColumns<Row>(children: VNodeChild): TableColumnOptions<Row>[] {
  if (Array.isArray(children)) return children.flatMap(child => declaredColumns<Row>(child))
  if (!isVNode(children)) return []
  if (children.type === Fragment) return declaredColumns<Row>(children.children as VNodeChild)
  if (children.type !== TableColumn) return []
  const props = children.props ?? {}
  const slots = children.children as { default?: TableSlots<Row>["cell"]; header?: TableSlots<Row>["header"]; label?: TableSlots<Row>["header"]; cell?: TableSlots<Row>["cell"]; overflow?: TableSlots<Row>["overflow"]; columns?: () => VNodeChild } | null
  const cell = slots?.cell ?? slots?.default
  const header = slots?.header ?? slots?.label
  const overflow = props.showOverflowTooltip ?? props["show-overflow-tooltip"]
  return [{
    ...props,
    key: props.key === undefined ? undefined : String(props.key),
    children: slots?.columns ? declaredColumns<Row>(slots.columns()) : props.children,
    sortable: props.sortable === "" || props.sortable,
    minWidth: props.minWidth ?? props["min-width"],
    showOverflowTooltip: overflow === "" || overflow,
    renderOverflow: slots?.overflow ? (scope: TableCellScope<Row>) => slots.overflow!(scope) : props.renderOverflow ?? props["render-overflow"],
    renderCell: cell ? (scope: TableCellScope<Row>) => cell(scope) : props.renderCell ?? props["render-cell"],
    renderHeader: header ? (scope: TableHeaderScope<Row>) => header(scope) : props.renderHeader ?? props["render-header"],
  }]
}

function cellValue<Row>(column: TableColumnOptions<Row>, row: Row) {
  return column.accessor ? column.accessor(row) : column.prop === undefined ? undefined : row[column.prop]
}
function compare(a: unknown, b: unknown, collator: Intl.Collator) {
  return typeof a === "number" && typeof b === "number" ? a - b : collator.compare(String(a ?? ""), String(b ?? ""))
}

interface Header<Row> { column: TableColumnOptions<Row>; layout: TableColumnLayout; first: number; key: string; span: number; group: boolean }
function columnLayout<Row>(columns: readonly TableColumnOptions<Row>[]) {
  const levels: Header<Row>[][] = []
  const leaves: Header<Row>[] = []
  function visit(column: TableColumnOptions<Row>, depth: number, path: string, parent?: TableColumnLayout) {
    const layout = { width: column.width, minWidth: column.minWidth, align: column.align ?? parent?.align,
      fixed: column.fixed ?? parent?.fixed, showOverflowTooltip: column.showOverflowTooltip ?? parent?.showOverflowTooltip }
    const cell = { column, layout, first: leaves.length, key: column.key ?? column.prop ?? path, span: 1, group: !!column.children?.length }
    const level = levels[depth] ??= []
    level.push(cell)
    if (cell.group) {
      const start = leaves.length
      column.children!.forEach((child, index) => visit(child, depth + 1, path + "." + index, layout))
      cell.span = leaves.length - start
    } else leaves.push(cell)
  }
  columns.forEach((column, index) => visit(column, 0, String(index)))
  return { levels, leaves }
}

// Collect declarations during render, including v-if and v-for fragments. Order is identical in SSR and in the browser.
export function tableSections<Row>(props: TableDataProps<Row>, slots: TableSlots<Row>, sort: TableSort | null, setSort: (next: TableSort | null) => void, declarations: VNodeChild, locale: string, emptyLabel: string): VNode[] {
  const { levels, leaves } = columnLayout([...props.columns ?? [], ...declaredColumns<Row>(declarations)])
  const layouts = leaves.map(leaf => leaf.layout)
  let rows = props.data ?? []
  const orderBy = leaves.find(({ column, key }) => column.sortable && key === sort?.key)?.column
  if (orderBy && sort) {
    const direction = sort.order === "asc" ? 1 : -1
    const collator = new Intl.Collator(locale)
    rows = [...rows].sort((a, b) => direction * compare(cellValue(orderBy, a), cellValue(orderBy, b), collator))
  }
  function header({ column, layout, first, key, span, group }: Header<Row>, depth: number) {
    const sortable = !group && column.sortable
    const order = sort?.key === key ? sort.order : undefined
    const scope = { column }
    const content = column.renderHeader != null ? renderContent(column.renderHeader, scope)
      : slots.header?.(scope) ?? h(DisplayContent, { value: column.label ?? column.prop ?? "" })
    const toggle = () => setSort(order === "desc" ? null : { key, order: order === "asc" ? "desc" : "asc" })
    return h(TableHead, {
      key, scope: group ? "colgroup" : "col", colspan: group ? span : undefined,
      ...cellLayout(layout, layouts, first, span, !group),
      rowspan: !group && depth + 1 < levels.length ? levels.length - depth : undefined,
      "aria-sort": sortable ? (order === "asc" ? "ascending" : order === "desc" ? "descending" : "none") : undefined,
    }, () => sortable ? h("button", { type: "button", onClick: toggle }, [content, h("span", { "aria-hidden": true }, order === "asc" ? " ↑" : order === "desc" ? " ↓" : " ↕")]) : content)
  }
  function rowView(row: Row, rowIndex: number) {
    const key = typeof props.rowKey === "function" ? props.rowKey(row) : props.rowKey ? row[props.rowKey] as PropertyKey : rowIndex
    return h(TableRow, { key }, () => leaves.map(({ column, layout, first, key }) => {
      const value = cellValue(column, row)
      const scope = { row, rowIndex, column, value }
      const span = props.cellSpan?.(scope)
      if (span?.rowspan === 0 || span?.colspan === 0) return null
      const { renderCell, renderOverflow }: ColumnDefinition<Row> = column
      const content = () => renderCell != null ? renderContent(renderCell, scope) : slots.cell?.(scope) ?? String(value ?? "")
      const overflow = renderOverflow != null ? () => renderContent(renderOverflow, scope)
        : slots.overflow ? () => slots.overflow!(scope) : undefined
      return h(TableCell, { key, ...span, ...cellLayout(layout, layouts, first, span?.colspan) }, () =>
        layout.showOverflowTooltip ? h(OverflowCell, null, { default: content, overflow }) : content())
    }))
  }
  return [
    h(TableHeader, null, () => levels.map((level, depth) => h(TableRow, { key: depth }, () => level.map(cell => header(cell, depth))))),
    h(TableBody, null, () => rows.length ? rows.map(rowView) : h(TableEmpty, { colspan: Math.max(1, leaves.length) }, () =>
      slots.empty?.() ?? renderContent(props.empty ?? emptyLabel, {}))),
    ...(slots.footer ? [h(TableFooter, null, () => slots.footer?.({ rows, columnCount: leaves.length }))] : []),
  ]
}
