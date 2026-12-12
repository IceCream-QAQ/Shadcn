<template>
  <section aria-label="Compact collections">
    <form aria-label="Location">
      <s-combobox v-model="chosen" name="location" aria-label="Choose location" placeholder="Choose" search-placeholder="City search" clearable>
        <s-option-group :label="async () => 'Cities'">
          <s-option :value="city" text-value="Shanghai SHA" @select="capture">
            <template #label><b>上海</b></template>
          </s-option>
          <s-option :value="false" label="Off" />
          <s-option value="dynamic" :label="dynamicLabel" />
        </s-option-group>
      </s-combobox>
    </form>
    <button type="button" data-testid="change-city-label" @click="dynamicLabel = 'Updated city'">Change city label</button>
    <output data-testid="object-result">{{ chosen === city }}/{{ selectionEvent === city }}</output>
    <s-combobox :model-value="0" search="Al" aria-label="Fixed collection" search-placeholder="Fixed query"
      :options="[{ value: 0, label: 'Alpha' }, { value: 1, label: 'Alpine' }]" @update:model-value="requested = $event" />
    <output data-testid="requested-choice">{{ requested }}</output>
    <s-select v-model="account" :options="accounts" clearable :clear-value="0" aria-label="Account" clear-label="Reset account" />
    <s-combobox v-model="teams" :options="accounts" multiple :max="1" clearable reset-model-value-on-clear
      :clear-value="() => ['beta']" aria-label="Teams" search-placeholder="Find team" @invalid="invalid = $event" />
    <output data-testid="selection-values">{{ account }}|{{ teams.join() }}|{{ invalid }}</output>
    <s-stepper :model-value="step" :linear="false" aria-label="Fixed steps" @update:model-value="stepRequest = $event">
      <s-stepper-item :step="1" label="First step" />
      <s-stepper-item :step="2" :label="async () => 'Second step'" />
      <s-stepper-item :step="3" disabled label="Disabled step" />
    </s-stepper>
    <button @click="step = 2">Accept step</button>
    <output data-testid="step-request">{{ stepRequest }}</output>
    <s-questionnaire aria-label="Preferences" shortcuts="numbers" @submit.prevent="save">
      <s-questionnaire-item name="news" required error="Pick a channel" title="Channel">
        <s-questionnaire-choice value="mail" label="Email" />
        <s-questionnaire-choice value="web" label="In app" />
      </s-questionnaire-item>
      <s-questionnaire-item name="memo" label="Memo" :input-props="{ 'aria-label': 'Memo input' }" />
      <template #actions="{ first, last, next, previous, submit }">
        <button v-if="!first" type="button" @click="previous">Back question</button>
        <button v-if="!last" type="button" @click="next">Continue question</button>
        <button v-if="last" type="button" @click="submit">Submit questions</button>
      </template>
    </s-questionnaire>
    <output data-testid="answers">{{ answers }}</output>
  </section>
</template>

<script setup lang="ts">
import { ref, shallowRef } from 'vue'

const city = { code: 'SHA' }
const chosen = shallowRef<unknown>()
const selectionEvent = shallowRef<unknown>()
const capture = (event: CustomEvent) => { selectionEvent.value = event.detail.value }
const dynamicLabel = ref('Initial city')
const requested = ref()
const accounts = [{ label: 'Accounts', options: [{ value: 'alpha', label: 'Alpha team' }, { value: 'beta', label: 'Beta team' }] }]
const account = ref<string | 0>('alpha'), teams = ref(['alpha']), invalid = ref('')
const step = ref(1)
const stepRequest = ref<number>()
const answers = ref('')
function save(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  answers.value = [data.get('news'), data.get('memo')].join('/')
}
</script>
