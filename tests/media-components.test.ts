import { expect, test } from "bun:test"
import { createSSRApp, h } from "vue"
import { renderToString } from "vue/server-renderer"
import { SImageViewer, STour, STourStep, SUpload, SWatermark } from "@icecreamqaq/shadcn"

test("watermarks render escaped SVG text with stable, per-instance pattern references during SSR", async () => {
  const render = () => renderToString(createSSRApp(() => h("section", [
    h(SWatermark, { text: "<private>", fullscreen: true }, () => h("button", "Inside")),
    h(SWatermark, { text: "Draft" }),
    h(SWatermark, { text: "Hidden", visible: false }, () => "Keep content"),
  ])))
  const html = await render()
  expect(await render()).toBe(html)
  const ids = [...html.matchAll(/<pattern id="([^"]+)"/g)].map(match => match[1])
  expect(new Set(ids).size).toBe(2)
  for (const id of ids) expect(html).toContain(`fill="url(#${id})"`)
  expect(html).toContain("&lt;private&gt;")
  expect(html).toContain("Keep content")
  expect(html).not.toContain("Hidden")
})

test("tour targets and upload requests stay idle on the server and existing resources render as form values", async () => {
  const unexpected = () => { throw new Error("client operation during SSR") }
  const html = await renderToString(createSSRApp(() => h("form", [
    h(STour, { defaultOpen: true }, {
      trigger: () => h("button", "Start tour"),
      default: () => h(STourStep, { target: unexpected, title: "Step" }),
    }),
    h(SUpload, { request: unexpected, name: "attachments", defaultValue: [{ id: 0, name: "Notes" }] }),
    h(SImageViewer, { images: [{ src: "/second.png", alt: "Second image" }] }),
  ])))
  expect(html).toContain("Start tour")
  expect(html).toContain('type="hidden" name="attachments" value="0"')
  expect(html).toContain('aria-label="Second image"')
  expect(html).toContain('src="/second.png"')
})
