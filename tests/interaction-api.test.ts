import { expect, test } from "bun:test"
import { createSSRApp, defineComponent, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"

test("each writable public model declares its initial-value counterpart", () => {
  const derived = new Set(["SDrawer.openComplete", "SRangeCalendar.validModelValue", "SRangeCalendar.startValue", "SQuestionnaireItem.status"])
  for (const [name, component] of Object.entries(ui)) {
    if (!/^S[A-Z]/.test(name) || !("emits" in Object(component))) continue
    const { props, emits } = component as { props?: Record<string, unknown>; emits: string[] | Record<string, unknown> }
    for (const event of Array.isArray(emits) ? emits : Object.keys(emits ?? {})) {
      if (!event.startsWith("update:")) continue
      const key = event.slice(7)
      if (derived.has(name + "." + key)) continue
      const initial = key === "modelValue" ? "defaultValue" : "default" + key[0].toUpperCase() + key.slice(1)
      expect(Object.hasOwn(props ?? {}, key), name + "." + key).toBe(true)
      expect(Object.hasOwn(props ?? {}, initial), name + "." + initial).toBe(true)
    }
  }
})

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("a cell guard narrows only direct fields, including a mixed declaration slot", async () => {
  const data = [{ name: "Ada", id: 7 }]
  type Row = typeof data[number]
  let reads = 0
  const columns: ui.TableColumnOptions<Row>[] = [
    { prop: "name" },
    { key: "computed", prop: "name", accessor: row => { reads++; return row.name.length } },
    { key: "display" },
  ]
  const html = await render(() => h(ui.STable, { data, columns }, {
    default: () => h(ui.STableColumn, { prop: "id" }),
    cell: (cell: ui.TableCellScope<Row>) => {
      if (ui.isTableFieldCell(cell, "name")) return cell.value.toUpperCase()
      if (ui.isTableFieldCell(cell, "id")) return cell.value.toFixed(1)
      return "other:" + String(cell.value)
    },
  }))
  expect(html).toMatch(/>ADA<.*>other:3<.*>other:undefined<.*>7\.0</)
  expect(reads).toBe(1)
})

test("field and computed columns render their own values and sort by the accessor", async () => {
  const data = [{ id: 1, name: "Zoe" }, { id: 2, name: "Ada" }]
  type User = typeof data[number]
  const column = ui.createTableColumn<User>()
  const columns: ui.TableColumnOptions<User>[] = [
    { prop: "name", renderCell: ({ value }) => value.toUpperCase() },
    column({ key: "rank", prop: "id", accessor: row => 10 - row.id, sortable: true,
      renderCell: ({ value }) => value.toFixed(1) }),
    column({ key: "active", accessor: row => row.id === 2, renderCell: ({ value }) => value ? "Enabled" : "Paused" }),
  ]
  for (const component of [ui.STable, ui.SDataTable]) {
    const html = await render(() => h(component, { data, columns, defaultSort: { key: "rank", order: "asc" } }))
    expect(html).toMatch(/>ADA<.*>8\.0<.*>Enabled<.*>ZOE<.*>9\.0<.*>Paused</)
  }
})

test("data columns and conditional declarative columns render in order during SSR", async () => {
  const columns: ui.TableColumnOptions<{ id: number; name: string }>[] = [
    { prop: "id", label: "ID", renderCell: ({ row }) => h("code", String(row.id)) },
  ]
  const html = await render(() => h(ui.STable, { data: [{ id: 7, name: "Ada" }], columns, rowKey: "id" }, {
    default: () => h(Fragment, null, [h(ui.STableColumn, { prop: "name", label: "Name" }, {
      default: ({ row }: { row: { name: string } }) => h("b", row.name),
    })]),
  }))
  expect(html).toContain("<code>7</code>")
  expect(html).toContain("<b>Ada</b>")
  expect(html.indexOf(">ID<")).toBeLessThan(html.indexOf(">Name<"))
})

test("registered components, VNodes, functions and slots render as Vue nodes", async () => {
  const Title = defineComponent({ props: { text: String }, setup: props => () => h("i", props.text) })
  const node = h("strong", "Saved")
  const html = await render(() => h("main", [
    h(ui.SAlert, { title: { component: Title, props: { text: "Registered" } }, description: node }),
    h(ui.SAlert, { title: () => h("u", "Callback") }),
    h(ui.SAlert, { title: "Fallback" }, { title: () => h("em", "Slot") }),
    h(ui.SEmpty, { title: node }),
  ]))
  for (const fragment of ["<i>Registered</i>", "<strong>Saved</strong>", "<u>Callback</u>", "<em>Slot</em>"]) expect(html).toContain(fragment)
  expect(html).not.toContain("Fallback")
  expect(html).not.toContain("[object Object]")
  const registered = createSSRApp(() => h(ui.SEmpty, { action: { component: "TestCaption", props: { text: "Global registration" } } }))
  registered.component("TestCaption", Title)
  expect(await renderToString(registered)).toContain("<i>Global registration</i>")
})

test("Attachment slots and content renderers use the same state and keep preview optional", async () => {
  const html = await render(() => h(ui.SAttachment, {
    title: "unused title", state: "processing", mediaVariant: "image",
    description: ({ state }: ui.AttachmentSlotProps) => h("small", state),
    media: h("img", { alt: "Cover" }), actions: h("a", { href: "/file" }, "Download"),
    previewable: true, previewProps: { "aria-label": "Open report", "aria-controls": "report" },
  }, { title: ({ state }: ui.AttachmentSlotProps) => h("b", "Report " + state) }))
  for (const part of ['data-slot="attachment-media"', 'data-variant="image"', '<img alt="Cover"',
    "<b>Report processing</b>", "<small>processing</small>", '<a href="/file">Download</a>']) expect(html).toContain(part)
  expect(html).not.toContain("unused title")
  const trigger = html.match(/<button[^>]*>/)?.[0] ?? ""
  for (const attribute of ['type="button"', 'aria-label="Open report"', 'aria-controls="report"']) expect(trigger).toContain(attribute)
  expect(trigger).not.toContain("aria-labelledby")

  const plain = await render(() => h(ui.SAttachment, { title: "notes.txt" }))
  expect(plain).toContain("notes.txt")
  for (const region of ["media", "description", "trigger", "actions"]) expect(plain).not.toContain(`data-slot="attachment-${region}"`)
})

test("Card and Item render their requested regions and honor slot precedence", async () => {
  const card = await render(() => h(ui.SCard, {
    title: "Book", description: "Reading list", content: "unused content", footer: "unused footer", actions: h("b", "Edit"),
  }, { default: () => h("p", "Chapter 3"), footer: () => h("i", "Saved") }))
  for (const region of ["header", "title", "description", "action", "content", "footer"]) expect(card).toContain(`data-slot="card-${region}"`)
  for (const part of ["Book", "Reading list", "<b>Edit</b>", "<p>Chapter 3</p>", "<i>Saved</i>"]) expect(card).toContain(part)
  expect(card).not.toContain("unused")
  const customHeader = await render(() => h(ui.SCard, { title: "unused", content: 0, actions: "Pin" }, { header: () => h("header", "Custom") }))
  expect(customHeader).toContain("<header>Custom</header>")
  expect(customHeader).toContain('data-slot="card-content"')
  expect(customHeader).toContain("Pin")
  expect(customHeader).not.toContain('data-slot="card-title"')
  expect(customHeader).not.toContain('data-slot="card-footer"')

  const item = await render(() => h(ui.SItem, {
    as: "li", mediaVariant: "icon", title: "Notes", description: "Draft", header: "Files", actions: "unused", footer: "Yesterday",
  }, { media: () => h("i", "File"), content: () => h("b", "Body"), default: () => "unused", actions: () => h("button", "Star") }))
  expect(item).toStartWith("<li")
  for (const region of ["header", "media", "title", "description", "content", "actions", "footer"]) expect(item).toContain(`data-slot="item-${region}"`)
  for (const part of ['data-variant="icon"', "<i>File</i>", "<b>Body</b>", "<button>Star</button>", "Yesterday"]) expect(item).toContain(part)
  expect(item).not.toContain("unused")
})

test("root slots render a single section for each region and as-child preserves the link", async () => {
  const html = await render(() => h("main", [
    h(ui.SAttachment, { title: "Manual file", previewable: true }),
    h(ui.SCard, null, { header: () => "Manual header", default: () => "Manual body" }),
    h(ui.SItem, { asChild: true, title: "File index" }, () => h("a", { href: "/files" }, "Manual item")),
  ]))
  for (const region of ["attachment-content", "attachment-trigger", "card-header", "card-content"]) {
    expect(html.split(`data-slot="${region}"`).length - 1).toBe(1)
  }
  expect(html).toMatch(/<a\b(?=[^>]*href="\/files")(?=[^>]*data-slot="item")(?=[^>]*title="File index")[^>]*>/)
  for (const text of ["Manual file", "Manual header", "Manual body", "Manual item"]) expect(html).toContain(text)
})

test("grouped selects and nested table columns support both registration styles", async () => {
  const options = [{ label: "Regions", options: [{ value: 0, label: "North" }] }] satisfies ui.SelectEntry[]
  const columns: ui.TableColumnOptions<{ id: number; name: string }>[] = [
    { label: "Details", children: [{ prop: "id", label: "ID" }, { prop: "name", label: "Name" }] },
  ]
  const html = await render(() => h("main", [
    h(ui.SSelect, { defaultValue: 0, options }),
    h(ui.SNativeSelect, { defaultValue: 0, options }),
    h(ui.STable, { data: [], columns }, () => h(ui.STableColumn, { label: "Other" }, {
      columns: () => h(ui.STableColumn, { prop: "name", label: "Alias" }),
    })),
  ]))
  for (const expected of ["North", '<optgroup label="Regions"', 'scope="colgroup" colspan="2"', "Alias", 'colspan="3"']) expect(html).toContain(expected)
})

test("Select and Menu show initial data during SSR and preserve numeric zero", async () => {
  const html = await render(() => h("main", [
    h(ui.SSelect, { options: [{ label: "Zero", value: 0 }], defaultValue: 0 }),
    h(ui.SMenu, { modelValue: 0, defaultExpandedKeys: ["parent"], options: [{ key: "parent", label: "Parent", children: [{ key: 0, label: "Leaf" }] }] }),
    h(ui.SMenu, { defaultValue: "child" }, () => [h(ui.SSubMenu, { value: "group", label: "Group" }, () =>
      h(ui.SMenuItem, { value: "child" }, () => "Declared"))]),
  ]))
  for (const fragment of ["Zero", "Leaf", "Declared", 'aria-expanded="true"', 'aria-current="page"']) expect(html).toContain(fragment)
})

test("message layouts style text, fragments and rich slots once", async () => {
  const html = await render(() => h("main", [
    h(ui.SMessage, { header: "Unused" }, {
      header: () => "Lin", avatar: () => h(ui.SAvatar, { fallback: "L" }),
      default: () => h(ui.SBubble, { reactionsSide: "top" }, { default: () => "Hello", reactions: () => "+1" }),
      footer: () => h("time", "09:30"),
    }),
    h(ui.SMarker, null, { default: () => "Today", icon: () => h("i", "Clock") }),
    h(ui.SCodeBlock, { title: "main.ts", lineNumbers: true }, () => "first\nsecond"),
  ]))
  for (const part of ["message-avatar", "message-header", "message-content", "message-footer", "bubble-content", "bubble-reactions", "marker-icon", "marker-content", "code-block-content"]) {
    expect(html.match(new RegExp('data-slot="' + part + '"', "g"))).toHaveLength(1)
  }
  expect(html).toContain('data-side="top"')
  expect(html).toContain("Hello")
  expect(html).not.toContain("Unused")
  expect(html.match(/data-slot="code-block-line"/g)).toHaveLength(2)

  const manual = await render(() => h("main", [
    h(ui.SMessage, null, { avatar: () => h("i", "Avatar"), default: () => h(Fragment, null, [h("p", "Body")]) }),
    h(ui.SBubble, null, () => h(Fragment, null, [h("button", "Reply")])),
    h(ui.SMarker, { icon: h("i", "Icon") }, () => "Marker"),
    h(ui.SCodeBlock, { code: "Content" }, { header: () => "Header" }),
    h(ui.SBubble, { asChild: true }, () => h("a", { href: "#reply" }, "Link")),
  ]))
  for (const name of ["message-content", "bubble-content", "marker-content", "code-block-content"])
    expect(manual.match(new RegExp('data-slot="' + name + '"', "g"))).toHaveLength(1)
  expect(manual).toMatch(/<a[^>]*data-slot="bubble"[^>]*>/)
})

test("field shortcuts connect the authored input ID to descriptions and conditional errors during SSR", async () => {
  const html = await render(() => h(ui.SField, { label: "Name", description: "Team name", error: "Required" }, {
    default: () => h(Fragment, null, [h(ui.SInput, { id: "team", "aria-describedby": "external" })]),
  }))
  for (const attr of ['for="team"', 'id="team-description"', 'id="team-error"', 'aria-describedby="external team-description team-error"', 'aria-invalid="true"'])
    expect(html).toContain(attr)
})

test("calendar day, chart items and generated pagination expose render scopes", async () => {
  const calendar = await render(() => h(ui.SCalendar, { locale: "en-US" }, {
    day: ({ dayValue, day }: { dayValue: string; day: { day: number } }) => h("i", { "data-day": day.day }, dayValue),
  }))
  expect(calendar).toMatch(/<i data-day="10">10<\/i>/)
  const chart = await render(() => h(ui.SChartTooltipContent, { config: { visits: { label: "Visits", color: "red" } }, payload: { visits: 0 } }, {
    item: ({ seriesKey, value }: { seriesKey: string; value: number }) => h("b", seriesKey + " " + value),
  }))
  expect(chart).toContain("<b>visits 0</b>")
  const legend = await render(() => h(ui.SChartContainer, { legend: true, legendProps: { nameKey: "series" }, config: { visits: { color: "red" }, saves: { color: "blue" } } }, {
    "legend-item": ({ seriesKey }: { seriesKey: string }) => h("i", seriesKey),
  }))
  for (const key of ["visits", "saves"]) expect(legend).toContain("<i>" + key + "</i>")
  const pages = await render(() => h(ui.SPagination, { total: 30, itemsPerPage: 10, defaultPage: 2 }, {
    page: ({ page, active }: { page: number; active: boolean }) => h("b", (active ? "*" : "") + page),
  }))
  expect(pages).toContain("<b>*2</b>")
  expect(pages).toContain('data-slot="pagination-previous"')
})
