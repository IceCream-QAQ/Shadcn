import { defineComponent, shallowRef, type Component } from "vue"
import type { Observation } from "./schema"

export type ApiMode = "composition" | "options"
export interface PropertyEntry {
  name: string; title: string; description: string; choices: string[]; anchor: string; hint?: string
}
export interface PropertyPart { owner: string; entries: PropertyEntry[] }
export interface SampleSource {
  template: string; imports: string[]; components: string[]
  locals: Record<string, string>; state: Record<string, string>; css?: string
}
export interface CompiledSample {
  source: SampleSource
  init: () => Record<string, unknown>
  render: Function
  components: Record<string, Component>
  observe?: Observation
}
export type Samples = Record<string, CompiledSample[]>
export const outlineStyle = ".prop-example-outline { outline: 2px dashed #3978be; outline-offset: 2px; }"

export function sampleComponent(sample: CompiledSample, mode: ApiMode) {
  const { components, render, init, source } = sample
  return defineComponent({ name: "PropertyExample", components, render,
    ...(mode === "options" ? { data: init } : { setup() {
      const values = init()
      for (const name of Object.keys(source.state)) values[name] = shallowRef(values[name])
      return values
    } }),
  })
}
export function sampleCode(s: SampleSource, mode: ApiMode) {
  const lines = ["<template>"]
  let depth = 1
  for (const raw of s.template.split("\n")) {
    const line = raw.trim()
    if (line.startsWith("</")) depth = Math.max(1,depth-1)
    lines.push("  ".repeat(depth) + line)
    if (/^<[a-z][\w-]*\b/.test(line) && !line.endsWith("/>") && !/<\/[\w-]+>$/.test(line) &&
      !/^<(?:input|img|br|hr|option(?=[^>]*\/>))\b/.test(line)) depth++
  }
  lines.push("</template>", "")
  const state = Object.entries(s.state), locals = Object.entries(s.locals)
  lines.push(mode === "composition" ? "<script setup>" : "<script>")
  if (mode === "options") lines.push('import { defineComponent } from "vue"')
  else if (state.length) lines.push('import { shallowRef } from "vue"')
  lines.push(...s.imports)
  if (mode === "composition") {
    if (locals.length || state.length) lines.push("")
    for (const [key, value] of locals) lines.push(`const ${key} = ${value}`)
    for (const [key, value] of state) lines.push(`const ${key} = shallowRef(${value})`)
  } else {
    lines.push("", "export default defineComponent({", `  components: { ${s.components.join(", ")} },`)
    if (locals.length || state.length) {
      lines.push("  data() {")
      for (const [key, value] of locals) lines.push(`    const ${key} = ${value}`)
      lines.push("    return {", ...locals.map(([key]) => `      ${key},`), ...state.map(([key,value]) => `      ${key}: ${value},`), "    }", "  },")
    }
    lines.push("})")
  }
  lines.push("</script>")
  if (s.css) lines.push("", "<style>", s.css, "</style>")
  return lines.join("\n")
}
