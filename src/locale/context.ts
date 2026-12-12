import { computed, inject, provide, toValue, type App, type ComputedRef, type InjectionKey, type MaybeRefOrGetter } from "vue"
import { injectConfigProviderContext } from "reka-ui"
import { enUS, mergeLocaleEntries, zhCN, type LocalePack, type LocaleValue } from "./packs.js"
export type { LocaleValue } from "./packs.js"

const localeKey: InjectionKey<ComputedRef<LocalePack>> = Symbol("shadcn locale")
export interface ShadcnOptions { locale?: MaybeRefOrGetter<LocaleValue> }

function resolve(value: LocaleValue, parent?: LocalePack): LocalePack {
  if (value === zhCN) return zhCN
  if (value === enUS) return enUS
  let code: string
  try { code = Intl.getCanonicalLocales(typeof value === "string" ? value : value.name)[0] ?? zhCN.name }
  catch { code = zhCN.name }
  if (typeof value !== "string") {
    return {
      name: code,
      messages: mergeLocaleEntries(zhCN.messages, value.messages),
      reka: mergeLocaleEntries(zhCN.reka, value.reka),
    }
  }
  const language = code.split("-")[0]
  const pack = parent?.name.split("-")[0] === language ? parent : language === "en" ? enUS : zhCN
  return code === pack.name ? pack : { ...pack, name: code }
}
export function installLocale(app: App, options?: ShadcnOptions) {
  if (options?.locale !== undefined) app.provide(localeKey, computed(() => resolve(toValue(options.locale) ?? zhCN)))
}

/** An explicit locale also scopes the component's private parts, slots and portals. */
export function useComponentLocale(local?: () => LocaleValue | undefined) {
  const parent = inject(localeKey, undefined)
  const reka = injectConfigProviderContext(null)
  const state = computed(() => {
    const value = local?.()
    if (value !== undefined) return resolve(value, parent?.value)
    return parent?.value ?? resolve(reka?.locale?.value ?? zhCN)
  })
  if (local) provide(localeKey, state)
  const locale = computed(() => state.value.name)
  const messages = computed(() => state.value.messages)
  const numbers = computed(() => new Intl.NumberFormat(locale.value))
  return { locale, pack: state, messages, formatNumber: (value: number | bigint) => numbers.value.format(value) }
}
