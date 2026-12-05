<template>
  <form aria-label="Rich select controls">
    <s-select v-model="choice" aria-label="Rich choices" placeholder="Select a value" name="choice">
      <s-option-group :label="groupLabel">
        <s-option :value="payload" :label="optionLabel" />
        <s-option :value="false" label="False value" />
        <s-option :value="''" label="Empty string" />
        <s-option :value="arrayValue" :label="arrayLabel" />
      </s-option-group>
      <s-option-group :label="disabledGroupLabel" disabled>
        <s-option value="blocked" label="Disabled choice" />
      </s-option-group>
    </s-select>
    <output data-testid="choice-kind">{{ kind }}</output>
    <button type="button" @click="optionLabel = newLabel">Replace label</button>
    <button type="button" @click="finishOld()">Finish old label</button>
    <s-select v-model="many" multiple aria-label="Multiple choices" name="many">
      <s-option v-for="item in shortlist" :key="item.label" :value="item.value" :label="item.label" />
    </s-select>
    <output data-testid="many">{{ many.map(item => item.id).join(',') }}</output>
    <s-select aria-label="Keyboard labels" placeholder="Choose by typing">
      <s-option value="first" label="First" />
      <s-option value="late" :label="keyboardLabel" />
    </s-select>
    <button type="button" data-testid="finish-keyboard-label" @click="finishKeyboard()">Complete label</button>
    <s-select aria-label="Template labels" default-value="team">
      <s-option-group>
        <template #label><strong>Team section</strong></template>
        <s-option value="team" label="Property fallback">
          <template v-if="useLabelSlot" #label="{ value }"><b>{{ caption }}</b><small> {{ value }}</small></template>
        </s-option>
        <s-option v-slot="{ value }" value="plain"><em>Default {{ value }}</em></s-option>
      </s-option-group>
    </s-select>
    <button type="button" @click="caption = 'Renamed'">Rename label</button>
    <button type="button" @click="useLabelSlot = !useLabelSlot">Toggle label slot</button>
    <s-select aria-label="Aligned selection" :content-props="{ position: 'item-aligned', 'aria-label': 'Aligned options', class: 'sv:border', onEscapeKeyDown: holdFirstEscape }"
      @update:open="value => { if (value) alignedOpens++ }">
      <s-option-group label="Unavailable" disabled><s-option value="blocked" label="Blocked" /></s-option-group>
      <s-option v-if="available" value="ready" label="Ready" />
    </s-select>
    <button type="button" data-testid="toggle-availability" @click="available = !available">Toggle availability</button>
    <output data-testid="aligned-opens">{{ alignedOpens }}</output>
  </form>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, ref, shallowRef } from 'vue'
import type { DisplayAble } from '@icecreamqaq/shadcn'
import { SSelect, SOption, SOptionGroup } from '@icecreamqaq/shadcn/select'

const groupLabel = async () => defineComponent({ render: () => h('b', 'Async group') })
const disabledGroupLabel = Promise.resolve([h('b', 'Disabled'), h('span', ' group')])
const payload = { id: 1 }
const arrayValue = [1, 2]
const arrayLabel = [h('i', 'Array'), h('small', ' choice')]
let settle: (value: string) => void
const original = new Promise<string>(resolve => { settle = resolve })
const finishOld = () => settle('Obsolete label')
const optionLabel = shallowRef<DisplayAble>(original)
const newLabel = () => Promise.resolve(h('strong', 'Resolved choice'))
const choice = shallowRef<unknown>(payload)
const kind = computed(() => choice.value === payload ? 'object' : choice.value === arrayValue ? 'same array' : typeof choice.value)
const shortlist = [{ value: { id: 1 }, label: 'First' }, { value: { id: 2 }, label: 'Second' }]
const many = ref<{ id: number }[]>([])
let finishKeyboard: () => void
const keyboardLabel = new Promise<string>(resolve => { finishKeyboard = () => resolve('Zebra') })
const caption = ref('Slotted')
const useLabelSlot = ref(true)
const available = ref(false)
const alignedOpens = ref(0)
let escapeCount = 0
function holdFirstEscape(event: KeyboardEvent) {
  if (++escapeCount === 1) event.preventDefault()
}
</script>
