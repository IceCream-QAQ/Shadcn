import { expect, test } from "bun:test"
import { createSSRApp, h } from "vue"
import { renderToString } from "vue/server-renderer"
import { CalendarDate } from "@internationalized/date"
import { SButton, SDateRangePicker, SDialogProvider, STable, STableColumn, createDialogService } from "@icecreamqaq/shadcn"

test("range, loading button and column layouts render from the public package during SSR", async () => {
  const range = { start: new CalendarDate(2026, 12, 1), end: new CalendarDate(2026, 12, 7) }
  const html = await renderToString(createSSRApp(() => h("main", [
    h(SDateRangePicker, { defaultValue: range, locale: "en-US" }),
    h(SButton, { loading: true, asChild: true }, () => h("button", { disabled: false }, "Save")),
    h(STable, { data: [{ amount: 42 }], stickyHeader: true }, () => h(STableColumn, {
      prop: "amount", label: "Amount", align: "right", fixed: "end", "min-width": 96, "show-overflow-tooltip": "",
    })),
  ])))
  for (const piece of ["Dec 1, 2026", "Dec 7, 2026", 'aria-busy="true"', " disabled", "Save", 'data-sv-leaf="0"',
    "min-width:96px", "text-align:right", 'data-slot="table-truncated"']) expect(html).toContain(piece)
})

test("server-rendered providers and independent services never wait for browser input", async () => {
  const first = createDialogService(), second = createDialogService()
  expect(await first.confirm("Proceed?")).toBe(false)
  expect(await second.alert("Done")).toBeUndefined()
  const html = await renderToString(createSSRApp(() => h(SDialogProvider, { service: first }, () => "Application")))
  expect(html).toContain("Application")
  expect(html).not.toContain("alertdialog")
})
