import { expect, test } from "bun:test"
import { createSSRApp, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("the four public subpaths export their semantic components", async () => {
  const groups = {
    combobox: ["SCombobox", "SOption", "SOptionGroup"], stepper: ["SStepper", "SStepperItem"],
    questionnaire: ["SQuestionnaire", "SQuestionnaireChoice", "SQuestionnaireInput", "SQuestionnaireItem"],
    table: ["STable", "STableColumn"],
  }
  for (const [slug, names] of Object.entries(groups)) {
    const api = await import("@icecreamqaq/shadcn/" + slug)
    expect(Object.keys(api).filter(n => /^S[A-Z]/.test(n)).sort()).toEqual(names.sort())
    for (const n of names) expect(api[n]).toBe(ui[n as keyof typeof ui])
  }
})

test("combobox uses the Select declarations and rich selected labels in SSR", async () => {
  const item = [1, 2]
  const html = await render(() => h("main", [
    h(ui.SCombobox, { modelValue: item, ariaLabel: "Cities" }, () =>
      h(ui.SOptionGroup, { label: "Place" }, () => h(ui.SOption, { value: item, textValue: "Shanghai" }, { label: () => h("b", "上海") }))),
    h(ui.SCombobox, { defaultValue: false, options: [{ label: "Flags", options: [{ value: false, label: async () => [h("i", "Off"), h("small", "line")] }] }] }),
  ]))
  for (const part of ['aria-label="Cities"', "<b>上海</b>", "<i>Off</i><small>line</small>"]) expect(html).toContain(part)
})

test("stepper data and declarations keep state, descriptions and slot precedence", async () => {
  for (const declared of [true, false]) {
    const items = [{ step: 1, label: "Old", completed: true }, { step: 2, label: async () => h("i", "Review"), description: "Verify" }, { step: 3, label: "Archive", disabled: true }]
    const html = await render(() => h(ui.SStepper, { defaultValue: 2, items: declared ? undefined : items }, declared ? () => [
      h(ui.SStepperItem, { ...items[0], label: "Unused" }, { label: () => h("b", "Draft") }),
      h(Fragment, null, items.slice(1).map(item => h(ui.SStepperItem, item))),
    ] : { icon: ({ step }: { step: number }) => h("small", String(step)) }))
    for (const part of ['data-state="completed"', 'data-state="active"', 'data-disabled', "<i>Review</i>", "Verify", "Archive"]) expect(html).toContain(part)
    expect(html.match(/data-slot="stepper-trigger"/g)).toHaveLength(3)
    expect(html).toContain(declared ? "<b>Draft</b>" : "<small>2</small>")
  }
})

test("questionnaire selects the first enabled declaration in SSR and supplies navigation for both modes", async () => {
  for (const declared of [true, false]) {
    const questions = [{ name: "gone", disabled: true }, { name: "topic", title: async () => h("em", "Topic"), required: true, choices: [{ value: "vue", label: "Vue" }] }, { name: "note", title: "Note" }]
    const html = await render(() => h(ui.SQuestionnaire, { items: declared ? undefined : questions, nextLabel: "Continue" }, {
      progress: ({ current, total }: { current: number; total: number }) => h("output", current + "/" + total),
      ...(declared ? { default: () => questions.map(question => h(ui.SQuestionnaireItem, question)) } : {}),
    }))
    expect(html).toContain("<em>Topic</em>")
    expect(html).toContain("<output>1/2</output>")
    expect(html.match(/<fieldset[^>]*\bdata-active\b[^>]*>/g)).toHaveLength(1)
    expect(html.match(/data-slot="questionnaire-actions"/g)).toHaveLength(1)
    for (const part of ['data-slot="questionnaire-choice-input"', 'data-slot="questionnaire-input"', "Continue"]) expect(html).toContain(part)
  }
})

test("table renders rich column labels, merged cells, sorted footers, and manual native tables", async () => {
  const cols = [{ prop: "team", label: async () => h("i", "Team") }, { prop: "n", label: "Number", sortable: true }]
  const html = await render(() => h(ui.STable, { data: [{ team: "Vue", n: 2 }, { team: "Vue", n: 1 }], columns: cols,
    defaultSort: { key: "n", order: "asc" }, caption: "Teams",
    cellSpan: ({ column, rowIndex }: any) => column.prop === "team" ? { rowspan: rowIndex === 0 ? 2 : 0 } : undefined }, {
    footer: ({ rows, columnCount }: any) => h("tr", [h("td", { colspan: columnCount }, rows.map((r: any) => r.n).join(","))]),
  }))
  for (const part of ["Teams", "<i>Team</i>", 'rowspan="2"', 'aria-sort="ascending"', '<td colspan="2">1,2</td>']) expect(html).toContain(part)
  expect(html.match(/>Vue</g)).toHaveLength(1)
  const empty = await render(() => h(ui.STable, null, {
    default: () => [h(ui.STableColumn, { prop: "n" }, { label: () => h("b", "Number") })], empty: () => "No rows",
  }))
  expect(empty).toContain("<b>Number</b>")
  expect(empty).toContain("No rows")
  const manual = await render(() => h(ui.STable, { caption: "Manual" }, () => h("tbody", [h("tr", [h("td", { colspan: 2 }, "Raw")])])))
  expect(manual).toContain('<tbody><tr><td colspan="2">Raw</td></tr></tbody>')
})
