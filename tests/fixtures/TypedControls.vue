<script setup lang="ts">
import { ref } from "vue"
import { SCombobox, SField, SPagination, SProgress, SSelect, STabPane, STabs, type PanelItem, type TabItem } from "@icecreamqaq/shadcn"

const choices = [
  { label: "Group", options: [{ label: "Alpha", value: "a" }] },
  { label: "Beta", value: "b" },
]
const single = ref<string | null>("a"), many = ref(["b"])
const focused = ref<string[]>([])
function focus(event: FocusEvent) {
  if (event.currentTarget instanceof HTMLButtonElement) focused.value.push(event.currentTarget.id)
}
const items: PanelItem[] = [{ value: 0, label: "Zero" }]
const computedItems: TabItem[] = [
  { value: 0, label: "Zero", content: ({ item, value }) => `Body ${item.value}/${value}` },
]
</script>

<template>
  <section aria-label="Typed controls">
    <span id="choice-help">Choose a value</span>
    <SField label="Owner" description="Help" error="Problem" required>
      <SSelect id="owner" v-model="single" :options="choices" clearable title="Pick owner"
        aria-label="Owner" aria-describedby="choice-help" @focus="focus" />
    </SField>
    <SField label="Reviewers" description="Help" error="Problem" required>
      <SCombobox id="reviewers" v-model="many" :options="choices" multiple clearable title="Find reviewers"
        aria-label="Reviewers" aria-describedby="choice-help" @focus="focus" />
    </SField>
    <output id="focus-log">{{ focused.join() }}</output>
    <SProgress aria-label="Rate" :model-value="42" show-text as-child><div /></SProgress>
    <SPagination aria-label="Results" :total="40" :items-per-page="10" show-total />

    <STabs aria-label="Configured" :items="items" :model-value="0">
      <template #label="{ item, value }">Label {{ item.value }}/{{ value }}</template>
      <template #content="{ item, value }">Panel {{ item.value }}/{{ value }}</template>
    </STabs>
    <STabs ariaLabel="Declared" :default-value="0" v-slot="{ modelValue }">
      <STabPane :value="0">
        <template #label="{ item, value }">Pane {{ item.value }}/{{ value }}</template>
        <template #content="{ item, value }">Content {{ modelValue }}/{{ item.value }}/{{ value }}</template>
      </STabPane>
      <STabPane value="next" v-slot="{ item, value }">Default {{ item.value }}/{{ value }}</STabPane>
    </STabs>
    <STabs aria-label="Rendered" :model-value="0" :items="computedItems"
      :render-label="({ item, value }) => 'Rendered ' + item.value + '/' + value" />
  </section>
</template>
