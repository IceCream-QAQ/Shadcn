import { MagicString, parse, type SFCTemplateBlock } from "vue/compiler-sfc"
import type { Plugin } from "vite"
import type { Selector, Visitor } from "lightningcss"

// Vue normalizes a VNode's class (including arrays and objects) before passing
// it to the component. Distinguish that input from the baked-in utility list.
export function componentClassOverrides(): Plugin {
  return {
    name: "sv-component-class-overrides",
    enforce: "pre",
    transform(source, id) {
      if (!id.endsWith(".vue") || !id.includes("/src/components/") || !source.includes("props.class")) return
      const template = parse(source, { filename: id }).descriptor.template
      if (!template?.ast) return
      const output = new MagicString(source)
      function visit(children: NonNullable<SFCTemplateBlock["ast"]>["children"]) {
        for (const node of children) {
          if (node.type !== 1) continue
          const usesClassProp = node.props.some(p => p.type === 7 && p.name === "bind"
            && p.arg?.type === 4 && /(?:^|-)class$/.test(p.arg.content) && /\bprops\.class\b/.test(p.exp?.loc.source ?? ""))
          if (usesClassProp)
            output.appendLeft(node.loc.start.offset + node.tag.length + 1, ' :data-sv-class="props.class || undefined"')
          visit(node.children)
        }
      }
      visit(template.ast.children)
      if (output.hasChanged()) return { code: output.toString(), map: output.generateMap({ source: id, hires: true }) }
    },
  }
}

// A caller-supplied utility gets one extra attribute of specificity. Keep its
// own responsive, state and descendant conditions, and require the class to
// have survived tailwind-merge on the actual DOM element.
function callerSelector(selector: Selector): Selector | undefined {
  const result: Selector = []
  let changed = false
  for (const part of selector) {
    if (part.type === "class" && part.name.startsWith("sv:") && !/^sv:(group|peer)(\/|$)/.test(part.name)) {
      result.push(part, { type: "attribute", name: "data-sv-class", operation: { operator: "includes", value: part.name } })
      changed = true
    } else if (part.type === "pseudo-class" && part.kind !== "host" && "selectors" in part) {
      const children = part.selectors.map(callerSelector)
      if (children.some(Boolean)) {
        result.push({ ...part, selectors: part.selectors.map((s, i) => children[i] ?? s) })
        changed = true
      } else result.push(part)
    } else result.push(part)
  }
  return changed ? result : undefined
}

export const callerUtilityRules: Visitor<{}> = {
  Selector(selector) {
    const extra = callerSelector(selector)
    if (extra) return [selector, extra]
  },
}
