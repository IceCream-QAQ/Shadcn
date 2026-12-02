import { expect, test } from "bun:test"
import { createSSRApp, defineComponent, Fragment, h, type VNode } from "vue"
import { renderToString } from "vue/server-renderer"
import { CheckboxGroupRoot } from "reka-ui"
import * as ui from "@icecreamqaq/shadcn"

const render = (view: () => VNode) => renderToString(createSSRApp(view))

test("choice buttons render accessible checked states, rich labels, and both declaration styles during SSR", async () => {
  const options = [
    { value: 0, label: async () => [h("strong", "Zero")] },
    { value: 1, label: "One", disabled: true },
  ]
  for (const [Group, Button, role, initial] of [
    [ui.SRadioGroup, ui.SRadioButton, "radio", 0],
    [ui.SCheckboxGroup, ui.SCheckboxButton, "checkbox", [0]],
  ] as const) {
    const fromOptions = await render(() => h(Group, { type: "button", options, defaultValue: initial }))
    expect(fromOptions).toContain("<strong>Zero</strong>")
    expect(fromOptions).toContain("One")
    const controls = fromOptions.match(new RegExp(`<button\\b[^>]*role="${role}"[^>]*>`, "g")) ?? []
    expect(controls).toHaveLength(2)
    expect(controls[0]).toContain('aria-checked="true"')
    expect(controls[1]).toContain('aria-checked="false"')
    expect(controls[1]).toMatch(/\sdisabled[\s=>]/)
    expect(fromOptions).not.toContain("aria-pressed")

    const declared = await render(() => h(Group, { options, defaultValue: initial }, () => [
      h(Button, { value: 0, label: "Hidden fallback" }, { label: ({ checked }: { checked: boolean }) => h("b", String(checked)) }),
      h(Button, { value: 1 }, () => "Slotted one"),
    ]))
    expect(declared).toContain("<b>true</b>")
    expect(declared).toContain("Slotted one")
    expect(declared).not.toContain("Hidden fallback")
    expect(declared).not.toContain("<strong>Zero</strong>")
    const custom = await render(() => h(Group, { type: "button", options,
      renderLabel: () => h("i", "Renderer") }, { label: ({ item }: { item: { value: number } }) => h("em", String(item.value)) }))
    expect(custom).toContain("<em>0</em>")
    expect(custom).not.toContain("Renderer")
  }
})

test("Input and Textarea render native roots and share four DisplayAble addons and scoped controls", async () => {
  const Top = defineComponent({ render: () => h("h3", "Heading") })
  const overridden = () => { throw new Error("An overridden addon was evaluated") }
  for (const [component, tag] of [[ui.SInput, "input"], [ui.STextarea, "textarea"]] as const) {
    const bare = await render(() => h(component, { id: "entry", defaultValue: "draft" }))
    expect(bare.startsWith("<" + tag + " ")).toBe(true)
    expect(bare).toContain(tag === "input" ? 'value="draft"' : '>draft</textarea>')
    const html = await render(() => h(component, {
      id: "text", name: "body", "aria-invalid": "true", modelValue: "saved", defaultValue: "unused",
      top: Top, prefix: async () => [h("strong", "Start")], suffix: overridden, bottom: Promise.resolve(h("small", "Footer")),
    }, { suffix: ({ value }: { value: string | number }) => h("em", value) }))
    expect(html.slice(0, html.indexOf(">"))).not.toContain('id="text"')
    expect(html.match(new RegExp("<" + tag + "\\b[^>]*>"))?.[0]).toContain('aria-invalid="true"')
    for (const part of ['<h3>Heading</h3>', '<strong>Start</strong>', '<em>saved</em>', '<small>Footer</small>'])
      expect(html).toContain(part)
    expect(html.match(/data-slot="input-group-addon"/g)).toHaveLength(4)
    const custom = await render(() => h(component, { defaultValue: "initial", id: "custom", bottom: "Hint" }, {
      control: ({ value, controlProps, updateValue }: Parameters<NonNullable<InstanceType<typeof ui.SInput>["$slots"]["control"]>>[0]) => {
        expect(controlProps.modelValue).toBe(value)
        expect(controlProps["onUpdate:modelValue"]).toBe(updateValue)
        return h("input", { id: controlProps.id, value, "data-slot": controlProps["data-slot"] })
      },
    }))
    expect(custom).toContain('<input id="custom" value="initial" data-slot="input-group-control">')
  }
})

test("Switch associates rich labels with the control and gives label slots precedence", async () => {
  const Caption = defineComponent({ render: () => h("strong", "Digest") })
  const html = await render(() => h(ui.SSwitch, {
    id: "digest", name: "digest", defaultValue: true, label: async () => [h(Caption), h("small", " by email")],
  }, { thumb: ({ checked }: { checked: boolean }) => h("i", String(checked)) }))
  const label = html.match(/<label\b[^>]*>/)?.[0] ?? ""
  const labelId = label.match(/\sid="([^"]+)"/)?.[1]
  expect(label).toContain('for="digest"')
  expect(labelId).toBeTruthy()
  expect(html.match(/<button\b[^>]*>/)?.[0]).toContain(`aria-labelledby="${labelId}"`)
  for (const part of ['<strong>Digest</strong>', '<small> by email</small>', '<i>true</i>']) expect(html).toContain(part)

  const unused = () => { throw new Error("The overridden label was evaluated") }
  const named = await render(() => h(ui.SSwitch, { label: unused, "aria-label": "Visible elsewhere" }, {
    label: ({ checked }: { checked: boolean }) => h("em", checked ? "On" : "Off"), default: unused,
  }))
  expect(named).toContain("<em>Off</em>")
  expect(named.match(/<button\b[^>]*>/)?.[0]).not.toContain("aria-labelledby")
  const shorthand = await render(() => h(ui.SSwitch, { label: unused }, () => h("b", "Shorthand")))
  expect(shorthand).toContain("<b>Shorthand</b>")
  const bare = await render(() => h(ui.SSwitch, { "aria-labelledby": "external" }))
  expect(bare).toContain('aria-labelledby="external"')
  expect(bare).not.toContain("<label")
})

test("Switch renders optional left labels before the control and names both sides in order", async () => {
  const html = await render(() => h(ui.SSwitch, {
    id: "notice", leftLabel: async () => [h("b", "Work"), h("em", " calendar")], label: "Reminders",
  }))
  const labels = html.match(/<label\b[^>]*>/g) ?? []
  expect(labels).toHaveLength(2)
  expect(labels[0]).toContain('data-slot="switch-left-label"')
  expect(labels[1]).toContain('data-slot="switch-label"')
  for (const label of labels) expect(label).toContain('for="notice"')
  const ids = labels.map(label => label.match(/\sid="([^"]+)"/)?.[1])
  expect(ids[0]).toBeTruthy()
  expect(ids[1]).toBeTruthy()
  expect(ids[0]).not.toBe(ids[1])
  expect(html.match(/<button\b[^>]*>/)?.[0]).toContain(`aria-labelledby="${ids.join(" ")}"`)
  expect(html).toContain("<b>Work</b>")
  expect(html).toContain("<em> calendar</em>")
  expect(html.indexOf(labels[0])).toBeLessThan(html.indexOf("<button"))
  expect(html.indexOf(labels[1])).toBeGreaterThan(html.indexOf("</button>"))

  const slotted = await render(() => h(ui.SSwitch, {
    defaultValue: true, leftLabel: () => { throw new Error("Overridden left label evaluated") },
    "aria-labelledby": "external",
  }, { "left-label": ({ checked, modelValue }: { checked: boolean; modelValue: boolean | null }) => h("i", `${checked}/${modelValue}`) }))
  expect(slotted).toContain("<i>true/true</i>")
  expect(slotted.match(/<button\b[^>]*>/)?.[0]).toContain('aria-labelledby="external"')
  expect(slotted).not.toContain('data-slot="switch-label"')

  for (const leftLabel of [undefined, null, ""]) {
    const rightOnly = await render(() => h(ui.SSwitch, { leftLabel }, () => "Right only"))
    expect(rightOnly).not.toContain('data-slot="switch-left-label"')
    expect(rightOnly.match(/<label\b/g)).toHaveLength(1)
  }
})

test("Checkbox labels follow slot precedence, sit outside the control and share its actual tri-state", async () => {
  const Caption = defineComponent({ render: () => h("strong", "Updates") })
  const rich = await render(() => h(ui.SCheckbox, {
    id: "updates", name: "updates", defaultValue: "indeterminate", label: async () => [h(Caption), h("small", " by email")],
  }, { indicator: ({ checked, state }: { checked: boolean; state: string | boolean }) => h("i", `${checked}/${state}`) }))
  const button = rich.match(/<button\b[^>]*>/)?.[0] ?? ""
  const label = rich.match(/<label\b[^>]*>/)?.[0] ?? ""
  const labelId = label.match(/\sid="([^"]+)"/)?.[1]
  expect(labelId).toBeTruthy()
  expect(label).toContain('for="updates"')
  expect(button).toContain(`aria-labelledby="${labelId}"`)
  expect(button).toContain('aria-checked="mixed"')
  expect(rich.indexOf(label)).toBeGreaterThan(rich.indexOf("</button>"))
  for (const part of ["<i>false/indeterminate</i>", "<strong>Updates</strong>", "<small> by email</small>"]) expect(rich).toContain(part)

  const unused = () => { throw new Error("The overridden checkbox label was evaluated") }
  const grouped = await render(() => h(CheckboxGroupRoot, { defaultValue: ["team"] }, () =>
    h(ui.SCheckbox, { value: "team", label: unused, "aria-label": "Group choice" }, {
      label: ({ checked, state }: { checked: boolean; state: string | boolean }) => h("b", `${checked}/${state}`),
      default: unused,
    })))
  expect(grouped).toContain("<b>true/true</b>")
  expect(grouped.match(/<button\b[^>]*>/)?.[0]).not.toContain("aria-labelledby")
  const shorthand = await render(() => h(ui.SCheckbox, { label: unused }, () => h("em", "Always visible")))
  expect(shorthand).toContain("<em>Always visible</em>")
  expect(shorthand).not.toContain('data-slot="checkbox-indicator"')
  const bare = await render(() => h(ui.SCheckbox, { label: null, "aria-labelledby": "external" }, { indicator: () => "✓" }))
  expect(bare).toContain('aria-labelledby="external"')
  expect(bare).not.toContain("<label")
})

test("presentation groups expose their roots and independent companions from both package entries", async () => {
  const surfaces = {
    "attachment": ["SAttachment", "SAttachmentGroup"],
    "avatar": ["SAvatar"],
    "bubble": ["SBubble"],
    "button-group": ["SButtonGroup"],
    "checkbox-group": ["SCheckboxButton", "SCheckboxGroup"],
    "card": ["SCard"],
    "code-block": ["SCodeBlock", "SCodeBlockCopyButton", "SCodeBlockLine", "SCodeBlockToken"],
    "empty": ["SEmpty"],
    "field": ["SField", "SFieldSet"],
    "form": ["SForm", "SFormField", "SFormFieldArray"],
    "input": ["SInput"],
    "textarea": ["STextarea"],
    "input-otp": ["SInputOtp", "SInputOTP"],
    "item": ["SItem", "SItemGroup"],
    "kbd": ["SKbd"],
    "marker": ["SMarker"],
    "message": ["SMessage"],
    "message-scroller": ["SMessageScroller", "SMessageScrollerProvider", "SMessageScrollerButton", "SMessageScrollerItem"],
    "native-select": ["SNativeSelect"],
    "number-field": ["SNumberField"],
    "pin-input": ["SPinInput"],
    "radio-group": ["SRadioButton", "SRadioGroup", "SRadioGroupItem"],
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

test("InputOtp masks filled cells in the default view and cell slot while keeping the actual input value", async () => {
  const props = { maxlength: 4, groups: [2, 2], defaultValue: "042", mask: true, autocomplete: "off" }
  const masked = await render(() => h(ui.SInputOtp, props))
  expect(masked.match(/•/g)).toHaveLength(3)
  const input = masked.match(/<input\b[^>]*>/)?.[0]
  expect(input).toContain('type="password"')
  expect(input).toContain('value="042"')
  expect(input).toContain('autocomplete="off"')
  expect(input).not.toMatch(/\smask\b/)

  const cells: { index: number; char: string | null }[] = []
  await render(() => h(ui.SInputOtp, props, {
    cell: ({ index, char, isActive, hasFakeCaret }: { index: number; char: string | null; isActive: boolean; hasFakeCaret: boolean }) => {
      cells.push({ index, char })
      expect(typeof isActive).toBe("boolean")
      expect(typeof hasFakeCaret).toBe("boolean")
      return h("span", char)
    },
  }))
  expect(cells).toEqual([{ index: 0, char: "•" }, { index: 1, char: "•" }, { index: 2, char: "•" }, { index: 3, char: null }])
  const plain = await render(() => h(ui.SInputOtp, { maxlength: 4, modelValue: "0427", type: "tel" }, {
    cell: ({ char }: { char: string | null }) => h("i", char),
  }))
  for (const char of "0427") expect(plain).toContain(`<i>${char}</i>`)
  expect(plain.match(/<input\b[^>]*>/)?.[0]).toContain('type="tel"')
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

test("Progress keeps an intrinsic track or delegates its normalized fill to a supplied root", async () => {
  const props = { asChild: true, modelValue: 2, max: 4, "aria-label": "File transfer" }
  const fallback = await render(() => h(ui.SProgress, props))
  expect(fallback).toMatch(/<div[^>]*data-slot="progress"[^>]*>/)
  expect(fallback).toContain('data-slot="progress-indicator"')
  expect(fallback).toContain('translateX(-50%)')

  const custom = await render(() => h(ui.SProgress, props, {
    default: ({ percentage }: { percentage: number }) => h("section", { id: "custom-track" }, `${percentage}%`),
  }))
  expect(custom).toMatch(/<section[^>]*role="progressbar"[^>]*>/)
  for (const attr of ['id="custom-track"', 'aria-label="File transfer"', 'aria-valuenow="2"', 'aria-valuemax="4"', '--sv-progress-fill:50%'])
    expect(custom).toContain(attr)
  expect(custom).toContain('>50%</section>')
})
