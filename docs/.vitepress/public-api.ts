import { join } from "node:path"
import ts from "typescript"

interface Member {
  name: string
  type: string
  required: boolean
}

interface Signature {
  name: string
  props: Member[]
  events: Member[]
  slots: Member[]
}

export interface PublicApi {
  components: Signature[]
  values: string[]
  types: string[]
}

export function readPublicApi(typesDir: string, slugs: string[], { includeAliases = false } = {}) {
  const program = ts.createProgram([join(typesDir, "index.d.ts")], {
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true, skipLibCheck: true, types: [],
  })
  const checker = program.getTypeChecker()
  const result = new Map<string, PublicApi>()
  const vueAttributes = new Set(["key", "ref", "ref_for", "ref_key"])
  // These two components explicitly forward configuration that their generated Vue
  // declarations omit. Read the same dependency types that their implementations use.
  function forwardedType(path: string, name: string) {
    const source = program.getSourceFiles().find(f => f.fileName.endsWith(path))
    const module = source && checker.getSymbolAtLocation(source)
    const symbol = module && checker.getExportsOfModule(module).find(s => s.name === name)
    if (!symbol) throw new Error(`无法读取透传属性 ${name} (${path})`)
    return checker.getDeclaredTypeOfSymbol(symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)
  }
  const forwarded = new Map([
    ["SChartCrosshair", forwardedType("/@unovis/ts/components/crosshair/config.d.ts", "CrosshairConfigInterface")],
    ["SToastToaster", forwardedType("/reka-ui/dist/index.d.ts", "ToastProviderProps")],
  ])
  const native: Record<string, Record<string,string>> = {
    SButton: { type: '"button" | "submit" | "reset"', disabled: "boolean" },
    SNativeSelect: { disabled: "boolean" }, SChartCrosshair: { data: "Datum[]" },
  }
  const callbackProps: Record<string,string[]> = {
    SForm:["onSubmit","onInvalidSubmit"], SToast:["onOpenChange"],
  }
  for (const slug of slugs) {
    const file = program.getSourceFile(join(typesDir, "components", slug, "index.d.ts"))
    const module = file && checker.getSymbolAtLocation(file)
    if (!file || !module) throw new Error(`缺少 ${slug} 的发布声明，请运行 bun run build。`)
    const api: PublicApi = { components: [], values: [], types: [] }
    const documented = new Set<ts.Symbol>()
    function typeOf(type: ts.Type | undefined, key: string) {
      const symbol = type?.getProperty(key)
      return symbol && checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(symbol, file!))
    }
    function members(type: ts.Type | undefined): Member[] {
      return (type?.getProperties() ?? []).map(symbol => ({
        name: symbol.name,
        type: checker.typeToString(checker.getTypeOfSymbolAtLocation(symbol, file!), file)
          .replace(/import\(["'][^"']+["']\)\./g, "").replace(/ \| undefined$/, ""),
        required: !(symbol.flags & ts.SymbolFlags.Optional),
      }))
    }
    for (const entry of checker.getExportsOfModule(module)) {
      const name = entry.name
      const symbol = entry.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(entry) : entry
      if (!(symbol.flags & ts.SymbolFlags.Value)) {
        api.types.push(name)
        continue
      }
      const type = checker.getTypeOfSymbolAtLocation(symbol, file)
      const instance = type.getConstructSignatures()[0]?.getReturnType()
      let props = typeOf(instance, "$props")
      let slots = typeOf(instance, "$slots")
      // Generic Vue SFCs publish a call signature whose first argument is props.
      const parameters = type.getCallSignatures()[0]?.getParameters()
      if (!props && parameters?.[0]?.name === "__VLS_props") {
        props = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(parameters[0], file))
        if (parameters[1]) slots = typeOf(checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(parameters[1], file)), "slots")
      }
      if (!props) {
        api.values.push(name)
        continue
      }
      // The docs show the canonical name once. The plugin also registers prefixed aliases.
      if (!/^S[A-Z]/.test(name) || (!includeAliases && documented.has(symbol))) continue
      documented.add(symbol)
      const all = members(props).filter(p => !vueAttributes.has(p.name) && !p.name.startsWith("onVnode")
        && !((p.name === "class" || p.name === "style") && p.type === "unknown"))
      const isListener = (p: Member) => /^on[A-Z]/.test(p.name) && !callbackProps[name]?.includes(p.name)
      const events = all.filter(isListener).map(p => ({
        ...p, name: p.name[2].toLowerCase() + p.name.slice(3),
      }))
      const publicProps = new Map(all.filter(p => !isListener(p)).map(p => [p.name, p]))
      for (const p of members(forwarded.get(name))) publicProps.set(p.name, p)
      for (const [key, type] of Object.entries(native[name] ?? {})) {
        if (!publicProps.has(key)) publicProps.set(key, { name: key, type, required: false })
      }
      api.components.push({ name, props: [...publicProps.values()], events, slots: members(slots) })
    }
    api.components.sort((a, b) => a.name.localeCompare(b.name, "en"))
    api.values.sort()
    api.types.sort()
    result.set(slug, api)
  }
  return result
}
