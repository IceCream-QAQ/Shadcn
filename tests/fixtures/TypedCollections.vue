<script setup lang="ts">
import { ref } from "vue"
import {
  SCombobox, SDataTable, SField, SOption, SOptionGroup, SSelect, STable, STableColumn, createTableColumn, isTableFieldCell,
  type SelectEntry, type TableColumnOptions,
} from "@icecreamqaq/shadcn"
import { SSelect as Select } from "@icecreamqaq/shadcn/select"
import { SCombobox as Combobox } from "@icecreamqaq/shadcn/combobox"
import { STabs, STabPane, type TabScope } from "@icecreamqaq/shadcn/tabs"
import { SProgress } from "@icecreamqaq/shadcn/progress"
import { SPagination } from "@icecreamqaq/shadcn/pagination"
import { createTableColumn as columnFactory, isTableFieldCell as fieldCell, type TableCellScope } from "@icecreamqaq/shadcn/table"

const options = [{ value: "qq", label: "QQ" }]
const groups: SelectEntry<string, string>[] = [{ label: "Accounts", options }]
const mixed = [{ value: "qq", label: "QQ" }, { value: 0, label: "Guest" }]
const grouped = [{ label: "Providers", options }, { label: "Email", value: "mail" }]
const reversed = [{ label: "Email", value: "mail" }, { label: "Providers", options }]
const heterogeneous = [{ label: "Providers", options }, { label: "Guest", value: 0 }]
const optional = [{ label: "Optional", options: [{ label: "None", value: undefined }] }, { label: "Guest", value: 0 }]
const objects = [{ value: { id: 1 }, label: async () => "Ada" }]
const selected = ref("qq"), nullable = ref<string | null>(null), many = ref<string[]>([])
const multiple = ref(false)
const stringOnly = (value: string) => value.toUpperCase()
const numberOnly = (value: number) => value.toFixed()
const keyOnly = (event: KeyboardEvent) => event.key
const tabLabel = ({ item, value }: TabScope) => String(item.value) + value

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false
type Assert<T extends true> = T
type Single = Parameters<typeof SSelect<string>>[0]
type Multi = Parameters<typeof SCombobox<string, true>>[0]
type Update<T> = T extends { "onUpdate:modelValue"?: (value: infer V) => unknown } ? V : never
type SingleUpdate = Assert<Equal<Update<Single>, string>>
type MultiUpdate = Assert<Equal<Update<Multi>, string[]>>
type Clearable = Assert<Equal<Update<Parameters<typeof Select<string, false, true>>[0]>, string | null>>
type Reset = Assert<Equal<Update<Parameters<typeof Combobox<string, false, true, 0>>[0]>, string | 0>>
type Highlight = Assert<Equal<NonNullable<Parameters<NonNullable<Multi["onHighlight"]>>[0]>["value"], string>>
type Invalid = Assert<Equal<Parameters<NonNullable<Multi["onInvalid"]>>[0], string>>
type Slots = NonNullable<ReturnType<typeof SSelect<string>>["__ctx"]>["slots"]
type OptionValue = Assert<Equal<Parameters<NonNullable<Slots["option"]>>[0]["option"]["value"], string>>
const legacy: InstanceType<typeof SSelect>["$props"] = { options, modelValue: "qq" }
// @ts-expect-error The default value has the same type as the selected value.
const wrongInitial: Single = { defaultValue: 1 }
// @ts-expect-error A multi-select callback receives the entire array.
const wrongHandler: Multi = { "onUpdate:modelValue": stringOnly }

type User = { id: number; name: string; note?: string }
const rows: User[] = [{ id: 1, name: "Ada" }]
function checkField(cell: TableCellScope<User>) {
  if (fieldCell(cell, "name")) {
    type Name = Assert<Equal<typeof cell.value, string>>
    // @ts-expect-error name is not a number
    cell.value.toFixed()
  }
  if (isTableFieldCell(cell, "note")) {
    type Note = Assert<Equal<typeof cell.value, string | undefined>>
    // @ts-expect-error optional fields can be missing
    cell.value.toUpperCase()
  }
  // @ts-expect-error missing row property
  fieldCell(cell, "missing")
}
const column = createTableColumn<User>()
const columns: TableColumnOptions<User>[] = [
  { prop: "name", renderCell: ({ value }) => value.toUpperCase(), renderOverflow: ({ value }) => value.trim() },
  { label: "Group", children: [{ prop: "id", renderCell: ({ value }) => value.toFixed() }] },
  column({ key: "active", accessor: row => row.id > 0, renderCell: ({ value }) => {
    type BooleanValue = Assert<Equal<typeof value, boolean>>
    return value ? "Yes" : "No"
  } }),
  columnFactory<User>()({ prop: "name", accessor: row => row.name.length, renderCell: ({ value }) => value.toFixed() }),
]
// @ts-expect-error The field value is a string.
const wrongField: TableColumnOptions<User> = { prop: "name", renderCell: ({ value }) => value.toFixed() }
// @ts-expect-error An optional field may be missing.
const wrongOptional: TableColumnOptions<User> = { prop: "note", renderCell: ({ value }) => value.trim() }
// @ts-expect-error The accessor returns a boolean.
column({ accessor: row => row.id > 1, renderOverflow: ({ value }) => value.toFixed() })
</script>

<template>
  <Select :options="grouped" v-model="many" multiple ariaLabel="Multiple" @update:model-value="v => v.map(stringOnly)" />
  <SSelect :options="grouped" v-model="selected" />
  <SField label="Account" description="Select one" required>
    <template #control="{ controlProps }"><SCombobox v-bind="controlProps" :options="grouped" /></template>
  </SField>
  <Combobox :options="reversed" v-model="selected" ariaLabel="Single" @update:model-value="stringOnly">
    <template #option="{ option }">{{ option.value.toUpperCase() }}</template>
    <template #group-label="{ group }">{{ group.options[0].value.trim() }}</template>
  </Combobox>
  <Select :options="[{label: 'None', options: []}, ...grouped]" v-model="selected" />
  <Combobox :options="heterogeneous" :model-value="0" @update:model-value="v => typeof v === 'number' ? v.toFixed() : v.trim()" />
  <Select :options="optional" :default-value="[undefined, 0]" multiple />
  <STabs :items="[{ label: 'A', value: 1, content: tabLabel }]" :render-label="tabLabel" />
  <STabPane value="a" :content="({ item, value }) => String(item.value) + value" />
  <!-- @vue-expect-error -->
  <Select :options="grouped" :model-value="[undefined]" multiple />
  <!-- @vue-expect-error -->
  <Combobox :options="grouped" :default-value="1" />
  <!-- @vue-expect-error -->
  <Select :options="heterogeneous" :model-value="true" />
  <!-- @vue-expect-error -->
  <Combobox :options="optional" @update:model-value="numberOnly" />
  <!-- @vue-expect-error -->
  <Select :options="grouped" @focus="keyOnly" />
  <!-- @vue-expect-error -->
  <Combobox :options="grouped" @blur="keyOnly" />
  <!-- @vue-expect-error -->
  <SSelect :options="grouped" titlle="Misspelled" />
  <!-- @vue-expect-error -->
  <SCombobox :options="grouped" aria-labe="Misspelled" />
  <!-- @vue-expect-error -->
  <SProgress :aria-label="false" />
  <!-- @vue-expect-error -->
  <SPagination :total="40" :aria-label="42" />
  <!-- @vue-expect-error -->
  <STabs :aria-label="42" />
  <!-- @vue-expect-error -->
  <STabs v-slot="{ item }">{{ item }}</STabs>
  <!-- @vue-expect-error -->
  <STabPane value="a" v-slot="{ modelValue }">{{ modelValue }}</STabPane>
  <!-- @vue-expect-error -->
  <STabPane value="a" :content="({ item }) => item.missing" />
  <SSelect v-model="selected" :options="groups" @update:model-value="stringOnly">
    <template #option="{ option }">{{ option.value.toUpperCase() }}</template>
    <template #group-label="{ group }">{{ group.options[0]?.value.toUpperCase() }}</template>
    <template #value="{ modelValue }">{{ modelValue?.toUpperCase() }}</template>
  </SSelect>
  <SCombobox v-model="many" multiple :options="options" @update:model-value="values => values.map(stringOnly)"
    @highlight="item => item?.value.toUpperCase()" @invalid="stringOnly" :render-value="({ modelValue }) => modelValue.join()" />
  <Select v-model="nullable" clearable :options="options" />
  <Combobox clearable :options="options" @update:model-value="stringOnly" />
  <SSelect :options="options" :clear-value="0" clearable @update:model-value="v => v === 0 ? '' : v.toUpperCase()" />
  <SCombobox :options="options" reset-model-value-on-clear :clear-value="() => undefined" @update:model-value="v => v?.trim()" />
  <SSelect :options="objects" :model-value="{ id: 2 }" :by="(a, b) => a.id === b.id" :render-option="({ option }) => option.value.id" />
  <SCombobox :options="mixed" :model-value="0" />
  <SSelect :options="[{ label: 'Pair', value: [1, 2] }]" :model-value="[1, 2]" />
  <SSelect :options="[]" v-model="selected" />
  <SSelect :default-value="selected" @update:model-value="v => v.toUpperCase()" />
  <SSelect :options="[{ label: 'Zero', value: 0, renderLabel: ({ option }) => option.value.toFixed() }]" />
  <SCombobox :multiple="multiple" :options="options" :model-value="multiple ? many : selected" />
  <!-- @vue-generic {string | number} -->
  <SSelect :model-value="0">
    <SOptionGroup label="Account"><SOption :value="0" v-slot="{ value }">{{ value.toFixed() }}</SOption></SOptionGroup>
  </SSelect>
  <!-- @vue-expect-error -->
  <SSelect :model-value="123" :options="options" />
  <!-- @vue-expect-error -->
  <SCombobox :model-value="123" :options="options" />
  <!-- @vue-expect-error -->
  <Select :options="groups" :default-value="1" />
  <!-- @vue-expect-error -->
  <Combobox :options="options" @update:model-value="numberOnly" />
  <!-- @vue-expect-error -->
  <SSelect :options="options" multiple :model-value="'qq'" />
  <!-- @vue-expect-error -->
  <SCombobox :options="options" multiple :model-value="['qq', 0]" />
  <!-- @vue-expect-error -->
  <SSelect :options="options" clearable v-model="selected" />
  <!-- @vue-expect-error -->
  <SCombobox :options="options" reset-model-value-on-clear @update:model-value="stringOnly" />
  <!-- @vue-expect-error -->
  <SCombobox :options="options" multiple :clear-value="() => [42]" />
  <!-- @vue-expect-error -->
  <SSelect :options="[{ value: 1 }]" />
  <!-- @vue-expect-error -->
  <SCombobox :options="[{ label: 'Group', options: [{ value: 1 }] }]" />
  <!-- @vue-expect-error -->
  <SSelect :options="objects" :model-value="{ id: 'bad' }" />
  <!-- @vue-expect-error -->
  <SCombobox :options="mixed" :model-value="false" />
  <!-- @vue-expect-error -->
  <SSelect :options="groups" :render-option="({ option }) => option.value.toFixed()" />
  <!-- @vue-expect-error -->
  <SCombobox :options="options" multiple :render-value="({ modelValue }) => modelValue.toUpperCase()" />
  <!-- @vue-expect-error -->
  <SCombobox :options="options" @invalid="numberOnly" />
  <!-- @vue-expect-error -->
  <SSelect :options="objects" :by="(a, b) => a.missing === b.id" />
  <SCombobox :options="groups">
    <template #option="{ option }">
      <!-- @vue-expect-error -->
      <span :title="option.value.toFixed()" />
    </template>
  </SCombobox>

  <STable :data="rows" :columns="columns">
    <template #cell="{ row, value }">
      {{ row.name }}
      <!-- @vue-expect-error -->
      <span :title="row.missing" />
      <!-- @vue-expect-error -->
      <span :title="value.toUpperCase()" />
    </template>
  </STable>
  <STable :data="rows" :columns="[{ prop: 'id' }, { prop: 'name' }]" row-key="id">
    <template #cell="cell">
      <span v-if="isTableFieldCell(cell, 'name')">{{ cell.value.toUpperCase() }}</span>
      <template v-else-if="fieldCell(cell, 'id')">
        {{ cell.value.toFixed() }}
        <!-- @vue-expect-error -->
        <span :title="cell.value.toUpperCase()" />
      </template>
      <!-- @vue-expect-error -->
      <span v-else :title="cell.value.trim()" />
    </template>
  </STable>
  <!-- @vue-expect-error -->
  <STable :data="rows" row-key="missing" />
  <SDataTable :data="rows" :columns="[{ prop: 'id', renderCell: ({ value }) => value.toFixed() }]" />
  <!-- @vue-generic {User, 'name'} -->
  <STableColumn prop="name" v-slot="{ value }">{{ value.toUpperCase() }}</STableColumn>
  <!-- @vue-expect-error -->
  <STable :data="rows" :columns="[{ prop: 'missing' }]" />
  <!-- @vue-expect-error -->
  <STable :data="rows" :columns="[{ prop: 'name', renderCell: ({ value }) => value.toFixed() }]" />
</template>
