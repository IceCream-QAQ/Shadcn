<script setup lang="ts">
import { ConfigProvider, injectConfigProviderContext, type Translations } from "reka-ui"
import { useComponentLocale } from "../../locale/context.js"
import type { LocaleValue } from "../../locale/packs.js"
import { useRekaLocale } from "../../locale/reka.js"

defineOptions({ name: "SConfigProvider", inheritAttrs: false })
const props = defineProps<{ locale?: LocaleValue; translations?: Partial<Translations> }>()
defineSlots<{ default?(scope: { locale: string }): any }>()
const { locale, pack } = useComponentLocale(() => props.locale)
const parent = injectConfigProviderContext(null)
const translations = useRekaLocale(pack, parent, () => props.translations)
</script>

<template>
  <ConfigProvider :locale="locale" :translations="translations" :dir="parent?.dir?.value" :nonce="parent?.nonce?.value"
    :scroll-body="parent?.scrollBody?.value" :teleport-to="parent?.teleportTo?.value" :use-id="parent?.useId">
    <slot :locale="locale" />
  </ConfigProvider>
</template>
