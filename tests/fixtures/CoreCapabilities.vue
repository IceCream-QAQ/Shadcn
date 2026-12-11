<template>
  <section aria-label="Core fixture">
    <s-date-range-picker aria-label="Filter dates" :model-value="range" @update:model-value="updateRange" />
    <output id="range-state">{{ rangeChanges }}|{{ range?.start.toString() }}|{{ range?.end.toString() }}</output>
    <button @click="acceptRange = !acceptRange">Reject range</button>
    <s-date-range-picker aria-label="Controlled dates" clear-label="Clear controlled dates" :model-value="fixedRange" :open="forcedOpen"
      :min-value="fixedRange.start" :max-value="fixedRange.end.add({ days: 2 })" :shortcuts="fixedShortcuts"
      @update:model-value="fixedRequests++" @update:open="openRequests++" />
    <button @click="forcedOpen = !forcedOpen">Set date popup</button>
    <output id="controlled-range">{{ fixedRequests }}|{{ openRequests }}</output>
    <form aria-label="Switch form">
      <s-switch name="notify" label="Notify" :model-value="enabled" :before-change="check" @update:model-value="updateSwitch" @change-error="errors++" />
    </form>
    <button @click="decide?.(true)">Approve</button><button @click="decide?.(false)">Decline</button><button @click="fail?.()">Error</button>
    <button @click="enabled = !enabled">External change</button><button @click="acceptSwitch = !acceptSwitch">Reject switch</button>
    <output id="switch-state">{{ attempts }}|{{ updates }}|{{ errors }}</output>
    <form @submit.prevent="submits++">
      <s-button type="submit" :loading="busy" :disabled="disabled"><span>Save record</span></s-button>
      <s-button as-child :loading="busy" :disabled="disabled" @click="parentClicks++">
        <a href="#destination" @click="childClicks++" @keydown.enter="keys++">Open record</a>
      </s-button>
      <s-button as-child :loading="busy"><button type="button" :disabled="false">Delegated button</button></s-button>
    </form>
    <button @click="busy = !busy">Toggle loading</button><button @click="disabled = !disabled">Business disabled</button>
    <output id="button-state">{{ submits }}|{{ parentClicks }}|{{ childClicks }}|{{ keys }}</output>
    <div id="native-layout" class="fixture-table">
      <s-table :data="rows" :columns="columns" row-key="id" sticky-header :max-height="150">
        <s-table-column prop="amount" label="Amount" fixed="right" align="right" :min-width="88" />
        <s-table-column prop="status" label="Status" fixed="right" :width="wide ? 115 : 72" show-overflow-tooltip>
          <template #cell="{ value }">{{ value }} — payment received</template>
          <template #overflow="{ value }"><strong>Declared {{ value }}</strong></template>
        </s-table-column>
        <template #overflow="{ row }"><em>Details for {{ row.id }}</em></template>
        <template #empty><span>Empty table</span></template>
      </s-table>
    </div>
    <div id="instance-layout" class="fixture-table">
      <s-data-table :table="table" sticky-header :max-height="150">
        <template #empty><span>Empty instance</span></template>
      </s-data-table>
    </div>
    <button @click="wide = !wide; table.setColumnSizing({ status: wide ? 115 : 72 })">Resize column</button>
    <button @click="table.getColumn('amount')?.toggleVisibility()">Hide amount</button>
    <button @click="short = !short">Change text</button><button @click="empty = !empty">Toggle rows</button>
    <s-dialog-provider v-if="host" :service="dialogs"><from-setup /></s-dialog-provider>
    <button @click="queue">Queue messages</button><button id="toggle-host" @click="host = !host">Toggle host</button>
    <output id="dialog-results">{{ answers.join(',') }}</output>
  </section>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, ref, shallowRef } from "vue"
import { CalendarDate } from "@internationalized/date"
import { columnPinningFeature, columnSizingFeature, columnVisibilityFeature, tableFeatures, useTable } from "@tanstack/vue-table"
import { SButton, SDataTable, SDateRangePicker, SDialogProvider, SSwitch, STable, STableColumn,
  createDialogService, useDialog, type DatePickerRange, type TableColumnLayout, type TableColumnOptions } from "@icecreamqaq/shadcn"

const range = shallowRef<DatePickerRange | null>(null)
const rangeChanges = ref(0), acceptRange = ref(true)
const forcedOpen = ref(false), openRequests = ref(0), fixedRequests = ref(0)
const fixedRange = { start: new CalendarDate(2026, 12, 5), end: new CalendarDate(2026, 12, 8) }
const fixedShortcuts = [
  { label: "Allowed range", value: { start: fixedRange.start, end: fixedRange.end.add({ days: 1 }) } },
  { label: "Outside limits", value: { start: fixedRange.start, end: fixedRange.end.add({ days: 3 }) } },
]
function updateRange(value: DatePickerRange | null) { rangeChanges.value++; if (acceptRange.value) range.value = value }
const enabled = ref(true), acceptSwitch = ref(true), attempts = ref(0), updates = ref(0), errors = ref(0)
let decide: ((allowed: boolean) => void) | undefined, fail: (() => void) | undefined
function check() {
  attempts.value++
  return new Promise<boolean>((resolve, reject) => { decide = resolve; fail = () => reject(new Error("Unavailable")) })
}
function updateSwitch(value: boolean) { updates.value++; if (acceptSwitch.value) enabled.value = value }
const busy = ref(false), disabled = ref(false), submits = ref(0), parentClicks = ref(0), childClicks = ref(0), keys = ref(0)
const empty = ref(false), short = ref(false), wide = ref(false)
const rows = computed(() => empty.value ? [] : Array.from({ length: 14 }, (_, i) => ({
  id: i + 1, name: short.value ? "OK" : "A long account name ".repeat(12), amount: i + 10, status: "Paid",
})))
const columns: TableColumnOptions<(typeof rows.value)[number]>[] = [
  { prop: "id", label: "ID", width: 65 }, { label: "Account", children: [{ prop: "name", label: "Name", width: 420, showOverflowTooltip: true }] },
]
const table = useTable({
  features: tableFeatures({ columnPinningFeature, columnSizingFeature, columnVisibilityFeature, columnMeta: {} as TableColumnLayout }),
  get data() { return rows.value },
  initialState: { columnPinning: { start: [], end: ["amount", "status"] } },
  columns: [
    { id: "billing", header: "Billing", columns: [
      { accessorKey: "id", header: "ID", size: 65 }, { accessorKey: "amount", header: "Amount", size: 88, meta: { align: "right" } },
    ] },
    { accessorKey: "name", header: "Name", size: 420, meta: { showOverflowTooltip: true } },
    { accessorKey: "status", header: "Status", size: 72 },
  ],
})
const dialogs = createDialogService(), host = ref(true), answers = ref<string[]>([])
let veto = true
function queue() {
  void dialogs.confirm({ title: "First question", onConfirm(event) { if (veto) { veto = false; event.preventDefault() } } })
    .then(yes => answers.value.push(String(yes)))
  void dialogs.alert("Read this").then(() => answers.value.push("read"))
}
const FromSetup = defineComponent({
  setup() {
    const actions = useDialog()
    return () => h("button", { onClick: async () => answers.value.push(String(await actions.confirm("From setup?"))) }, "Ask from setup")
  },
})
</script>

<style scoped>
.fixture-table { width: min(390px, 100%); }
</style>
