<template>
  <section aria-label="Slot layouts">
    <s-field label="Project name" description="Public name" :error="name === '' ? 'Required' : undefined">
      <s-input v-model="name"><template #prefix>Project prefix</template></s-input>
    </s-field>
    <s-form>
      <s-form-field name="title" label="Review title" :rules="validateTitle">
        <template #default="{ componentField }"><s-input v-bind="componentField" /></template>
        <template #error="{ message }"><strong>{{ message }}</strong></template>
      </s-form-field>
      <button type="submit">Validate title</button>
    </s-form>
    <s-number-field :default-value="1" :min="0" :max="2" :input-props="{ 'aria-label': 'Quantity' }">
      <template #increment>+</template>
    </s-number-field>
    <s-tags-input data-testid="slot-tags" :default-value="['one']" :input-props="{ 'aria-label': 'Labels' }">
      <template #tag="{ value }"><b>{{ value }}</b></template>
    </s-tags-input>
    <form aria-label="Verification example">
      <s-input-otp v-model="otp" :mask="otpMasked" :groups="[1, 2]" :maxlength="3" type="tel"
        name="code" aria-label="Verification code" @complete="completedOtp = $event">
        <template #cell="{ char }"><i>{{ char }}</i></template>
      </s-input-otp>
      <button type="button" @click="otpMasked = !otpMasked">Toggle verification mask</button>
      <output data-testid="completed-otp">{{ completedOtp }}</output>
    </form>
    <s-pin-input v-model="pin" :length="3" :groups="[1, 2]" mask @complete="completions++">
      <template #cell="{ char }"><i>{{ char }}</i></template>
    </s-pin-input>
    <output id="slot-completions">{{ completions }}/{{ rejectedCompletions }}</output>
    <output id="slot-codes">{{ otp }}/{{ pin.join('') }}</output>
    <s-tags-input data-testid="fixed-tags" :model-value="fixedTags" :input-props="{ 'aria-label': 'Fixed tags' }"
      @update:model-value="tagRequests++" />
    <s-pin-input data-testid="fixed-pin" :model-value="fixedPin" :length="2" @update:model-value="pinRequests++" @complete="rejectedCompletions++" />
    <s-input-otp model-value="42" :maxlength="2" aria-label="Fixed verification" @update:model-value="otpRequests++" />
    <output id="slot-fixed">{{ tagRequests }}/{{ pinRequests }}/{{ otpRequests }}</output>
    <s-sheet title="Preferences" description="Change settings">
      <template #trigger><button>Open preferences</button></template>
      <template #footer="{ close }"><button @click="close()">Save preferences</button></template>
    </s-sheet>
    <s-drawer title="Drawer preferences">
      <template #trigger><button>Open drawer</button></template>
      <template #footer="{ close }"><button @click="close()">Close drawer</button></template>
    </s-drawer>
    <s-popover>
      <template #trigger><button>Open details</button></template>
      <template #content="{ close }"><button @click="close()">Dismiss details</button></template>
    </s-popover>
    <s-hover-card :open-delay="0" :close-delay="0">
      <template #trigger><a href="#member">Member details</a></template>
      <em>Member profile</em>
    </s-hover-card>
    <s-tooltip-provider disabled>
      <s-tooltip content="Disabled hint"><template #trigger><button>Disabled provider</button></template></s-tooltip>
    </s-tooltip-provider>
    <s-popover :open="false" content="Hidden preview" @update:open="openRequests++">
      <template #trigger><button>Controlled preview</button></template>
    </s-popover>
    <output id="slot-requests">{{ openRequests }}</output>
    <s-tooltip content="Shortcut hint"><template #trigger><button>Show hint</button></template></s-tooltip>
    <s-collapsible><template #trigger><button>Expand notes</button></template>Sender notes</s-collapsible>
    <s-pagination v-model:page="page" :total="30" :items-per-page="10">
      <template #page="{ page: value }">Page {{ value }}</template>
      <template #next>Go forward</template>
    </s-pagination>
    <output id="slot-page">{{ page }}</output>
    <button v-if="!showSidebar" @click="showSidebar = true">Test sidebar layout</button>
    <s-sidebar-provider v-else>
      <s-sidebar>
        <template #header>Space header</template>
        <s-sidebar-group label="Projects"><template #content>Project list</template></s-sidebar-group>
        <template #footer>Space footer</template>
      </s-sidebar>
      <s-sidebar-trigger aria-label="Toggle project sidebar" />
    </s-sidebar-provider>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const showSidebar = ref(false)
const name = ref('')
const otp = ref('')
const otpMasked = ref(false)
const completedOtp = ref('')
const pin = ref<string[]>([])
const completions = ref(0)
const rejectedCompletions = ref(0)
const page = ref(1)
const openRequests = ref(0)
const tagRequests = ref(0)
const pinRequests = ref(0)
const otpRequests = ref(0)
const fixedTags = ['initial']
const fixedPin = ['1', '2']
const validateTitle = (value: unknown) => Boolean(value) || 'Enter a title'
</script>
