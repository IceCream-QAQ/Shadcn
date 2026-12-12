import { expect, test } from "bun:test"
import { createSSRApp, defineComponent, h, ref, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import { CalendarDate } from "@internationalized/date"
import { ConfigProvider as RekaConfigProvider } from "reka-ui"
import ShadcnVue, {
  SCalendar, SCarousel, SChartTooltipContent, SConfigProvider, SDatePicker, SDateRangePicker, SNumberField, SPagination, SProgress, STable, SUpload,
  zhCN, enUS, type LocaleValue, type ShadcnOptions,
} from "@icecreamqaq/shadcn"

function render(view: () => VNode, options?: ShadcnOptions) {
  const app = createSSRApp({ render: view })
  if (options) app.use(ShadcnVue, options)
  return renderToString(app)
}
const fixed = new CalendarDate(2026, 12, 5)
const unit = { style: "unit", unit: "second", unitDisplay: "long" } as const
const request = async (file: File) => ({ id: file.name, name: file.name })
const sample = () => h("section", [
  h(SDatePicker), h(SDateRangePicker), h(SDatePicker, { modelValue: fixed }), h(SNumberField, { modelValue: 30, formatOptions: unit }),
  h(SPagination, { total: 40, itemsPerPage: 10, showTotal: true }), h(SUpload, { request }), h(STable, { data: [] }),
])

test("on-demand and plugin components share Chinese defaults; simultaneous SSR apps have isolated languages", async () => {
  const language = ref<LocaleValue>(enUS)
  const [onDemand, chinese, english] = await Promise.all([render(sample), render(sample, {}), render(sample, { locale: language })])
  for (const html of [onDemand, chinese]) {
    for (const value of ["选择日期范围", "选择文件", "共 40 条", "暂无结果", 'aria-label="增加"', 'aria-label="上一页"',
      new Intl.NumberFormat("zh-CN", unit).format(30), new Intl.DateTimeFormat("zh-CN", { dateStyle: "long", timeZone: "UTC" }).format(fixed.toDate("UTC"))])
      expect(html).toContain(value)
  }
  for (const value of ["Pick a date", "Choose files", "40 total", "No results.", 'aria-label="Increase"', 'aria-label="Previous Page"', "30 seconds", "December 5, 2026"])
    expect(english).toContain(value)
  expect(onDemand).not.toContain("Choose files")
  expect(english).not.toContain("选择文件")
})

test("component locale, slots, explicit ARIA and formatter options have precedence in nested scopes", async () => {
  const custom = { ...zhCN, messages: { ...zhCN.messages, chooseFiles: "上传凭证" } }
  const html = await render(() => h(SConfigProvider, { locale: custom, translations: { paginationLabel: "账单页码" } }, () => [
    h(SUpload, { request }), h(SUpload, { request, locale: enUS }),
    h(SUpload, { request }, { trigger: () => "自定义按钮" }),
    h(SPagination, { total: 20, itemsPerPage: 10 }),
    h(SDatePicker, { locale: "en-GB", modelValue: fixed, "aria-label": "Custom date" }),
    h(SDateRangePicker, { locale: "en", placeholder: "Explicit range" }),
    h(SNumberField, { locale: "fr-FR", modelValue: 1234.5, inputProps: { "aria-roledescription": "Exact role" } }),
    h(SCalendar, { defaultPlaceholder: fixed, calendarLabel: "My calendar", "aria-label": "Specific calendar" }),
  ]), { locale: enUS })
  for (const text of ["上传凭证", "Choose files", "自定义按钮", 'aria-label="账单页码"', 'aria-label="Custom date"',
    "5 December 2026", "Explicit range", 'aria-roledescription="Exact role"', new Intl.NumberFormat("fr-FR").format(1234.5), "My calendar"])
    expect(html).toContain(text)
})

test("partial packs fill missing messages and Reka labels from Chinese while keeping the requested region", async () => {
  const pack = Object.freeze({
    name: "en-US-u-nu-arab",
    messages: Object.freeze({ chooseFiles: "Attach", pickDate: undefined, noResults: null }),
    reka: Object.freeze({ paginationLabel: "Results", paginationNext: undefined, paginationPage: null }),
  })
  const html = await render(() => h(SConfigProvider, { locale: pack }, () => [
    h(SDatePicker), h(SUpload, { request }), h(SCarousel), h(STable, { data: [] }),
    h(SPagination, { total: 20, showTotal: true }),
  ]), { locale: enUS })
  for (const text of ["Attach", "选择日期", "暂无结果", "共 ٢٠ 条", 'aria-label="Results"', 'aria-label="下一页"',
    'aria-label="第 ٢ 页"', 'aria-roledescription="轮播"', 'lang="en-US-u-nu-arab"'])
    expect(html).toContain(text)
  expect(pack.messages).not.toHaveProperty("total")
  expect(pack.reka.paginationPage).toBeNull()
  expect(pack.reka).not.toHaveProperty("carouselRoleDescription")
})

test("a dictionary may be omitted at the app or component level without losing explicit overrides", async () => {
  const locale = { name: "en-US", messages: { total: (n: string) => `Matches ${n}`, pickDate: "" } }
  const html = await render(() => h("section", [
    h(SDatePicker), h(SPagination, { total: 40, showTotal: true }),
    h(SPagination, { locale: { name: "en-US", reka: { paginationPage: ({ page }: { page: number }) => `Go ${page}` } },
      total: 20, showTotal: true }),
    h(SConfigProvider, { locale: { name: "en-US" }, translations: { paginationLabel: "Custom pages", paginationNext: undefined } },
      () => h(SPagination, { total: 30, showTotal: true })),
  ]), { locale })
  for (const text of ["Matches 40", "共 20 条", "共 30 条", 'aria-label="第 2 页"', 'aria-label="Go 2"', 'aria-label="Custom pages"'])
    expect(html).toContain(text)
  expect(html).not.toContain("选择日期")
  expect(html.match(/aria-label="下一页"/g)).toHaveLength(3)
})

test("existing explicit Reka translations still win over primitive defaults", async () => {
  const html = await render(() => h(RekaConfigProvider, { locale: "zh-CN", translations: {
    paginationLabel: "自定义分页", paginationPage: ({ page }: { page: number }) => `转至 ${page}`,
  } }, () => h(SPagination, { total: 20, itemsPerPage: 10 })))
  for (const label of ["自定义分页", "转至 1", "下一页"]) expect(html).toContain(`aria-label="${label}"`)
  const componentPack = { ...zhCN, reka: { ...zhCN.reka, paginationLabel: "组件分页" } }
  const local = await render(() => h(RekaConfigProvider, { locale: "zh-CN", translations: { paginationLabel: "全局分页" } },
    () => h(SPagination, { locale: componentPack, total: 20, itemsPerPage: 10 })))
  expect(local).toContain('aria-label="组件分页"')
})

test("reusing a partial locale below a provider keeps its explicit Reka overrides", async () => {
  const locale = { name: "en-GB", reka: { paginationNext: "Forward" } }
  const html = await render(() => h(SConfigProvider, { locale, translations: { paginationLabel: "Invoices" } },
    () => h(SPagination, { locale, total: 20, showTotal: true })))
  for (const text of ['aria-label="Invoices"', 'aria-label="Forward"', 'aria-label="上一页"', "共 20 条"])
    expect(html).toContain(text)
})

test("a getter supplied at installation resolves the current request's locale", async () => {
  const current = ref<LocaleValue>("en-US")
  const SwitchBeforeChild = defineComponent({ setup() {
    current.value = "zh-CN"
    return () => h(SDateRangePicker)
  } })
  const html = await render(() => h(SwitchBeforeChild), { locale: () => current.value })
  expect(html).toContain("选择日期范围")
})

test("regional formatting also applies to chart values, progress, visible counts and screen reader announcements", async () => {
  const html = await render(() => h(SConfigProvider, { locale: "en-US-u-nu-arab" }, () => [
    h(SPagination, { total: 20, itemsPerPage: 10, showTotal: true }), h(SProgress, { modelValue: 50, showText: true }),
    h(SChartTooltipContent, { locale: "de-DE", config: { amount: { label: "Balance" } }, payload: { amount: 1234.5 }, x: 2, labelFormatter: () => "Explicit header" }),
  ]))
  expect(html).toContain("٢٠ total")
  expect(html).toContain('aria-label="Page ٢"')
  expect(html).toContain(new Intl.NumberFormat("en-US-u-nu-arab", { style: "percent" }).format(0.5))
  expect(html).toContain("1.234,5")
  expect(html).toContain("Explicit header")
})
