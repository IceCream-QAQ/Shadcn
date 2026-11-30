import { expect, test } from "bun:test"
import { createSSRApp, defineComponent, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import * as ui from "@icecreamqaq/shadcn"

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("presentation groups expose their roots and independent companions from both package entries", async () => {
  const surfaces = {
    "attachment": ["SAttachment", "SAttachmentGroup"],
    "avatar": ["SAvatar"],
    "bubble": ["SBubble"],
    "button-group": ["SButtonGroup"],
    "card": ["SCard"],
    "code-block": ["SCodeBlock", "SCodeBlockCopyButton", "SCodeBlockLine", "SCodeBlockToken"],
    "empty": ["SEmpty"],
    "field": ["SField", "SFieldSet"],
    "form": ["SForm", "SFormField", "SFormFieldArray"],
    "input-group": ["SInputGroup"],
    "input-otp": ["SInputOtp", "SInputOTP"],
    "item": ["SItem", "SItemGroup"],
    "kbd": ["SKbd"],
    "marker": ["SMarker"],
    "message": ["SMessage"],
    "message-scroller": ["SMessageScroller", "SMessageScrollerProvider", "SMessageScrollerButton", "SMessageScrollerItem"],
    "native-select": ["SNativeSelect"],
    "number-field": ["SNumberField"],
    "pin-input": ["SPinInput"],
    "scroll-area": ["SScrollArea"],
    "tags-input": ["STagsInput"],
    "trace": ["STrace", "STraceLine"],
    "chart": ["SChartContainer", "SChartTooltip", "SChartCrosshair", "SChartTooltipContent"],
  }
  for (const [group, expected] of Object.entries(surfaces)) {
    const entry = await import("@icecreamqaq/shadcn/" + group)
    expect(Object.keys(entry).filter(name => /^S[A-Z]/.test(name)).sort(), group).toEqual([...expected].sort())
    for (const name of expected) expect(entry[name]).toBe(ui[name as keyof typeof ui])
  }
})

test("default content shares the generated layout with titles and actions", async () => {
  const html = await render(() => h("main", [
    h(ui.SCard, null, () => h("p", "Card body")),
    h(ui.SItem, null, () => "Item body"),
    h(ui.SEmpty, { title: "Empty title", action: "Create" }, () => h("p", "Empty body")),
  ]))
  for (const part of ['data-slot="card-content"', 'data-slot="item-content"', 'data-slot="empty-title"', "Empty title", "<p>Empty body</p>", "Create"]) expect(html).toContain(part)
})

test("key groups, button boundaries and PIN groups count visible entries in order", async () => {
  const keyboard = await render(() => h(ui.SKbd, { keys: ["Ctrl", async () => h("strong", "K")] }, { separator: () => "/" }))
  expect(keyboard).toContain("<strong>K</strong>")
  expect(keyboard).toContain("Ctrl")
  expect(keyboard).toContain("/")
  const buttons = await render(() => h(ui.SButtonGroup, { separated: true, orientation: "vertical" },
    () => [null, h("button", "A"), h(Fragment, [h("button", "B"), null, h("button", "C")])]))
  expect(buttons.match(/data-slot="button-group-separator"/g)).toHaveLength(2)
  const pin = await render(() => h(ui.SPinInput, { length: 5, groups: [0, 2, -1, 100] }, {
    cell: ({ index }: { index: number }) => h("i", String(index)),
    separator: ({ index }: { index: number }) => h("b", String(index)),
  }))
  expect(pin.match(/data-slot="pin-input-group"/g)).toHaveLength(2)
  expect(pin.match(/data-slot="pin-input-slot"/g)).toHaveLength(5)
  expect(pin).toContain("<i>4</i>")
  expect(pin).toContain("<b>1</b>")
})

test("FieldSet names the group and Field binds one ID with unique error messages to a nested control", async () => {
  const html = await render(() => h(ui.SFieldSet, { legend: "Project" }, () => h(ui.SField, {
    controlId: "owner", label: "Owner", description: "Contact", errors: [undefined, { message: "Missing" }, "Missing", "Invalid"],
  }, { control: ({ controlProps }: { controlProps: ui.FieldControlAttributes }) => h("section", [h("input", controlProps)]) })))
  for (const part of ["<fieldset", "<legend", "Project", 'for="owner"', '<input id="owner"', 'aria-describedby="owner-description owner-error"', 'aria-invalid="true"', 'id="owner-error"']) expect(html).toContain(part)
  expect(html.match(/<li[^>]*>Missing<\/li>/g)).toHaveLength(1)
  expect(html).toContain("Invalid")
})

test("data code lines and trace details preserve the supplied renderer and state", async () => {
  const html = await render(() => h("main", [
    h(ui.SCodeBlock, { startLine: 9, lineNumbers: true, lines: ["a", { variant: "removed", text: "b" }, [{ content: "c" }]] }, {
      token: ({ token, lineIndex }: { token: ui.HighlightedToken; lineIndex: number }) => h("i", token.content + lineIndex),
    }),
    h(ui.STraceLine, { title: "Build", defaultOpen: true, details: ({ open }: { open: boolean }) => h("b", open ? "Details" : "Closed") }),
  ]))
  expect(html.match(/data-slot="code-block-line"/g)).toHaveLength(3)
  for (const part of ['data-variant="removed"', "<i>c2</i>", "Build", 'aria-expanded="true"', "<b>Details</b>"]) expect(html).toContain(part)
})

test("chart legend position, radio labels, pane handles and sidebar main work without presentation imports", async () => {
  const html = await render(() => h("main", [
    h(ui.SChartContainer, { role: "img", "aria-label": "Daily hits", config: { hits: { color: "red" } }, legend: "top" }, {
      default: () => h("figure", "Chart"), "legend-item": ({ seriesKey }: { seriesKey: string }) => h("i", seriesKey),
    }),
    h(ui.SRadioGroup, null, () => h(ui.SRadioGroupItem, { value: 0, label: async () => h("strong", "Zero") })),
    h(ui.SToggleGroup, { type: "single", options: [{ value: "one", label: () => [h("b", "One")] }] }),
    h(ui.SResizablePanelGroup, { direction: "horizontal", handleProps: ({ index }: { index: number }) => ({ "aria-label": "Boundary " + index }) },
      { default: () => [h(ui.SResizablePanel), h(Fragment, [h(ui.SResizablePanel), h(ui.SResizableHandle, { "aria-label": "Custom" }), h(ui.SResizablePanel)])],
        handle: ({ index }: { index: number }) => h("i", "#" + index) }),
    h(ui.SSidebarProvider, null, { main: () => "Page content" }),
  ]))
  expect(html.indexOf("<i>hits</i>")).toBeGreaterThan(-1)
  expect(html.indexOf("<i>hits</i>")).toBeLessThan(html.indexOf("<figure>Chart</figure>"))
  expect(html.match(/data-slot="resizable-handle"/g)).toHaveLength(2)
  for (const part of ['aria-label="Daily hits"', "<strong>Zero</strong>", "<b>One</b>", 'aria-label="Custom"', 'aria-label="Boundary 0"', "<i>#0</i>", 'data-slot="sidebar-inset"', "Page content"]) expect(html).toContain(part)
})

test("standalone and shared message scrollers provide item registration and only one viewport", async () => {
  const Tools = defineComponent({ setup() {
    const controls = ui.useMessageScroller()
    return () => h("button", { onClick: () => controls.scrollToMessage("draft") }, "Jump")
  } })
  for (const external of [true, false]) {
    const scroller = () => h(ui.SMessageScroller, { showScrollButton: !external, contentProps: { "aria-label": "Messages log" } }, {
      default: () => h(ui.SMessageScrollerItem, { messageId: "draft", scrollAnchor: true }, () => "Draft"),
      ...(external ? {} : { controls: () => h(Tools) }),
    })
    const html = await render(() => external ? h(ui.SMessageScrollerProvider, null, () => [scroller(), h(Tools)]) : scroller())
    for (const part of ['data-message-id="draft"', 'data-scroll-anchor="true"', 'role="log"', 'aria-label="Messages log"', "Jump"]) expect(html).toContain(part)
    expect(html.match(/data-slot="message-scroller-viewport"/g)).toHaveLength(1)
  }
})
