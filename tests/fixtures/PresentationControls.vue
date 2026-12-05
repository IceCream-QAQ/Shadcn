<template>
  <section aria-label="Presentation controls">
    <div role="group" aria-label="Formatting tools" style="--sv-primary: #214f73; --sv-primary-foreground: #fff">
      <s-button class="sv:w-full">Layout class</s-button>
      <s-button class="sv:bg-secondary">Custom background</s-button>
      <s-button class="sv:hover:bg-accent sv:py-4">Custom appearance</s-button>
      <s-toggle :default-value="false">Bold text</s-toggle>
      <s-toggle v-model="italic" variant="outline">Italic text</s-toggle>
      <form aria-label="Decoration settings">
        <s-toggle-group type="multiple" variant="outline" name="decoration" aria-label="Decorations" :default-value="['strike']"
          :orientation="toolOrientation" :spacing="toolSpacing" :options="decorations" />
        <button type="button" @click="toolOrientation = 'vertical'">Stack decorations</button>
        <button type="button" @click="toolSpacing = 2">Space decorations</button>
      </form>
    </div>
    <form aria-label="Switch settings">
      <s-switch size="sm" name="digest" value="enabled" default-value :left-label="showChannel ? 'Email' : null" :label="digestLabel" @update:model-value="switchUpdates++" />
      <button type="button" @click="digestName = 'Weekly digest'">Rename digest</button>
      <button type="button" @click="showChannel = !showChannel">Toggle channel label</button>
      <s-switch :model-value="false" @update:model-value="lockedRequests++">Locked preference</s-switch>
      <s-switch disabled left-label="Unavailable" label="Disabled preference" @update:model-value="lockedRequests++" />
      <s-switch as="span" :tabindex="0"><template #left-label>Custom switch</template></s-switch>
      <output data-testid="switch-updates">{{ switchUpdates }}/{{ lockedRequests }}</output>
    </form>
    <form aria-label="Checkbox labels">
      <s-checkbox default-value="indeterminate" name="report" value="weekly" :label="reportLabel" @update:model-value="reportUpdates++">
        <template #indicator="{ state }"><i aria-hidden="true">{{ state === 'indeterminate' ? '−' : '✓' }}</i></template>
      </s-checkbox>
      <button type="button" @click="reportName = 'Monthly report'">Rename report</button>
      <s-checkbox as="span" :tabindex="0" :model-value="false" @update:model-value="reportRequests++">Locked reports</s-checkbox>
      <s-checkbox disabled @update:model-value="reportRequests++"><template #label>Restricted reports</template></s-checkbox>
      <output data-testid="report-updates">{{ reportUpdates }}/{{ reportRequests }}</output>
    </form>
    <component :is="multiline ? STextarea : SInput" v-model="draft" prefix="Revision prefix" aria-label="Revision text" />
    <button @click="multiline = !multiline">Switch editor</button>
    <s-input model-value="Locked" suffix="Status" aria-label="Custom locked editor" @update:model-value="editRequests++">
      <template #control="{ controlProps }"><s-input v-bind="controlProps" /></template>
    </s-input>
    <output data-testid="edit-requests">{{ editRequests }}</output>
    <s-input v-model="conditionalText" :suffix="conditionalText ? 'characters' : undefined" aria-label="Conditional suffix" />
    <form aria-label="Editor form">
      <label for="memo-field">Memo</label>
      <s-textarea id="memo-field" name="memo" default-value="draft" :rows="4" :maxlength="24" required
        top="Heading" prefix="Before" bottom="Hint" @keydown="editorKeydowns++">
        <template #suffix><button type="button" @click="addonClicks++">Memo action</button></template>
      </s-textarea>
      <output data-testid="editor-events">{{ editorKeydowns }}/{{ addonClicks }}</output>
    </form>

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
    <form aria-label="Report fields">
      <s-radio-group v-model="reportPeriod" :type="plainPeriod ? 'radio' : 'button'" name="period" aria-label="Report period"
        required :options="periodOptions" @update:model-value="periodChanges++" />
      <s-checkbox-group v-model="reportFields" name="fields" aria-label="Report columns" orientation="vertical" :disabled="disableFields" required>
        <s-checkbox-button :value="0" label="Code" />
        <s-checkbox-button :value="1">Owner</s-checkbox-button>
        <s-checkbox-button :value="2" label="Salary" disabled />
      </s-checkbox-group>
      <button type="button" @click="plainPeriod = !plainPeriod">Change period appearance</button>
      <button type="button" @click="disableFields = !disableFields">Disable report columns</button>
      <output data-testid="period-changes">{{ periodChanges }}</output>
      <output data-testid="report-fields">{{ JSON.stringify([reportPeriod, reportFields]) }}</output>
    </form>
    <s-radio-group :model-value="1" aria-label="Locked period" @update:model-value="periodRequests++">
      <s-radio-button :value="0">Daily</s-radio-button><s-radio-button :value="1">Weekly</s-radio-button>
    </s-radio-group>
    <s-checkbox-group type="button" :model-value="[1]" aria-label="Locked fields" :options="periodOptions" @update:model-value="fieldRequests++" />
    <output data-testid="choice-requests">{{ periodRequests }}/{{ fieldRequests }}</output>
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
import { SInput, STextarea } from '@icecreamqaq/shadcn'

const italic = ref(false)
const decorations = [{ value: 'underline', label: 'Underline text' }, { value: 'strike', label: 'Strike text' }, { value: 'highlight', label: 'Highlight text' }]
const toolOrientation = ref<'horizontal' | 'vertical'>()
const toolSpacing = ref(0)
const digestName = ref('Daily digest')
const showChannel = ref(false)
const digestLabel = async () => [h('strong', digestName.value)]
const switchUpdates = ref(0)
const lockedRequests = ref(0)
const reportName = ref('Weekly report')
const reportLabel = async () => [h('strong', reportName.value)]
const reportUpdates = ref(0)
const reportRequests = ref(0)
const multiline = ref(true)
const draft = ref('Draft')
const editRequests = ref(0)
const conditionalText = ref('')
const editorKeydowns = ref(0)
const addonClicks = ref(0)
const traceRequests = ref(0)
const submitted = ref('')
const avatarStatus = ref('')
const avatarSource = ref<string>()
const validAvatar = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2"/></svg>')
const choice = ref('low')
const reportPeriod = ref(0)
const periodChanges = ref(0)
const plainPeriod = ref(false)
const reportFields = ref([0])
const disableFields = ref(false)
const periodOptions = [{ value: 0, label: 'Daily' }, { value: 2, label: 'Disabled', disabled: true }, { value: 1, label: 'Weekly' }]
const periodRequests = ref(0)
const fieldRequests = ref(0)
const richLabel = async () => h('strong', 'Higher priority')
const tags = ref(['review', 'ready'])
const messages = ref(Array.from({ length: 24 }, (_, index) => index + 1))
const mixedQuestions = [{ name: 'channel', title: 'Channel', required: true,
  choices: [{ value: 'mail', label: 'By mail' }], inputProps: { 'aria-label': 'Other channel' } }]
const validateOwner = (value: unknown) => Boolean(value) || 'An owner is required'
</script>
