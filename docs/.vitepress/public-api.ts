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

export function readPublicApi(typesDir: string, slugs: string[]) {
  const program = ts.createProgram([join(typesDir, "index.d.ts")], {
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true, skipLibCheck: true, types: [],
  })
  const checker = program.getTypeChecker()
  const result = new Map<string, PublicApi>()
  const vueAttributes = new Set(["key", "ref", "ref_for", "ref_key"])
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
      // Group entries export the canonical name before its compatibility aliases.
      if (!/^S[A-Z]/.test(name) || documented.has(symbol)) continue
      documented.add(symbol)
      const all = members(props).filter(p => !vueAttributes.has(p.name) && !p.name.startsWith("onVnode")
        && !((p.name === "class" || p.name === "style") && p.type === "unknown"))
      const events = all.filter(p => /^on[A-Z]/.test(p.name)).map(p => ({
        ...p, name: p.name[2].toLowerCase() + p.name.slice(3),
      }))
      api.components.push({ name, props: all.filter(p => !/^on[A-Z]/.test(p.name)), events, slots: members(slots) })
    }
    api.components.sort((a, b) => a.name.localeCompare(b.name, "en"))
    api.values.sort()
    api.types.sort()
    result.set(slug, api)
  }
  return result
}
