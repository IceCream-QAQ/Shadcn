<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { CheckIcon } from "@lucide/vue"
import type { QuestionnaireChoiceScope } from "./useQuestionnaire.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import QuestionnaireChoiceDescription from "./QuestionnaireChoiceDescription.vue"
import { cn } from "../../lib/cn.js"
import { computed, onBeforeUnmount, ref, useId, watch } from "vue"
import { getAnswerKeyShortcuts, injectQuestionnaireItemContext } from "./useQuestionnaire.js"

defineOptions({ name: "SQuestionnaireChoice" })

const props = withDefaults(defineProps<{
  /** Controlled checked state. Use with `v-model:checked`. */
  checked?: boolean
  label?: DisplayAble
  description?: DisplayAble
  class?: HTMLAttributes["class"]
  /** Checks the choice on mount and after a native form reset. */
  defaultChecked?: boolean
  disabled?: boolean
  /** Submitted as the answer of the parent item. */
  value: string
}>(), {
  // `undefined` keeps the choice uncontrolled. Without this default, Vue casts
  // the absent boolean prop to `false` and every choice looks controlled.
  checked: undefined,
  defaultChecked: false,
  disabled: false,
})

defineSlots<{
  default?(scope: QuestionnaireChoiceScope): any
  label?(scope: QuestionnaireChoiceScope): any
  description?(scope: Pick<QuestionnaireChoiceScope, "value" | "checked">): any
}>()
const emits = defineEmits<{
  "change": [event: Event]
  "update:checked": [checked: boolean]
}>()

const item = injectQuestionnaireItemContext()

const answerId = useId()
const inputElement = ref<HTMLInputElement | null>(null)
const initialDefaultChecked = props.defaultChecked

const controlled = computed(() => props.checked !== undefined)
const disabled = computed(() => item.disabled.value || props.disabled)
const selected = computed(() => item.selectedAnswerIds.value.includes(answerId))
const checked = computed(() => {
  if (!controlled.value) {
    return selected.value
  }

  // A skipped item clears every answer, including controlled ones.
  return item.status.value === "skipped" ? false : props.checked!
})
const type = computed<QuestionnaireChoiceScope["type"]>(() => (item.multiple.value ? "checkbox" : "radio"))
const shortcut = computed(() =>
  item.shortcutByChoiceValue.value?.get(props.value)
  ?? item.shortcutByAnswerId.value.get(answerId)
  ?? null)

function syncCheckedElement() {
  if (inputElement.value && inputElement.value.checked !== checked.value) {
    inputElement.value.checked = checked.value
  }
}

function handleChange(event: Event) {
  emits("change", event)

  if (event.defaultPrevented) {
    syncCheckedElement()
    return
  }

  const nextChecked = (event.target as HTMLInputElement).checked

  emits("update:checked", nextChecked)

  if (!controlled.value) {
    item.setAnswerSelectionFromInteraction(answerId, nextChecked)
    return
  }

  // Re-selecting the same controlled choice has to clear the skipped state.
  if (item.status.value === "skipped" && props.checked === nextChecked) {
    item.setAnswerSelectionFromInteraction(answerId, props.checked)
  }

  // Checking a radio clears its siblings, so the whole group has to re-sync in
  // case the host keeps the previous answer.
  item.requestControlSync()
}

const unregisterSelection = item.registerAnswerSelection(answerId, initialDefaultChecked)

let unregisterControl: (() => void) | null = null

watch([inputElement, disabled, () => props.disabled, () => props.value], ([element]) => {
  unregisterControl?.()
  unregisterControl = null

  if (!element) {
    return
  }

  unregisterControl = item.registerAnswerControl({
    disabled: disabled.value,
    element,
    id: answerId,
    ownDisabled: props.disabled,
    type: "choice",
    value: props.value,
  })
}, { flush: "post" })

watch(() => props.defaultChecked, (defaultChecked) => {
  item.setAnswerDefault(answerId, defaultChecked)
})

watch([() => props.checked, item.resetVersion], () => {
  if (controlled.value) {
    item.syncControlledAnswerSelection(answerId, props.checked!)
  }
}, { immediate: true })

watch(item.controlSyncVersion, syncCheckedElement, { flush: "post" })

watch([checked, inputElement, () => props.defaultChecked, item.resetVersion], () => {
  if (!inputElement.value) {
    return
  }

  // Keep the native reset target aligned with the questionnaire owned default,
  // including controlled choices whose `checked` prop stays authoritative.
  inputElement.value.defaultChecked = controlled.value ? props.checked! : props.defaultChecked

  syncCheckedElement()
}, { flush: "post" })

onBeforeUnmount(() => {
  unregisterControl?.()
  unregisterControl = null
  unregisterSelection()
})
</script>

<template>
  <label
    data-sv-ui
    data-slot="questionnaire-choice"
    :data-checked="checked ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :data-invalid="item.invalid.value ? '' : undefined"
    :data-shortcut="shortcut ?? undefined"
    :data-type="type"
    :data-unchecked="checked ? undefined : ''"
    :class="cn(
      'sv:border-input sv:dark:bg-input/20 sv:hover:bg-muted/50 sv:data-checked:border-primary/40 sv:data-checked:bg-muted sv:dark:data-checked:bg-muted sv:data-invalid:border-destructive sv:has-[>input:focus-visible]:border-ring sv:has-[>input:focus-visible]:ring-ring/50 sv:gap-3 sv:rounded-md sv:border sv:bg-transparent sv:px-4 sv:py-3.5 sv:text-sm sv:shadow-xs sv:has-[>input:focus-visible]:ring-3 sv:group/questionnaire-choice sv:relative sv:flex sv:min-h-11 sv:cursor-pointer sv:items-start sv:text-start sv:transition-colors sv:outline-none sv:select-none',
      'sv:data-disabled:pointer-events-none sv:data-disabled:cursor-not-allowed sv:data-disabled:opacity-50',
      props.class,
    )"
  >
    <input
      data-sv-ui
      :id="answerId"
      ref="inputElement"
      data-slot="questionnaire-choice-input"
      class="sv:absolute sv:inset-0 sv:z-10 sv:size-full sv:cursor-pointer sv:opacity-0"
      :aria-invalid="item.invalid.value || undefined"
      :aria-keyshortcuts="getAnswerKeyShortcuts(shortcut, !disabled && checked)"
      :checked="checked"
      :data-checked="checked ? '' : undefined"
      :data-unchecked="checked ? undefined : ''"
      :disabled="disabled"
      :name="item.status.value === 'skipped' ? undefined : item.name.value"
      :required="item.required.value && !item.multiple.value && !item.hasInputAnswer.value"
      :type="type"
      :value="props.value"
      @change="handleChange"
    >
    <span
      data-sv-ui
      aria-hidden="true"
      data-slot="questionnaire-choice-indicator"
      class="sv:border-input sv:dark:bg-input/30 sv:group-data-checked/questionnaire-choice:bg-primary sv:dark:group-data-checked/questionnaire-choice:bg-primary sv:group-data-checked/questionnaire-choice:text-primary-foreground sv:group-data-checked/questionnaire-choice:border-primary sv:size-4 sv:translate-y-[--spacing(0.45)] sv:group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 sv:rounded-[4px] sv:pointer-events-none sv:relative sv:flex sv:shrink-0 sv:items-center sv:justify-center sv:border sv:group-data-[type=radio]/questionnaire-choice:rounded-full"
    >
      <span
        data-sv-ui
        data-slot="questionnaire-choice-indicator-dot"
        class="sv:bg-primary-foreground sv:size-2 sv:hidden sv:rounded-full sv:group-data-[type=checkbox]/questionnaire-choice:hidden sv:group-data-checked/questionnaire-choice:block"
      />
      <CheckIcon
        data-sv-ui
        data-slot="questionnaire-choice-indicator-check"
        class="sv:size-3.5 sv:hidden sv:group-data-[type=radio]/questionnaire-choice:hidden sv:group-data-checked/questionnaire-choice:block"
      />
    </span>
    <span
      data-sv-ui
      data-slot="questionnaire-choice-label"
      class="sv:gap-1 sv:flex sv:min-w-0 sv:flex-1 sv:flex-col sv:leading-snug"
    >
      <slot name="label" :value="value" :checked="checked" :disabled="disabled" :shortcut="shortcut" :type="type">
        <slot :value="value" :checked="checked" :disabled="disabled" :shortcut="shortcut" :type="type"><DisplayContent :value="label ?? value" /></slot>
      </slot>
      <QuestionnaireChoiceDescription v-if="$slots.description || description != null">
        <slot name="description" :value="value" :checked="checked"><DisplayContent :value="description" /></slot>
      </QuestionnaireChoiceDescription>
    </span>
    <span
      data-sv-ui
      v-if="shortcut"
      aria-hidden="true"
      data-slot="questionnaire-choice-shortcut"
      class="sv:border-input sv:bg-background sv:text-muted-foreground sv:size-5 sv:translate-y-[--spacing(0.45)] sv:group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 sv:items-center sv:justify-center sv:rounded-md sv:border sv:font-mono sv:text-[0.625rem] sv:font-medium sv:leading-none sv:shadow-xs sv:pointer-events-none sv:ms-auto sv:hidden sv:shrink-0 sv:group-data-[shortcut]/questionnaire-choice:inline-flex"
    >
      {{ shortcut }}
    </span>
  </label>
</template>
