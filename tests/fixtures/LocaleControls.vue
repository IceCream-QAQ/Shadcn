<template>
  <section aria-label="Locale fixture">
    <button id="switch-language" type="button" @click="language = language === 'zh-CN' ? 'en-US' : 'zh-CN'">Switch language</button>
    <s-date-picker id="language-date" :model-value="day" />
    <s-date-picker id="language-placeholder" />
    <s-date-picker id="explicit-placeholder" placeholder="Billing date" aria-label="Billing filter" />
    <s-date-range-picker aria-label="Date interval" @update:model-value="changes++" />
    <form aria-label="Numeric settings">
      <s-number-field id="language-number" name="timeout" :model-value="1200.5" :step="0.1" :format-options="unit"
        aria-label="Configured timeout" @update:model-value="changes++" />
    </form>
    <s-config-provider :locale="zhCN">
      <s-number-field id="nested-number" :model-value="30" :format-options="unit" />
      <s-number-field id="override-number" :locale="enUS" :model-value="30" :format-options="unit" />
      <s-input :default-value="'keep'" clearable clear-label="Clear customer filter" />
    </s-config-provider>
    <s-pagination :total="120" :items-per-page="10" :page-sizes="[10, 20]" show-total />
    <s-config-provider :locale="partial">
      <s-pagination :total="20" show-total />
    </s-config-provider>
    <button type="button" @click="dialogs.confirm({ title: 'Partial language', locale: partial })">Ask with partial language</button>
    <button id="remove-translations" type="button" @click="removeTranslations">Remove translations</button>
    <button type="button" @click="readChart">Read chart</button><output id="chart-snapshot">{{ chartSnapshot }}</output>
    <s-upload :request="upload" aria-label="Attachments" />
    <button id="fail-upload" @click="fail?.()">Fail upload</button>
    <s-image-viewer :images="[pixel, pixel]" editable />
    <span id="locale-product">Product</span><span id="locale-account">Account</span>
    <s-tour :steps="[{ target: '#locale-product', title: 'Product' }, { target: '#locale-account', title: 'Account' }]">
      <template #trigger><s-button>Start guide</s-button></template>
    </s-tour>
    <s-dialog-provider :service="dialogs"><s-config-provider :locale="enUS"><scoped-ask /></s-config-provider></s-dialog-provider>
    <button type="button" @click="dialogs.confirm({ title: 'Delete report?', confirmLabel: 'Delete report' })">Ask</button>
    <button type="button" @click="dialogs.confirm({ title: 'Scoped?', locale: enUS })">Ask in English</button>
    <s-toaster :close-button="true" />
    <button type="button" @click="toast('Report ready', { duration: Infinity })">Notify</button>
    <output id="locale-changes">{{ changes }}</output>
  </section>
</template>

<script setup lang="ts">
import { defineComponent, h, inject, reactive, ref, type Ref } from "vue"
import { CalendarDate } from "@internationalized/date"
import {
  SButton, SChartTooltipContent, SConfigProvider, SDatePicker, SDateRangePicker, SDialogProvider, SImageViewer, SInput, SNumberField,
  SPagination, SToaster, STour, SUpload, componentToString, createDialogService, enUS, toast, useDialog, zhCN, type LocalePackInput, type UploadFile,
} from "@icecreamqaq/shadcn"
const language = inject<Ref<string>>("fixture-language")!
const changes = ref(0)
const day = new CalendarDate(2026, 12, 5)
const unit = { style: "unit", unit: "second", unitDisplay: "long" } as const
const dialogs = createDialogService()
const partial = reactive({
  name: "en-US", messages: { confirm: "Proceed" }, reka: { paginationLabel: "Local pages", paginationNext: "Forward" },
} satisfies LocalePackInput)
function removeTranslations() {
  Reflect.deleteProperty(partial.messages, "confirm")
  Reflect.deleteProperty(partial.reka, "paginationNext")
}
const chartSnapshot = ref("")
const tooltip = componentToString({ amount: { label: "Amount" } }, SChartTooltipContent)
function readChart() {
  const html = tooltip?.({ amount: 1200.5 }, new Date(2026, 11, 5)) ?? ""
  chartSnapshot.value = new DOMParser().parseFromString(html, "text/html").body.textContent ?? ""
}
const ScopedAsk = defineComponent({ setup() {
  const actions = useDialog()
  return () => h("button", { type: "button", onClick: () => actions.confirm("From an English subtree?") }, "Ask from subtree")
} })
const pixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
let fail: (() => void) | undefined
const upload = () => new Promise<UploadFile>((_, reject) => { fail = () => reject(new Error("offline")) })
</script>
