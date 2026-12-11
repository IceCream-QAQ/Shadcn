import { expect, test } from "bun:test"
import { createSSRApp, h } from "vue"
import { renderToString } from "vue/server-renderer"
import { SAlert, SBadge, SField, SFieldSet, SInput, SLoadingMask, SNumberField, SPagination, SPopconfirm, SProgress, SSelect, STextarea } from "@icecreamqaq/shadcn"

test("form additions preserve native IDs, values, addon slots and count semantics during SSR", async () => {
  const html = await renderToString(createSSRApp(() => h(SFieldSet, { labelWidth: 96 }, {
    default: () => [
      h(SField, { label: "Title", required: true }, () => h(SInput, { id: "title", defaultValue: "🎈", maxlength: 12, showCount: true, clearable: true }, { suffix: () => h("b", "suffix") })),
      h(STextarea, { defaultValue: "text", autosize: { minRows: 6, maxRows: 14 }, showCount: true }),
      h(SSelect, { defaultValue: 0, options: [{ value: 0, label: "Zero" }], clearable: true }),
      h(SNumberField, { modelValue: 30, locale: "zh-CN", formatOptions: { style: "unit", unit: "second", unitDisplay: "short" } }),
    ],
    actions: () => h("button", "Save"),
  })))
  for (const piece of ['for="title"', 'id="title"', 'data-slot="field-required"', 'data-slot="field-actions"', "<b>suffix</b>", "2/12", "Zero", 'data-slot="select-clear"', 'value="30秒"']) expect(html).toContain(piece)
})

test("feedback, progress labels and pagination render through the package entry during SSR", async () => {
  const html = await renderToString(createSSRApp(() => h("main", [
    h(SAlert, { title: "Visible by default", closable: true }), h(SAlert, { defaultVisible: false, title: "Not visible" }),
    h(SBadge, { variant: "success" }, () => "Healthy"),
    h(SProgress, { modelValue: 3, max: 4, status: "warning", showText: true, "aria-label": "Transfers" }),
    h(SPagination, { total: 80, defaultPage: 2, defaultItemsPerPage: 20, pageSizes: [10, 20], showTotal: true }),
    h(SLoadingMask, { text: "Loading items" }, () => h("button", "Keep me")),
    h(SPopconfirm, { title: "Remove?" }, { trigger: () => h("button", "Remove item") }),
  ])))
  for (const part of ["Visible by default", "Healthy", 'aria-valuenow="3"', 'aria-label="Transfers"', "75%", "80 total", "Loading items", "inert", "Keep me", "Remove item"]) expect(html).toContain(part)
  expect(html).not.toContain("Not visible")
})
