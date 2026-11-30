<template>
  <section aria-label="Presentation controls">
    <s-input-group :multiline="multiline" default-value="Draft" aria-label="Revision text">
      <template #prefix>Revision prefix</template>
    </s-input-group>
    <button @click="multiline = !multiline">Switch editor</button>
    <s-input-group model-value="Locked" aria-label="Custom locked editor" @update:model-value="editRequests++">
      <template #control="{ controlProps }"><s-input v-bind="controlProps" /></template>
    </s-input-group>
    <output data-testid="edit-requests">{{ editRequests }}</output>

    <s-form @submit="values => submitted = String(values.owner)">
      <s-form-field name="owner" control-id="nested-owner" label="Nested owner" description="Account login" :rules="validateOwner">
        <template #control="{ field }"><div><input v-bind="field"></div></template>
      </s-form-field>
      <button type="submit">Check owner</button>
    </s-form>
    <output data-testid="saved-owner">{{ submitted }}</output>

    <s-avatar :src="avatarSource" alt="Team avatar" fallback="JD" :delay-ms="0" @loading-status-change="avatarStatus = $event" />
    <button @click="avatarSource = validAvatar">Load team avatar</button>
    <button @click="avatarSource = 'data:image/png;base64,YmFk'">Break team avatar</button>
    <output data-testid="avatar-status">{{ avatarStatus }}</output>
    <s-scroll-area type="always" scrollbars="both" data-testid="two-axis" style="width: 120px; height: 90px">
      <div style="width: 320px; height: 300px">Large canvas</div>
    </s-scroll-area>

    <s-questionnaire aria-label="Mixed answer" :items="mixedQuestions" />
    <s-trace>
      <s-trace-line title="Build details" default-open><template #details>Build log entries</template></s-trace-line>
      <s-trace-line title="Locked details" :open="false" details="Locked log" @update:open="traceRequests++" />
    </s-trace>
    <output data-testid="trace-requests">{{ traceRequests }}</output>

    <s-radio-group v-model="choice" aria-label="Review priority">
      <s-radio-group-item value="high" :label="richLabel" />
      <s-radio-group-item value="low"><template #label>Lower priority</template></s-radio-group-item>
    </s-radio-group>
    <output data-testid="priority">{{ choice }}</output>
    <s-tags-input v-model="tags" :input-props="{ 'aria-label': 'Release labels' }">
      <template #remove="{ value }"><b>{{ value }}</b></template>
    </s-tags-input>
    <output data-testid="remaining-tags">{{ tags.join(',') }}</output>

    <s-message-scroller default-scroll-position="start" style="height: 132px; width: 320px"
      :viewport-props="{ 'aria-label': 'Audit history' }">
      <s-message-scroller-item v-for="id in messages" :message-id="String(id)" :key="id"
        style="height: 36px; flex: 0 0 36px">Event {{ id }}</s-message-scroller-item>
      <template #controls="{ scrollToMessage }">
        <button @click="scrollToMessage('12', { align: 'center', behavior: 'instant' })">Find event twelve</button>
      </template>
    </s-message-scroller>
    <button @click="messages.unshift(messages[0] - 1)">Prepend earlier event</button>
  </section>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'

const multiline = ref(true)
const editRequests = ref(0)
const traceRequests = ref(0)
const submitted = ref('')
const avatarStatus = ref('')
const avatarSource = ref<string>()
const validAvatar = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2"/></svg>')
const choice = ref('low')
const richLabel = async () => h('strong', 'Higher priority')
const tags = ref(['review', 'ready'])
const messages = ref(Array.from({ length: 24 }, (_, index) => index + 1))
const mixedQuestions = [{ name: 'channel', title: 'Channel', required: true,
  choices: [{ value: 'mail', label: 'By mail' }], inputProps: { 'aria-label': 'Other channel' } }]
const validateOwner = (value: unknown) => Boolean(value) || 'An owner is required'
</script>
