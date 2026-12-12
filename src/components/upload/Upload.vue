<script setup lang="ts" generic="T extends UploadFile = UploadFile">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { FileIcon, Upload as UploadIcon } from "@lucide/vue"
import { computed, nextTick, onBeforeUnmount, ref, watch, watchPostEffect, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import Attachment from "../attachment/Attachment.vue"
import Button from "../button/Button.vue"
import { buttonVariants } from "../button/index.js"
import Spinner from "../spinner/Spinner.vue"
import type { UploadFile, UploadRejectReason, UploadRequest } from "./types.js"

defineOptions({ name: "SUpload", inheritAttrs: false })
const props = defineProps<{
  locale?: LocaleValue
  request: UploadRequest<T>
  modelValue?: readonly T[]
  defaultValue?: readonly T[]
  accept?: string
  multiple?: boolean
  limit?: number
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  name?: string
  form?: string
  class?: HTMLAttributes["class"]
  style?: HTMLAttributes["style"]
}>()
const { locale: currentLocale, messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{
  "update:modelValue": [files: T[]]
  "pending-change": [pending: boolean]
  success: [result: T, file: File]
  error: [error: unknown, file: File]
  reject: [file: File, reason: UploadRejectReason]
  remove: [event: MouseEvent, file: T]
}>()
defineSlots<{
  trigger?(scope: { pending: boolean }): any
  file?(scope: { file: T; index: number }): any
}>()
interface Task { key: number; file: File; state: "queued" | "uploading" | "error" }
const files = useControllableState(() => props.modelValue, () => [...props.defaultValue ?? []], list => emit("update:modelValue", [...list]))
const picker = ref<HTMLInputElement>()
const tasks = ref<Task[]>([])
const pendingCount = computed(() => tasks.value.filter(task => task.state !== "error").length)
const pending = computed(() => pendingCount.value > 0)
const limit = computed(() => Math.max(0, Math.floor(props.limit ?? Infinity)))
const locked = computed(() => props.disabled || props.readonly)
let sequence = 0
let disposed = false
let active: { key: number; controller: AbortController } | undefined

watch(pending, value => emit("pending-change", value), { flush: "sync" })
watchPostEffect(() => picker.value?.setCustomValidity(pending.value ? messages.value.waitForUploads : ""))

function discard(key: number) { tasks.value = tasks.value.filter(task => task.key !== key) }
async function pump() {
  if (disposed || active) return
  const task = tasks.value.find(task => task.state === "queued")
  if (!task) return
  const controller = new AbortController()
  active = { key: task.key, controller }
  task.state = "uploading"
  try {
    const result = await props.request(task.file, { signal: controller.signal })
    if (controller.signal.aborted) return
    const list = files.value
    if (list.some(file => file.id === result.id)) {
      files.value = list.map(file => file.id === result.id ? result : file)
    } else if (list.length < limit.value) {
      files.value = [...list, result]
    } else {
      emit("reject", task.file, "limit")
      discard(task.key)
      return
    }
    emit("success", result, task.file)
    discard(task.key)
    // The next result must see the parent's accepted (or rejected) model update.
    await nextTick()
  } catch (error) {
    if (!controller.signal.aborted) {
      task.state = "error"
      emit("error", error, task.file)
    }
  } finally {
    if (active?.controller === controller) { active = undefined; void pump() }
  }
}
function accepts(file: File) {
  const rules = (props.accept ?? "").toLowerCase().split(",").map(rule => rule.trim()).filter(Boolean)
  const mime = file.type.toLowerCase()
  return !rules.length || rules.some(rule => rule.startsWith(".") ? file.name.toLowerCase().endsWith(rule)
    : rule.endsWith("/*") ? mime.startsWith(rule.slice(0, -1)) : mime === rule)
}
function enqueue(file: File, failed?: Task) {
  if (locked.value) return
  if (!accepts(file)) { emit("reject", file, "accept"); return }
  if (files.value.length + pendingCount.value >= limit.value) { emit("reject", file, "limit"); return }
  if (failed) { failed.file = file; failed.state = "queued" }
  else tasks.value.push({ key: ++sequence, file, state: "queued" })
}
function choose(event: Event) {
  const input = event.target as HTMLInputElement
  const selection = Array.from(input.files ?? [])
  input.value = ""
  if (event.defaultPrevented || locked.value) return
  for (const file of selection) {
    const failed = tasks.value.find(task => task.state === "error" && task.file.name === file.name
      && task.file.size === file.size && task.file.lastModified === file.lastModified)
    enqueue(file, failed)
  }
  void pump()
}
function retry(task: Task) {
  if (task.state === "error") { enqueue(task.file, task); void pump() }
}
function cancel(task: Task) {
  if (locked.value) return
  if (active?.key === task.key) { active.controller.abort(); active = undefined }
  discard(task.key)
  void pump()
}
function remove(file: T, event: MouseEvent) {
  if (locked.value) return
  emit("remove", event, file)
  if (!event.defaultPrevented) files.value = files.value.filter(item => item.id !== file.id)
}
onBeforeUnmount(() => {
  disposed = true
  active?.controller.abort()
  tasks.value = []
})
</script>

<template>
  <div data-sv-ui data-slot="upload" :lang="currentLocale" :aria-busy="pending" :class="cn('sv:grid sv:gap-2', props.class)" :style="style">
    <label data-sv-ui data-slot="upload-trigger"
      :class="cn(buttonVariants({ variant: 'outline' }), 'sv:relative sv:w-fit sv:cursor-pointer sv:focus-within:ring-2 sv:focus-within:ring-ring', locked && 'sv:cursor-not-allowed sv:opacity-50')">
      <input ref="picker" v-bind="$attrs" data-sv-ui data-slot="upload-input" type="file" :accept="accept" :multiple="multiple"
        :required="required && !files.length" :disabled="locked" :form="form" @change="choose"
        class="sv:absolute sv:inset-0 sv:size-full sv:cursor-[inherit] sv:opacity-0" />
      <slot name="trigger" :pending="pending"><UploadIcon aria-hidden="true" />{{ messages.chooseFiles }}</slot>
    </label>
    <template v-for="(file, i) in files" :key="file.id">
      <input v-if="name" type="hidden" :name="name" :value="file.id" :form="form" :disabled="disabled" />
      <Attachment :title="file.name">
        <template #media><FileIcon aria-hidden="true" /></template>
        <template v-if="$slots.file" #title><slot name="file" :file="file" :index="i" /></template>
        <template v-if="!readonly" #actions>
          <Button type="button" variant="ghost" size="sm" :disabled="disabled" :aria-label="messages.removeNamed(file.name)" @click="remove(file, $event)">{{ messages.remove }}</Button>
        </template>
      </Attachment>
    </template>
    <Attachment v-for="task in tasks" :key="task.key" :title="task.file.name" :state="task.state === 'error' ? 'error' : 'uploading'"
      :description="task.state === 'error' ? messages.uploadFailed : task.state === 'queued' ? messages.queued : messages.uploading">
      <template #media><FileIcon v-if="task.state === 'error'" aria-hidden="true" /><Spinner v-else /></template>
      <template #actions>
        <Button v-if="task.state === 'error'" type="button" variant="outline" size="sm" :disabled="locked" @click="retry(task)">{{ messages.retry }}</Button>
        <Button type="button" variant="ghost" size="sm" :disabled="locked" @click="cancel(task)">{{ task.state === 'error' ? messages.dismiss : messages.cancel }}</Button>
      </template>
    </Attachment>
  </div>
</template>
