<template>
  <section aria-label="Media fixture">
    <s-watermark text="Review copy" :visible="marked" :fullscreen="full" class="watermark-box">
      <button type="button" @click="marked = !marked">Toggle mark</button>
      <button type="button" @click="full = !full">Fullscreen mark</button>
    </s-watermark>
    <div class="tour-targets"><span ref="first">Product</span><span ref="second">Account</span></div>
    <s-tour v-model:step="step" @finish="finish">
      <template #trigger><button type="button" @click="step = 0">Start tour</button></template>
      <s-tour-step :target="first" title="Choose a product" />
      <s-tour-step :target="second"><template #title>Manage account</template></s-tour-step>
    </s-tour>
    <output id="tour-finishes">{{ finishes }}</output>
    <s-tour :steps="[{ target: first, title: 'Step one' }, { target: second, title: 'Step two' }]" :step="0" @update:step="requestedStep = $event">
      <template #trigger><button type="button">Controlled step</button></template>
    </s-tour>
    <output id="requested-step">{{ requestedStep }}</output>
    <s-image-viewer :default-images="images" editable />
    <s-image-viewer :images="images" :index="0" :open="false" @update:open="viewerRequests++" />
    <s-image-viewer :images="images" />
    <output id="viewer-requests">{{ viewerRequests }}</output>
    <form aria-label="Upload test">
      <s-upload v-if="showUpload" :model-value="files" :request="upload" name="files" aria-label="Screenshots" required
        multiple accept="image/png,.webp" :limit="2" :readonly="readOnly" :disabled="disabled"
        @update:model-value="acceptFiles && (files = $event)" @pending-change="pending = $event"
        @reject="(_, reason) => rejections.push(reason)" />
    </form>
    <output id="upload-state">{{ pending }}|{{ starts }}|{{ aborted }}|{{ rejections.join(',') }}</output>
    <button type="button" @click="settle?.(true)">Succeed</button>
    <button type="button" @click="settle?.(false)">Fail</button>
    <button type="button" @click="stale?.()">Resolve cancelled request</button>
    <button type="button" @click="readOnly = !readOnly">Readonly upload</button>
    <button type="button" @click="disabled = !disabled">Disable upload</button>
    <button type="button" @click="acceptFiles = !acceptFiles">Reject model updates</button>
    <button type="button" @click="showUpload = !showUpload">Unmount upload</button>
  </section>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from "vue"
import { SWatermark, STour, STourStep, SImageViewer, SUpload, type UploadFile } from "@icecreamqaq/shadcn"

const marked = ref(true), full = ref(false)
const first = useTemplateRef<HTMLElement>("first"), second = useTemplateRef<HTMLElement>("second")
const step = ref(0), finishes = ref(0), requestedStep = ref(0)
function finish(event: MouseEvent) { if (++finishes.value === 1) event.preventDefault() }
const pixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
const images = [{ src: pixel, alt: "First picture" }, { src: pixel, alt: "Second picture" }]
const viewerRequests = ref(0)
const files = ref<UploadFile[]>([])
const pending = ref(false), readOnly = ref(false), disabled = ref(false), showUpload = ref(true), acceptFiles = ref(true)
const starts = ref(0), aborted = ref(0), rejections = ref<string[]>([])
let settle: ((success: boolean) => void) | undefined
let stale: (() => void) | undefined
function upload(file: File, { signal }: { signal: AbortSignal }) {
  starts.value++
  return new Promise<UploadFile>((resolve, reject) => {
    const succeed = () => resolve({ id: file.name, name: file.name })
    settle = success => success ? succeed() : reject(new Error("Upload failed"))
    signal.addEventListener("abort", () => { aborted.value++; stale = succeed }, { once: true })
  })
}
</script>

<style scoped>
.watermark-box { width: 320px; height: 180px; }
.tour-targets { display: flex; justify-content: space-between; max-width: 40rem; margin-block: 3rem; }
</style>
