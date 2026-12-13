import { expect, test } from "bun:test"
import { createSSRApp, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("tab renderers receive the pane value and the root slot receives the active model", async () => {
  const label = ({ item, value }: ui.TabScope) => h("strong", `${item.value}/${value}`)
  const content = ({ item, value }: ui.TabScope) => h("i", `${item.label}/${value}`)
  const html = await render(() => h("main", [
    h(ui.STabs, { modelValue: 0, ariaLabel: "Configured", renderLabel: label, items: [{ value: 0, label: "Zero", content }] }),
    h(ui.STabs, { modelValue: "a", "aria-label": "Declared" }, {
      default: ({ modelValue }: { modelValue: string }) => h(ui.STabPane, { value: "a", label: modelValue, content }, { label }),
    }),
  ]))
  for (const piece of ['aria-label="Configured"', 'aria-label="Declared"', "<strong>0/0</strong>", "<i>Zero/0</i>", "<strong>a/a</strong>", "<i>a/a</i>"])
    expect(html).toContain(piece)
})

test("collection and overlay subpaths only export their semantic components", async () => {
  const surfaces = {
    accordion: ["SAccordion", "SAccordionItem"], breadcrumb: ["SBreadcrumb", "SBreadcrumbItem"],
    carousel: ["SCarousel", "SCarouselItem"], tabs: ["STabPane", "STabs"],
    command: ["SCommand", "SCommandDialog", "SCommandGroup", "SCommandItem"],
    calendar: ["SCalendar"], "range-calendar": ["SRangeCalendar"], pagination: ["SPagination"],
    dialog: ["SDialog"], "alert-dialog": ["SAlertDialog", "SDialogProvider"], drawer: ["SDrawer"], sheet: ["SSheet"],
    popover: ["SPopover", "SPopconfirm"], "hover-card": ["SHoverCard"], tooltip: ["STooltip", "STooltipProvider"],
    collapsible: ["SCollapsible"], "dropdown-menu": ["SDropdownMenu", "SMenuItem", "SMenuGroup", "SSubMenu"],
    "context-menu": ["SContextMenu", "SMenuItem", "SMenuGroup", "SSubMenu"],
    menubar: ["SMenubar", "SMenuItem", "SMenuGroup", "SSubMenu"],
    "navigation-menu": ["SNavigationMenu", "SMenuItem", "SSubMenu"],
    sidebar: ["SSidebar", "SSidebarGroup", "SSidebarMenuItem", "SSidebarProvider", "SSidebarTrigger", "SSidebarInset"],
  }
  for (const [group, names] of Object.entries(surfaces)) {
    const module = await import("@icecreamqaq/shadcn/" + group)
    expect(Object.keys(module).filter(key => /^S[A-Z]/.test(key)).sort(), group).toEqual(names.sort())
  }
})

test("data and fragment declarations create linked tabs and accordion panels during SSR", async () => {
  const item = { value: "first", label: async () => h("b", "First"), content: Promise.resolve([h("em", "Panel")]) }
  for (const declared of [false, true]) {
    const html = await render(() => h("main", [
      h(ui.STabs, { ariaLabel: "Topics", defaultValue: "first", items: declared ? undefined : [item] },
        declared ? () => h(Fragment, [h(ui.STabPane, item), h("aside", "Invalid declaration")]) : {}),
      h(ui.SAccordion, { type: "single", defaultValue: "first", items: declared ? undefined : [item] },
        declared ? () => h(ui.SAccordionItem, item) : {}),
    ]))
    expect(html).toContain('role="tablist"')
    expect(html).toContain('aria-label="Topics"')
    expect(html.match(/<b>First<\/b>/g)).toHaveLength(2)
    expect(html.match(/<em>Panel<\/em>/g)).toHaveLength(2)
    expect(html).not.toContain("Invalid declaration")
  }
})

test("breadcrumbs insert only the separators between accepted declarations and slots override rich labels", async () => {
  const html = await render(() => h(ui.SBreadcrumb, null, {
    default: () => [h(ui.SBreadcrumbItem, { href: "/home", label: "Fallback" }, { label: () => h("b", "Home") }),
      h(Fragment, [h("span", "Ignored"), h(ui.SBreadcrumbItem, { current: true, label: async () => "Folder" })])],
    separator: ({ index }: { index: number }) => h("i", String(index)),
  }))
  for (const text of ['href="/home"', "<b>Home</b>", "<i>1</i>", 'aria-current="page"', "Folder"]) expect(html).toContain(text)
  expect(html.match(/data-slot="breadcrumb-item"/g)).toHaveLength(2)
  expect(html.match(/data-slot="breadcrumb-separator"/g)).toHaveLength(1)
  expect(html).not.toContain("Ignored")
  expect(html).not.toContain("Fallback")
})

test("command, menu and sidebar declarations render metadata and async labels without layout wrappers", async () => {
  const html = await render(() => h("main", [
    h(ui.SCommand, { placeholder: "Search" }, () => h(ui.SCommandGroup, { label: "Tools" }, () =>
      h(ui.SCommandItem, { value: 0, label: async () => h("strong", "Open"), shortcut: "G" }))),
    h(ui.SMenu, { defaultValue: 0 }, () => h(ui.SSubMenu, { value: "root", defaultOpen: true, label: "Root" },
      () => h(ui.SMenuItem, { value: 0, label: () => [h("em", "Home")] }))),
    h(ui.SSidebarProvider, {}, () => h(ui.SSidebar, { collapsible: "none", items: [{ key: "g", type: "group", label: "Space",
      children: [{ key: 0, label: "Inbox", badge: "3" }] }], defaultValue: 0 })),
  ]))
  for (const part of ['placeholder="Search"', "Tools", "<strong>Open</strong>", 'data-slot="command-shortcut"',
    'aria-expanded="true"', "<em>Home</em>", "Space", "Inbox", 'data-slot="sidebar-menu-badge"']) expect(html).toContain(part)
})

test("pagination renders optional first and last controls with their native state", async () => {
  const html = await render(() => h(ui.SPagination, { total: 100, itemsPerPage: 10, defaultPage: 1, showEdges: true }, {
    first: () => "Beginning", last: () => "End", ellipsis: () => "…",
  }))
  expect(html).toMatch(/<button[^>]*data-slot="pagination-first"[^>]*disabled[^>]*>|<button[^>]*disabled[^>]*data-slot="pagination-first"[^>]*>/)
  for (const part of ["Beginning", "End", "…"]) expect(html).toContain(part)
})
