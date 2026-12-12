import { computed, inject, provide, type ComputedRef, type InjectionKey } from "vue"
import { defaultTranslations, injectConfigProviderContext, type TranslationKey, type Translations } from "reka-ui"
import { enUS, mergeLocaleEntries, zhCN, type LocalePack } from "./packs.js"

const catalogKey: InjectionKey<ComputedRef<LocalePack>> = Symbol("shadcn primitive translations")
const translationKeys = Object.keys(defaultTranslations) as TranslationKey[]
type Params = Record<string, string | number>
type Message = string | ((params: Params) => string)
type NativeConfig = NonNullable<ReturnType<typeof injectConfigProviderContext>>

// Resolving a partial pack in two scopes can produce distinct, equivalent dictionaries.
function sameTranslations(a: LocalePack["reka"], b: LocalePack["reka"]) {
  return a === b || translationKeys.every(key => a[key] === b[key])
}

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
  return Object.fromEntries(translationKeys.map(key => {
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
    const extra = overrides(), current = pack.value
    if (inherited?.value.name === current.name && sameTranslations(inherited.value.reka, current.reka)) return extra
    const native = !inherited && parent?.locale?.value === current.name
      && (sameTranslations(current.reka, zhCN.reka) || sameTranslations(current.reka, enUS.reka)) ? parent.translate : undefined
    const base = primitiveMessages(current, native)
    return mergeLocaleEntries(base, extra)
  })
}
