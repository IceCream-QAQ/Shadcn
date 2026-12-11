<template>
  <section aria-label="Remaining API fixture">
    <form aria-label="Field validation" @submit.prevent>
      <s-input id="edit-text" aria-label="Text filter" name="text" clearable show-count maxlength="10" :model-value="text"
        @before-clear="onClearText" @clear="lastClearedText = text" @update:model-value="v => { textChanges++; if (accept) text = String(v) }">
        <template #suffix><button type="button" @click="suffixClicks++">Suffix action</button></template>
      </s-input>
      <s-input default-value="locked" readonly clearable aria-label="Readonly text" clear-label="Clear readonly" />
      <s-textarea v-model="notes" aria-label="Notes" :autosize="{ minRows: 6, maxRows: 14 }" show-count :maxlength="800" />
      <s-select :model-value="choice" :options="options" name="choice" required aria-label="Choose a number" placeholder="All" clearable @clear="clears++"
        @update:model-value="v => { choiceChanges++; if (accept) choice = v }" />
      <s-select multiple :default-value="[0, 2]" :options="options" name="multi" aria-label="Multi" clearable clear-label="Clear many" />
      <s-field label="Timeout" control-id="timeout">
        <s-number-field :default-value="30" name="duration" unit="Fallback unit">
          <template #unit><b>seconds</b></template>
        </s-number-field>
      </s-field>
    </form>
    <form aria-label="Unnamed required">
      <s-select :default-value="0" :options="options" clearable required aria-label="Unnamed number" clear-label="Clear unnamed" />
    </form>
    <button @click="accept = !accept">Accept changes</button>
    <output id="field-events">{{ textChanges }}|{{ choiceChanges }}|{{ clears }}|{{ suffixClicks }}</output>
    <output id="clear-notification">{{ lastClearedText }}</output>
    <div id="tones">
      <s-badge v-for="tone in tones" :key="tone" :variant="tone">{{ tone }}</s-badge>
      <s-progress :model-value="progress" :max="4" show-text status="warning" aria-label="Progress" />
      <s-progress :model-value="2" :max="4" show-text status="success" as-child>
        <template #default><section id="custom-fill" /></template>
        <template #text="{ percentage }">{{ percentage }} percent</template>
      </s-progress>
    </div>
    <button @click="progress = null">Indeterminate</button>
    <s-pagination :page="page" :items-per-page="size" :total="total" :page-sizes="[10, 20, 30]" clamp-page
      @update:page="value => { pageEvents.push(value); page = value }"
      @update:items-per-page="value => { sizeEvents.push(value); if (acceptSize) size = value }">
      <template #total="{ total }">{{ total }} records</template>
    </s-pagination>
    <button @click="acceptSize = true">Accept page size</button>
    <button @click="total = 35; page = 4">Shrink result set</button>
    <output id="paging">{{ page }}|{{ size }}|{{ pageEvents.join(',') }}|{{ sizeEvents.join(',') }}</output>
    <s-loading-mask :loading="busy" text="Fetching records"><s-button @click="runs++">Run report</s-button></s-loading-mask>
    <button @click="busy = !busy">Toggle mask</button><output id="runs">{{ runs }}</output>
    <s-alert title="Retained notice" closable :visible="notice" @close="noticeClose" @update:visible="v => { noticeRequests++; if (accept) notice = v }" />
    <output id="notice-requests">{{ noticeRequests }}</output>
    <s-popconfirm v-model:open="confirmOpen" title="Remove row?" @confirm="confirmRow" @cancel="cancels++">
      <template #trigger><s-button type="button">Remove row</s-button></template>
    </s-popconfirm>
    <output id="row-actions">{{ confirms }}|{{ cancels }}</output>
    <button id="open-dialog" @click="open = true">Show guarded dialog</button>
    <button id="close-dialog" @click="open = false">Programmatic close</button>
    <button id="scroll-dialog" @click="scrollable = !scrollable">Scrollable dialog</button>
    <button id="keep-dialog" @click="keepDialog = !keepDialog">Keep dialog mounted</button>
    <s-dialog :open="open" title="Guarded dialog" :width="376" centered :show-close-button="false" :scrollable="scrollable"
      :modal="!keepDialog" :unmount-on-hide="!keepDialog"
      :dismiss-on-escape="false" :dismiss-on-outside="false" :content-props="{ class: 'exit-fixture', onEscapeKeyDown: () => escapes++ }"
      @update:open="closeRequests++" @closed="closed++">
      <template #footer="{ close }"><s-button type="button" @click="close">Request close</s-button></template>
    </s-dialog>
    <output id="cycles">{{ closed }}|{{ escapes }}|{{ closeRequests }}</output>
    <s-field-set id="column-group" :label-width="80" :style="{ width: narrow ? '290px' : '510px' }">
      <s-field label="访问方式" required><s-input id="field-method" /></s-field>
      <s-field label="账户服务联系地址"><s-input id="field-address" /></s-field>
      <template #actions><s-button type="button">Save fields</s-button></template>
    </s-field-set>
    <button @click="narrow = !narrow">Resize form</button>
    <s-tabs id="narrow-tabs" v-model="tab" :dir="rtl ? 'rtl' : 'ltr'" :items="tabs" :style="{ width: tabWidth + 'px' }" />
    <button id="jump-tab" @click="tab = tab === 't8' ? 't1' : 't8'">Deep link</button>
    <button id="resize-tabs" @click="tabWidth = 150">Narrow tabs</button>
    <button id="rtl-tabs" @click="rtl = !rtl">Reverse tabs</button>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SAlert, SBadge, SButton, SDialog, SField, SFieldSet, SInput, SLoadingMask, SNumberField, SPagination, SPopconfirm, SProgress, SSelect, STabs, STextarea } from "@icecreamqaq/shadcn"

const text = ref("🎈"), notes = ref(""), choice = ref<number | null>(0)
const options = [{ label: "Zero", value: 0 }, { label: "Two", value: 2 }]
const accept = ref(false), textChanges = ref(0), choiceChanges = ref(0), clears = ref(0), suffixClicks = ref(0)
const lastClearedText = ref("pending")
let vetoClear = true
function onClearText(event: MouseEvent) { if (vetoClear) { event.preventDefault(); vetoClear = false } }
const tones = ["success", "warning", "info"] as const, progress = ref<number | null>(3)
const page = ref(5), size = ref(10), total = ref(60), sizeEvents = ref<number[]>([]), pageEvents = ref<number[]>([]), acceptSize = ref(false)
const runs = ref(0), busy = ref(false), notice = ref(true), noticeRequests = ref(0)
let vetoNotice = true
function noticeClose(event: MouseEvent) { if (vetoNotice) { event.preventDefault(); vetoNotice = false } }
const confirms = ref(0), cancels = ref(0), confirmOpen = ref(false)
function confirmRow(event: MouseEvent) { if (++confirms.value === 1) event.preventDefault() }
const open = ref(false), scrollable = ref(false), keepDialog = ref(false), closed = ref(0), closeRequests = ref(0), escapes = ref(0)
const narrow = ref(false), rtl = ref(false), tabWidth = ref(260), tab = ref("t8")
const tabs = Array.from({ length: 8 }, (_, i) => ({ value: "t" + (i + 1), label: "Settings section " + (i + 1), content: "Panel " + (i + 1) }))
</script>

<style>
.exit-fixture[data-state="closed"] { animation: fixture-dialog-leave 180ms linear both; }
@keyframes fixture-dialog-leave { from { opacity: 1; } to { opacity: 0; } }
</style>
