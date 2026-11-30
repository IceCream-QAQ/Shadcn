import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { catalog, componentTitle, sections } from "../catalog"
import { readPublicApi, type PublicApi } from "./public-api"

const root = dirname(createRequire(import.meta.url).resolve("@icecreamqaq/shadcn/package.json"))
const marker = "<!-- 此页由 docs/catalog、docs/demos 和组件包类型声明生成。 -->"

function html(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

function signatureTable(kind: string, title: string, members: PublicApi["components"][number]["props"]) {
  if (!members.length) return ""
  const rows = members.map(member =>
    `<tr><td><code>${html(member.name)}</code>${kind === "props" && member.required ? " <small>必填</small>" : ""}</td><td><code>${html(member.type)}</code></td></tr>`)
  return `<section data-kind="${kind}"><h4>${title}</h4><div class="doc-table-scroll"><table><thead><tr><th scope="col">名称</th><th scope="col">类型</th></tr></thead><tbody>${rows.join("")}</tbody></table></div></section>`
}

interface Example { title: string; source: string; generated: string }
const extraExamples: Record<string, Example> = {
  "input-group": { title: "多行输入与字数提示", source: "demos/variants/input-group-multiline", generated: "variants/input-group-multiline" },
  "code-block": { title: "按行展示代码变更", source: "demos/variants/code-block-lines", generated: "variants/code-block-lines" },
  "tabs": { title: "面板配置", source: "demos/variants/tabs-items", generated: "variants/tabs-items" },
  "accordion": { title: "用数据组织常见问题", source: "demos/variants/accordion-items", generated: "variants/accordion-items" },
  "breadcrumb": { title: "从路径数据生成导航", source: "demos/variants/breadcrumb-items", generated: "variants/breadcrumb-items" },
  "command": { title: "从数据生成命令列表", source: "demos/variants/command-options", generated: "variants/command-options" },
  "carousel": { title: "从日程数据生成幻灯片", source: "demos/variants/carousel-items", generated: "variants/carousel-items" },
  "dropdown-menu": { title: "配置勾选项和多级菜单", source: "demos/variants/dropdown-menu-options", generated: "variants/dropdown-menu-options" },
  "menubar": { title: "用数据声明顶级菜单", source: "demos/variants/menubar-options", generated: "variants/menubar-options" },
  "navigation-menu": { title: "数据导航与面板插槽", source: "demos/variants/navigation-menu-options", generated: "variants/navigation-menu-options" },
  "context-menu": { title: "给文件配置操作", source: "demos/variants/context-menu-options", generated: "variants/context-menu-options" },
  "sidebar": { title: "从数据生成侧栏项目", source: "demos/variants/sidebar-items", generated: "variants/sidebar-items" },
  button: { title: "外观与尺寸", source: "demos/variants/button-variants", generated: "variants/button-variants" },
  select: { title: "分组选项与自定义渲染", source: "demos/variants/select-options", generated: "variants/select-options" },
  combobox: { title: "从数据生成候选项", source: "demos/variants/combobox-options", generated: "variants/combobox-options" },
  stepper: { title: "从数据生成步骤", source: "demos/variants/stepper-items", generated: "variants/stepper-items" },
  questionnaire: { title: "用数据配置问卷", source: "demos/variants/questionnaire-items", generated: "variants/questionnaire-items" },
  menu: { title: "用子组件声明菜单", source: "guide/examples/menu-children", generated: "guides/menu-children" },
  table: { title: "列配置与合并单元格", source: "demos/variants/table-columns", generated: "variants/table-columns" },
  "data-table": { title: "从数据数组创建表格", source: "guide/examples/collections", generated: "guides/collections" },
}

function renderPage(slug: string, category: typeof sections[number], api: PublicApi) {
  const doc = catalog[slug]
  if (!api.components.some(c => c.name === doc.exportName)) throw new Error(`${slug} 缺少公开组件 ${doc.exportName}`)
  const heading = `${doc.title} ${doc.label}`
  // Preserve bookmarks to the original namespaced headings.
  const headingId = `${doc.exportName}-${doc.label}`.toLowerCase().replace(/\s+/g, "-")
  const demos: Example[] = [{ title: "基础用法", source: `demos/${slug}`, generated: `demos/${slug}` }]
  if (extraExamples[slug]) demos.push(extraExamples[slug])
  const signatures = api.components.filter(c => c.props.length || c.events.length || c.slots.length)
  const primary = signatures.findIndex(c => c.name === doc.exportName)
  if (primary > 0) signatures.unshift(...signatures.splice(primary, 1))
  const lines = [
    "---", "pageClass: component-page", "title: " + JSON.stringify(heading), "description: " + JSON.stringify(doc.description), "---",
    marker, "",
    `<nav class="doc-crumb" aria-label="面包屑"><a :href="withBase('/')">组件总览</a><span aria-hidden="true">/</span><a :href="withBase('/?group=${category.id}#catalog')">${category.title}</a></nav>`,
    "", `# ${doc.title} <span class="component-local">${doc.label}</span> {#${headingId}}`, "",
    `<p class="component-description">${html(doc.description)}</p>`, "",
    `<import-line name="${doc.exportName}" group="${slug}" />`, "", "## 使用示例 {#example}", "",
  ]
  demos.forEach((demo, index) => lines.push(
    `<demo-frame title="${demo.title}" filename="${demo.source.split("/").pop()}.vue" :composition-demo="Composition${index}" :options-demo="Options${index}">`,
    "<template #composition>", "", `<<< @/${demo.source}.vue`, "", "</template>",
    "<template #options>", "", `<<< @/.vitepress/generated/${demo.generated}.vue`, "", "</template>", "</demo-frame>", "",
  ))
  lines.push("## 常用 API {#common-api}", "", '<div class="doc-table-scroll">', "", "| 成员 | 类型 | 用法 |", "| --- | --- | --- |",
    ...doc.api.map(([name, type, description]) => [`\`${name}\``, `\`${type}\``, description]
      .map(cell => cell.replaceAll("|", "\\|")).join(" | ")),
    "", "</div>", "", ...(doc.note ? [doc.note, ""] : []),
  )
  if (signatures.length) {
    lines.push("## 完整 API {#signatures}", "", '<api-reference :parts="parts">', "")
    for (const [index, c] of signatures.entries()) {
      const count = c.props.length + c.events.length + c.slots.length
      lines.push(
        `<details class="doc-signature" data-part="${html(c.name)}"${index === 0 ? " open" : ""} v-pre><summary><code>${html(componentTitle(c.name))}</code><span>${count} 个成员</span></summary>`,
        signatureTable("props", "属性", c.props), signatureTable("events", "事件", c.events), signatureTable("slots", "插槽", c.slots),
        "</details>", "",
      )
    }
    lines.push("</api-reference>", "")
  }
  const tag = doc.exportName.replace(/\B([A-Z])/g, "-$1").toLowerCase()
  lines.push("## 分组导出 {#exports}", "", `模板标签为 \`<${tag}>\`。`, "")
  for (const [label, names] of [
    ["组件", api.components.map(c => c.name)], ["函数与常量", api.values], ["类型", api.types],
  ] as const) {
    if (names.length) lines.push(`**${label}**　${names.map(name => "\`" + name + "\`").join("、")}`, "")
  }
  lines.push("<script setup>",
    'import { withBase } from "vitepress"',
    'import DemoFrame from "../.vitepress/theme/DemoFrame.vue"',
    'import ImportLine from "../.vitepress/theme/ImportLine.vue"',
    'import ApiReference from "../.vitepress/theme/ApiReference.vue"',
    ...demos.flatMap((demo, i) => [
      `import Composition${i} from "../${demo.source}.vue"`,
      `import Options${i} from "../.vitepress/generated/${demo.generated}.vue"`,
    ]),
    `const parts = ${JSON.stringify(signatures.map(c => c.name))}`, "</script>",
  )
  return lines.join("\n") + "\n"
}

export function generateComponentPages() {
  const slugs = sections.flatMap(section => section.slugs)
  const sorted = [...slugs].sort().join(",")
  const source = readdirSync(join(root, "src/components"), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
  const demos = readdirSync(join(root, "docs/demos")).filter(f => f.endsWith(".vue")).map(f => f.slice(0, -4))
  for (const [name, list] of [["源码", source], ["示例", demos], ["说明", Object.keys(catalog)]] as const) {
    if ([...list].sort().join(",") !== sorted)
      throw new Error(`文档分组与${name}不一致：${[...new Set([...list, ...slugs])].filter(s => !list.includes(s) || !slugs.includes(s)).join(", ")}`)
  }
  const types = readPublicApi(join(root, "dist/types"), slugs)
  const directory = join(root, "docs/components")
  mkdirSync(directory, { recursive: true })
  for (const section of sections) for (const slug of section.slugs) {
    const path = join(directory, slug + ".md")
    const page = renderPage(slug, section, types.get(slug)!)
    if (!existsSync(path) || readFileSync(path, "utf8") !== page) writeFileSync(path, page)
  }
  for (const file of readdirSync(directory).filter(f => f.endsWith(".md") && !slugs.includes(f.slice(0, -3)))) {
    const path = join(directory, file)
    if (readFileSync(path, "utf8").includes(marker)) unlinkSync(path)
  }
}
