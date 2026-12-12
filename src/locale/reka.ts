import { computed, inject, provide, type ComputedRef, type InjectionKey } from "vue"
import { defaultTranslations, injectConfigProviderContext, type TranslationKey, type Translations } from "reka-ui"
import { enUS, zhCN, type LocalePack } from "./packs.js"

const catalogKey: InjectionKey<ComputedRef<LocalePack>> = Symbol("shadcn primitive translations")
type Params = Record<string, string | number>
type Message = string | ((params: Params) => string)
type NativeConfig = NonNullable<ReturnType<typeof injectConfigProviderContext>>
function format(message: Message, params: Params, numbers?: Intl.NumberFormat) {
  if (typeof message === "function") return message(params)
  return message.replace(/\{(\w+)\}/g, (token, name: string) => {
    const value = params[name]
    return numbers && typeof value === "number" ? numbers.format(value) : String(value ?? token)
  })
}

/** Reka exposes a translator, not the outer provider's overrides. Keep its custom text and localize its English fallbacks. */
function primitiveMessages(pack: LocalePack, nativeTranslate?: NonNullable<NativeConfig["translate"]>) {
  const translate = nativeTranslate as ((key: TranslationKey, params?: Params) => string) | undefined
  const numbers = new Intl.NumberFormat(pack.name)
  return Object.fromEntries((Object.keys(defaultTranslations) as TranslationKey[]).map(key => {
    const english = defaultTranslations[key]
    if (english.includes("{")) return [key, (params: Params) => {
      const outer = translate?.(key, params)
      return outer != null && outer !== format(english, params) ? outer : format(pack.reka[key] as Message, params, numbers)
    }]
    const outer = translate?.(key)
    return [key, outer != null && outer !== english ? outer : pack.reka[key]]
  })) as Translations
}

export function useRekaLocale(pack: ComputedRef<LocalePack>, parent: NativeConfig | null, overrides: () => Partial<Translations> | undefined): ComputedRef<Partial<Translations> | undefined> {
  const inherited = inject(catalogKey, undefined)
  provide(catalogKey, pack)
  return computed(() => {
    // Let Reka inherit overrides between two scopes using the same dictionary.
    const extra = overrides()
    if (inherited?.value.reka === pack.value.reka && inherited.value.name === pack.value.name) return extra
    const builtIn = pack.value.reka === zhCN.reka || pack.value.reka === enUS.reka
    const native = !inherited && builtIn && parent?.locale?.value === pack.value.name ? parent.translate : undefined
    const base = primitiveMessages(pack.value, native)
    return extra ? { ...base, ...extra } : base
  })
}
