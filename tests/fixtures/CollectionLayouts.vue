<template>
  <section aria-label="Collection layouts">
    <s-tabs v-model="tab" aria-label="Sections">
      <s-tab-pane value="notes" label="Notes">Team notes</s-tab-pane>
      <s-tab-pane value="files"><template #label><b>Files</b></template>Team files</s-tab-pane>
    </s-tabs>
    <s-accordion type="single" collapsible default-value="setup">
      <s-accordion-item value="setup" label="Setup help">Install the package</s-accordion-item>
      <s-accordion-item value="usage" :label="asyncLabel">Use the package</s-accordion-item>
    </s-accordion>
    <s-alert-dialog title="Archive entry" description="Keep the history" confirm-label="Archive" cancel-label="Go back" @confirm="confirm">
      <template #trigger><button>Review archive</button></template>
    </s-alert-dialog>
    <output id="confirm-attempts">{{ attempts }}</output>
    <s-command-dialog v-model:open="open" title="Go to workspace" placeholder="Search workspace">
      <template #trigger><button>Open workspace search</button></template>
      <s-command-group label="Places">
        <s-command-item value="zero" text-value="zero start" :label="asyncLabel" shortcut="Z" @select="open = false" />
        <s-command-item value="other" label="Other place" />
      </s-command-group>
      <template #empty>No matching place</template>
    </s-command-dialog>
    <s-menubar aria-label="Document commands">
      <s-sub-menu value="format" label="Format">
        <s-menu-group value="layout" type="radio-group" default-value="short">
          <s-menu-item value="short" label="Short" /><s-menu-item value="long" label="Long" />
        </s-menu-group>
      </s-sub-menu>
    </s-menubar>
    <s-navigation-menu aria-label="Reference" :viewport="false">
      <s-sub-menu value="help" label="Resources"><template #content><a href="#support">Support page</a></template></s-sub-menu>
    </s-navigation-menu>
    <s-context-menu>
      <template #trigger><button>Context actions</button></template>
      <s-menu-item value="pin" type="checkbox" :checked="false" @update:checked="pinRequests++" label="Pin file" />
    </s-context-menu>
    <output id="pin-requests">{{ pinRequests }}</output>
    <s-pagination v-model:page="page" :total="40" :items-per-page="10">
      <template #first>First result page</template><template #last>Last result page</template>
    </s-pagination>
    <output id="result-page">{{ page }}</output>
  </section>
</template>

<script setup lang="ts">
import { h, ref } from "vue"

const tab = ref("notes")
const page = ref(1)
const open = ref(false)
const attempts = ref(0)
const pinRequests = ref(0)
const asyncLabel = async () => h("em", "Usage")
function confirm(event: MouseEvent) {
  if (++attempts.value === 1) event.preventDefault()
}
</script>
