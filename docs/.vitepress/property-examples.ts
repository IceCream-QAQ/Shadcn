import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { compileTemplate } from "vue/compiler-sfc"
import type { PublicApi } from "./public-api"
import { scenes } from "../property-demos/scenes"
import { propertyRecipe } from "../property-demos/registry"
import { featured } from "../property-demos/featured"
import { outlineStyle, type PropertyPart, type SampleSource } from "../property-demos/runtime"
import type { Expression, PropertyDemo } from "../property-demos/schema"

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/^S(?=[A-Z])/, "s-").toLowerCase()
const escape = (s: string) => s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;")
export const propertyAnchor = (owner: string, name: string) => "prop-" + kebab(owner).slice(2) + "-" + name
const externalTags: Record<string, [string,string]> = {
  "vis-xy-container": ["VisXyContainer","import VisXyContainer from '@unovis/vue/containers/xy-container'"],
  "vis-grouped-bar": ["VisGroupedBar","import VisGroupedBar from '@unovis/vue/components/grouped-bar'"],
  "reka-toast-provider": ["RekaToastProvider","import { ToastProvider as RekaToastProvider } from 'reka-ui'"],
  "reka-toast-viewport": ["RekaToastViewport","import { ToastViewport as RekaToastViewport } from 'reka-ui'"],
}
const helpers: Record<string,string> = {
  h: 'import { h } from "vue"', markRaw: 'import { markRaw } from "vue"',
  parseDate: 'import { parseDate } from "@internationalized/date"',
  GroupedBar: 'import { GroupedBar } from "@unovis/ts/components/grouped-bar"',
  toast: 'import { toast } from "@icecreamqaq/shadcn/sonner"',
}
function attributes(owner: string, attrs: Record<string,string | null>) {
  return Object.entries(attrs).flatMap(([name, code]) => {
    if (code === null) return []
    if (name.startsWith("@") || name.startsWith("v-") || name.startsWith(":")) return [`${name}="${escape(code)}"`]
    // Crosshair forwards raw Vue attributes to Unovis, which reads camelCase keys.
    const key = owner === "SChartCrosshair" || name === "innerHTML" ? name
      : name === "enterKeyHint" && owner !== "SInputOtp" ? "enterkeyhint" : kebab(name)
    if (code === "true") return [key]
    if (/^'[^'\\]*'$/.test(code)) return [`${key}="${escape(code.slice(1,-1))}"`]
    return [`:${key}="${escape(code)}"`]
  }).join(" ")
}
function used(word: string, text: string) { return new RegExp("\\b" + word + "\\b").test(text) }
function usesHelper(word: string, code: string) {
  if (word === "toast") return /(?:^|[^\w.-])toast(?:$|[^\w-])/.test(code)
  if (word === "GroupedBar") return /\bGroupedBar\./.test(code)
  return new RegExp("\\b" + word + "\\s*\\(").test(code)
}
function sampleSource(owner: string, name: string, recipe: PropertyDemo, value: Expression, tags: Map<string,string>): {source: SampleSource; live: string} {
  const base = scenes[owner]
  const attrs = { ...base.attrs, ...recipe.attrs }
  const state = { ...base.state, ...recipe.state }
  const locals = { ...base.locals, ...recipe.locals }
  let template = (recipe.template ?? base.template).replaceAll("TARGET", kebab(owner))
  if (template.split("ATTRS").length !== 2) throw new Error(`${owner}.${name}: fixture must identify exactly one target`)
  // Vue's two-way binding owns its default. An explicit default would obscure what this example changes.
  if (recipe.model) {
    delete attrs[name]; delete attrs[name === "modelValue" ? "defaultValue" : "default" + name[0].toUpperCase() + name.slice(1)]
    attrs[name === "modelValue" ? "v-model" : "v-model:" + kebab(name)] = "setting"
    state.setting = value.code
    template += "\n<output>绑定值 {{ setting }}</output>"
  } else {
    attrs[name] = recipe.binding ?? "setting"
    locals.setting = value.code
  }
  if (recipe.form && !/<(?:s-)?form[ >]/.test(template)) {
    if (name !== "name") attrs.name ??= "'project'"
    template = '<form novalidate @submit.prevent="report = readForm($event.currentTarget)">\n' + template
      + '\n<button type="submit">检查表单</button>\n<output>{{ report }}</output>\n</form>'
    state.report = "''"
    locals.readForm = "form => (form.checkValidity() ? '有效' : '未通过校验') + ' · ' + JSON.stringify([...new FormData(form)])"
  }
  // Imported builders belong in the script: an Options API template cannot directly see module imports.
  for (const [key, code] of Object.entries(attrs)) {
    if (!code || !Object.keys(helpers).some(word=>usesHelper(word,code))) continue
    const variable = "example" + key.charAt(0).toUpperCase() + key.slice(1).replace(/-(\w)/g,(_,letter:string)=>letter.toUpperCase())
    locals[variable] = code
    attrs[key] = variable
  }
  const bindings = attributes(owner,attrs)
  const live = template.replace("ATTRS",(attrs.ref ? "" : 'ref="propertySubject" ') + bindings)
  template = template.replace("ATTRS", bindings).replace(/>\s*</g, ">\n<")
  // Keep only expressions used by this particular example, including dependencies between initializers.
  for (const key of Object.keys(state)) delete locals[key]
  const all = { ...locals, ...state }
  const needed = new Set(Object.keys(all).filter(key => used(key, template)))
  for (const key of needed) for (const other of Object.keys(all)) if (used(other, all[key])) needed.add(other)
  for (const obj of [locals,state]) for (const key of Object.keys(obj)) if (!needed.has(key)) delete obj[key]
  const text = [template,...Object.values(locals),...Object.values(state)].join("\n")
  const imports = new Set<string>(), components = new Set<string>(), library = new Set<string>()
  for (const m of template.matchAll(/<([a-z][\w-]*)\b/g)) {
    const tag = m[1], component = tags.get(tag)
    if (component) { components.add(component); library.add(component) }
    else if (externalTags[tag]) { components.add(externalTags[tag][0]); imports.add(externalTags[tag][1]) }
    else if (/^(s|reka|vis)-/.test(tag)) throw new Error(`Unknown example tag ${tag} at ${owner}.${name}`)
  }
  for (const [word, stmt] of Object.entries(helpers)) if (usesHelper(word,text)) imports.add(stmt)
  for (const stmt of [...base.imports ?? [],...recipe.imports ?? []]) imports.add(stmt)
  if (library.size) imports.add(`import { ${[...library].sort().join(", ")} } from "@icecreamqaq/shadcn"`)
  return { live, source: { template, imports:[...imports], components:[...components], locals, state, ...(text.includes("prop-example-outline") ? {css:outlineStyle} : {}) } }
}

export function preparePropertyExamples(root: string, groups: Map<string,PublicApi>) {
  const directory = join(root, "docs/.vitepress/generated/properties")
  mkdirSync(directory,{recursive:true})
  const parts = new Map<string,PropertyPart>()
  const owners = new Map([...groups.values()].flatMap(g=>g.components).map(c=>[c.name,c]))
  const tags = new Map([...owners.keys()].map(name=>[kebab(name),name]))
  const selected = new Map<string, Set<string>>()
  for (const [slug, byOwner] of Object.entries(featured)) {
    const group = groups.get(slug)
    if (!group) throw new Error(`属性卡片引用了未知组件页 ${slug}`)
    for (const [owner, names] of Object.entries(byOwner)) {
      const component = group.components.find(part => part.name === owner)
      if (!component || new Set(names).size !== names.length) throw new Error(`请检查 ${slug} 中的 ${owner} 卡片`)
      const props = selected.get(owner) ?? new Set<string>()
      for (const name of names) {
        if (!component.props.some(prop => prop.name === name)) throw new Error(`${slug} 没有公开属性 ${owner}.${name}`)
        props.add(name)
      }
      selected.set(owner, props)
    }
  }
  for (const [owner, names] of selected) {
    const props = owners.get(owner)!.props.filter(prop => names.has(prop.name))
    if (!scenes[owner]) throw new Error(`Missing property fixture for ${owner}`)
    const imports = new Set<string>(), libraryImports = new Set<string>(), renders = new Map<string,string>()
    const functions: string[] = [], cases: string[] = []
    const part: PropertyPart = {owner,entries:[]}
    for (const prop of props) {
      const recipe = propertyRecipe(owner,prop.name,prop.type)
      part.entries.push({ name:prop.name,title:recipe.title,description:recipe.description,
        choices:recipe.choices.map(c=>c.label),anchor:propertyAnchor(owner,prop.name),hint:recipe.hint ?? scenes[owner].hint })
      const samples = recipe.choices.map(choice=>{
        const {source:src,live:target} = sampleSource(owner,prop.name,recipe,choice,tags)
        for (const statement of src.imports) {
          if (statement.endsWith('from "@icecreamqaq/shadcn"')) src.components.filter(s=>s.startsWith("S")).forEach(s=>libraryImports.add(s))
          else imports.add(statement)
        }
        let render = renders.get(target)
        if (!render) {
          render = "render" + renders.size
          const result = compileTemplate({ source:target, filename:owner+".vue",id:"property",isProd:true,transformAssetUrls:false,
            compilerOptions:{ mode:"function",prefixIdentifiers:true,hoistStatic:false,cacheHandlers:false,runtimeGlobalName:"Vue" } })
          if (result.errors.length) throw new Error(`${owner}.${prop.name}: ${result.errors.join(", ")}`)
          // Embed the compiler's static function body in an ES module (no browser compiler or eval).
          functions.push(`const ${render} = (() => {\n${result.code}\n})()`)
          renders.set(target,render)
        }
        const data = {...src.locals,...src.state}
        const init = Object.entries(data).map(([k,v])=>`const ${k} = ${v}\n`).join("")
        return `{source:${JSON.stringify(src)},render:${render},components:{${src.components.join(",")}},init(){${init}return {${Object.keys(data).join(",")}}},observe:${JSON.stringify(recipe.observe) ?? "undefined"}}`
      })
      cases.push(`${JSON.stringify(prop.name)}:[${samples.join(",\n")}]`)
    }
    const program = ['import * as Vue from "vue"',...imports,`import { ${[...libraryImports].join(", ")} } from "@icecreamqaq/shadcn"`,...functions,`export default {\n${cases.join(",\n")}\n}\n`].join("\n")
    // Identical contexts shared by more than one subpath have one browser bundle and one source of copy.
    const path = join(directory,owner+".js")
    if (!existsSync(path) || readFileSync(path,"utf8")!==program) writeFileSync(path,program)
    parts.set(owner,part)
  }
  for (const file of readdirSync(directory)) if (file.endsWith(".js") && !parts.has(file.slice(0,-3))) unlinkSync(join(directory,file))
  return new Map([...groups.keys()].map(slug => [slug, Object.entries(featured[slug] ?? {}).map(([owner, names]) => ({
    owner, entries: names.map(name => parts.get(owner)!.entries.find(entry => entry.name === name)!),
  }))]))
}
