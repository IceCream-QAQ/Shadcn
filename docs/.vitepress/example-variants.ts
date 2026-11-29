import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join, relative, resolve } from "node:path"
import { parse, type SFCTemplateBlock } from "vue/compiler-sfc"

const root = dirname(createRequire(import.meta.url).resolve("@icecreamqaq/shadcn/package.json"))
const sources = [
  { directory: "demos", output: "demos" },
  { directory: "demos/variants", output: "variants" },
  { directory: "guide/examples", output: "guides" },
]

export function isExampleInput(file: string) {
  const path = relative(join(root, "docs"), resolve(file)).replaceAll("\\", "/")
  return /^(demos(?:\/variants)?|guide\/examples)\/(?:[^/]+\.vue|options\/[^/]+\.ts)$/.test(path)
}

function checkComponentTags(children: NonNullable<SFCTemplateBlock["ast"]>["children"], path: string) {
  for (const node of children) {
    if (node.type !== 1) continue
    if (node.tagType === 1 && /[A-Z]/.test(node.tag))
      throw new Error(`${path} 中的组件标签 <${node.tag}> 应使用小写短横线。`)
    checkComponentTags(node.children, path)
  }
}

// Both runnable SFCs use the same template and styles. The Options script is
// authored separately so state, methods and lifecycle hooks stay idiomatic.
export function prepareExampleVariants() {
  for (const { directory, output } of sources) {
    const input = join(root, "docs", directory)
    const destination = join(root, "docs/.vitepress/generated", output)
    const examples = new Set(readdirSync(input).filter(file => file.endsWith(".vue")))
    mkdirSync(destination, { recursive: true })
    for (const file of examples) {
      const path = join(input, file)
      const source = readFileSync(path, "utf8")
      const { descriptor, errors } = parse(source, { filename: path })
      const { template, scriptSetup, styles } = descriptor
      if (errors.length || !template?.ast || !scriptSetup)
        throw new Error(`无法读取组合式示例 ${path}：${errors.join(" ")}`)
      checkComponentTags(template.ast.children, path)
      if (template.loc.end.offset > scriptSetup.loc.start.offset || styles.some(s => s.loc.start.offset < scriptSetup.loc.end.offset))
        throw new Error(`${path} 中的区块应依次为 template、script 和 style。`)
      const start = source.lastIndexOf("<script", scriptSetup.loc.start.offset - 1)
      const end = source.indexOf(">", scriptSetup.loc.end.offset) + 1
      const options = readFileSync(join(input, "options", file.replace(/\.vue$/, ".ts")), "utf8").trimEnd()
      const variant = source.slice(0, start) + '<script lang="ts">\n' + options + "\n</script>" + source.slice(end)
      const target = join(destination, file)
      if (!existsSync(target) || readFileSync(target, "utf8") !== variant) writeFileSync(target, variant)
    }
    for (const file of readdirSync(destination))
      if (file.endsWith(".vue") && !examples.has(file)) unlinkSync(join(destination, file))
  }
}

if (import.meta.main) prepareExampleVariants()
