<template>
  <section aria-label="Interaction fixture">
    <form aria-label="File preview" @submit.prevent="fileSubmits++">
      <s-attachment title="Fallback file" previewable
        :preview-props="{ 'aria-expanded': fileOpen, 'aria-controls': 'file-preview' }" @preview="fileOpen = !fileOpen">
        <template #title>Review.txt</template>
        <template v-if="fileActions" #actions><a href="data:text/plain,Review" download="Review.txt">Download review</a></template>
      </s-attachment>
      <p id="file-preview" v-show="fileOpen">Review contents</p>
      <button type="button" @click="fileActions = !fileActions">Toggle file actions</button>
      <output id="file-submits">{{ fileSubmits }}</output>
    </form>
    <s-input aria-label="Draft" default-value="start" />
    <s-input aria-label="Protected" :model-value="locked" @update:model-value="attempts++" />
    <output id="attempts">{{ attempts }}</output>
    <button @click="locked = 'parent'">Set from parent</button>
    <s-native-select aria-label="Native" :model-value="0" :options="choices" />
    <s-select aria-label="Configured select" :model-value="0" :options="grouped">
      <template #group-label="{ group, label }"><strong>{{ label }}</strong><small> ({{ group.options.length }})</small></template>
      <template #option="{ label }"><b>{{ label }}</b></template>
    </s-select>
    <s-select aria-label="Declared select" :default-value="0">
      <s-option-group label="Count">
        <s-option v-for="item in choices" :key="item.value" :value="item.value" :label="item.label" />
      </s-option-group>
    </s-select>
    <select-options />
    <s-combobox aria-label="Search choices" placeholder="Find an entry" default-search="Ze" :options="grouped">
      <template #option="{ option }"><span>{{ option.label }}</span></template>
    </s-combobox>
    <s-command class="commands" default-search="On" :options="grouped" placeholder="Command query">
      <template #option="{ option }"><b>{{ option.label }}</b></template>
    </s-command>
    <s-menu aria-label="Navigation" v-model="active" :options="menu" :default-expanded-keys="['root']">
      <template #label="{ option }"><span>{{ option.label }}</span></template>
    </s-menu>
    <output id="active">{{ active }}</output>
    <s-menu aria-label="Fixed navigation" :expanded-keys="[]" @update:expanded-keys="requested = $event.join(',')">
      <s-sub-menu value="fixed" label="Fixed branch"><s-menu-item value="nested">Nested</s-menu-item></s-sub-menu>
    </s-menu>
    <output id="requested">{{ requested }}</output>
    <s-data-table :data="rows" :columns="columns" row-key="id">
      <s-table-column v-if="extra" prop="name" label="Person" sortable>
        <template #default="{ row }"><em>{{ row.name }}</em></template>
      </s-table-column>
    </s-data-table>
    <button @click="extra = !extra">Toggle column</button>
    <s-alert title="Fallback" :description="notice"><template #title><strong>Slot title</strong></template></s-alert>
    <s-dialog title="Review" :description="notice">
      <template #trigger><button>Open review</button></template>
      <template #footer="{ close }"><button @click="close">Finish review</button></template>
    </s-dialog>
    <s-dropdown-menu trigger-label="Flags">
      <s-menu-item type="checkbox" value="flag" label="Flag" default-checked @select.prevent />
    </s-dropdown-menu>
    <s-dropdown-menu :options="actions" @select="option => chosen = String(option.key)">
      <template #trigger><button>Record actions</button></template>
    </s-dropdown-menu>
    <output id="chosen-action">{{ chosen }}</output>
    <s-form v-model="form">
      <s-form-field name="email" v-slot="{ componentField }"><s-input aria-label="Form email" v-bind="componentField" /></s-form-field>
    </s-form>
    <output id="email">{{ form.email }}</output>
    <button @click="form = { email: 'external' }">Reset email</button>
    <s-form :model-value="fixedForm">
      <s-form-field name="email" v-slot="{ componentField }"><s-input aria-label="Fixed email" v-bind="componentField" /></s-form-field>
    </s-form>
    <s-form-field name="fixedField" model-value="origin" v-slot="{ componentField }">
      <s-input aria-label="Standalone field" v-bind="componentField" />
    </s-form-field>
    <s-resizable-panel-group data-testid="split" direction="horizontal" :handle-props="{ 'aria-label': 'Resize region' }" :layout="layout" @update:layout="layoutRequests++" style="width: 400px; height: 64px">
      <s-resizable-panel>Left</s-resizable-panel><s-resizable-panel>Right</s-resizable-panel>
    </s-resizable-panel-group>
    <output id="layout-requests">{{ layoutRequests }}</output>
    <button @click="layout = [65, 35]">Set layout</button>
    <s-carousel aria-label="Slides" :index="slide" :items="slides" style="width: 280px"
      @update:index="slideRequests++" />
    <output id="slide-requests">{{ slideRequests }}</output>
    <button @click="slide = 1">Set slide</button>
    <button @click="notify">Show notification</button><s-toast-toaster />
    <button @click="notifyDefault">Show default notice</button>
    <button type="button" @click="compact = true">Load compact collections</button>
    <compact-components v-if="compact" />
    <collection-layouts />
    <slot-layouts />
    <button v-if="!presentation" @click="presentation = true">Test presentation controls</button>
    <presentation-controls v-else />
  </section>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'
import CollectionLayouts from './CollectionLayouts.vue'
import PresentationControls from './PresentationControls.vue'
import SlotLayouts from './SlotLayouts.vue'
import CompactComponents from './CompactComponents.vue'
import SelectOptions from './SelectOptions.vue'
import { toast as sonner, useToast, type MenuOption, type TableColumnOptions } from '@icecreamqaq/shadcn'

const presentation = ref(false)
const compact = ref(false)
const locked = ref('fixed')
const fileOpen = ref(false)
const fileActions = ref(true)
const fileSubmits = ref(0)
const attempts = ref(0)
const active = ref<string | number | null>(0)
const requested = ref('')
const choices = [{ value: 0, label: 'Zero' }, { value: 1, label: 'One' }]
const grouped = [{ label: 'Count', options: choices }]
const menu: MenuOption[] = [{ key: 'root', label: 'Team', children: [{ key: 0, label: 'Overview' }, { key: 1, label: 'Members' }, { key: 2, label: 'Inactive', disabled: true }] }]
const rows = [{ id: 2, name: 'Zoe' }, { id: 1, name: 'Ada' }]
const columns: TableColumnOptions<typeof rows[number]>[] = [{ prop: 'id', label: 'ID', renderCell: ({ value }) => h('code', String(value)) }]
const extra = ref(true)
const notice = h('i', 'VNode description')
const form = ref({ email: 'initial' })
const fixedForm = { email: 'fixed' }
const actions: MenuOption[] = [{ key: 'records', label: 'Records', children: [{ key: 'archive', label: 'Archive record' }] }]
const chosen = ref('')
const layout = ref([30, 70])
const layoutRequests = ref(0)
const slide = ref(0)
const slideRequests = ref(0)
const slides = [{ value: 'one', label: 'Slide one' }, { value: 'two', label: 'Slide two' }]
const { toast } = useToast()
const notify = () => toast({ title: h('b', 'Saved record'), description: () => h('i', 'Feedback body') })
const notifyDefault = () => sonner.success(h('b', 'Default notice'))
</script>
