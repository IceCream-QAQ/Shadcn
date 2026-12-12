<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { type HTMLAttributes, type VNode } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import type { QuestionnaireChoiceDefinition, QuestionnaireChoiceScope, QuestionnaireItemDefinition, QuestionnaireItemStatus, QuestionnaireLayout, QuestionnaireShortcutMode } from "./useQuestionnaire.js"
import QuestionnaireForm from "./QuestionnaireForm.vue"
import QuestionnaireItem from "./QuestionnaireItem.vue"
import QuestionnaireActions from "./QuestionnaireActions.vue"
import QuestionnairePrevious from "./QuestionnairePrevious.vue"
import QuestionnaireNext from "./QuestionnaireNext.vue"
import QuestionnaireSkip from "./QuestionnaireSkip.vue"
import QuestionnaireSubmit from "./QuestionnaireSubmit.vue"
import QuestionnaireProgress from "./QuestionnaireProgress.vue"

defineOptions({ name: "SQuestionnaire", inheritAttrs: false })
const props = withDefaults(defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
  item?: string
  defaultItem?: string
  items?: readonly QuestionnaireItemDefinition[]
  noValidate?: boolean
  shortcuts?: QuestionnaireShortcutMode
  showProgress?: boolean
  previousLabel?: DisplayAble
  nextLabel?: DisplayAble
  skipLabel?: DisplayAble
  submitLabel?: DisplayAble
}>(), { noValidate: true, showProgress: true })
const { messages } = useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:item": [item: string]; submit: [event: Event]; reset: [event: Event] }>()

type PageScope = Omit<Parameters<NonNullable<InstanceType<typeof QuestionnaireForm>["$slots"]["default"]>>[0], "declarations">
type PageSlot = (scope: PageScope) => VNode[]
type ItemScope = { item: QuestionnaireItemDefinition; name: string }
const slots = defineSlots<{
  default?(scope: Pick<PageScope, "current" | "total" | "first" | "last">): VNode[]
  title?(scope: ItemScope & { active: boolean; status: QuestionnaireItemStatus }): VNode[]
  description?(scope: ItemScope & { status: QuestionnaireItemStatus }): VNode[]
  error?(scope: ItemScope & { invalid: boolean }): VNode[]
  input?(scope: ItemScope & { invalid: boolean }): VNode[]
  choice?(scope: QuestionnaireChoiceScope & { item: QuestionnaireItemDefinition; choice: QuestionnaireChoiceDefinition }): VNode[]
  progress?: PageSlot; actions?: PageSlot
  "previous-label"?: PageSlot; "next-label"?: PageSlot; "skip-label"?: PageSlot; "submit-label"?: PageSlot
}>()

function layout(): QuestionnaireLayout {
  if (props.items || !slots.default) return { items: props.items }

  // Static question lists can supply their order for SSR and mount the exact VNodes we inspected.
  // A list that depends on live form state instead uses the controller's mounted registrations.
  let scoped = false
  const probe = new Proxy({ current: 0, total: 0, first: false, last: false }, {
    get(target, key, receiver) {
      scoped = true
      return Reflect.get(target, key, receiver)
    },
  })
  const nodes = declarationNodes(slots.default(probe), [QuestionnaireItem])
  if (scoped) return {}
  const items = nodes.map(({ props: attributes }) => {
    const q = attributes ?? {}
    return { name: q.name, required: q.required === "" || !!q.required, disabled: q.disabled === "" || !!q.disabled,
      multiple: q.multiple === "" || !!q.multiple, choices: q.choices }
  })
  return { items, declarations: nodes }
}
</script>

<template>
  <QuestionnaireForm v-bind="$attrs" :class="props.class" :item="item" :default-item="defaultItem"
    :layout="layout()" :shortcuts="shortcuts" :no-validate="noValidate"
    @update:item="emit('update:item', $event)" @submit="emit('submit', $event)" @reset="emit('reset', $event)" v-slot="{ declarations, ...scope }">
    <QuestionnaireProgress v-if="showProgress">
      <template v-if="$slots.progress" #default><slot name="progress" v-bind="scope" /></template>
    </QuestionnaireProgress>
    <RenderNodes v-if="slots.default" :nodes="declarations ?? declarationNodes(slots.default(scope), [QuestionnaireItem])" />
    <template v-else>
      <QuestionnaireItem v-for="question in items" :key="question.name" v-bind="question">
        <template v-if="$slots.title" #title="state"><slot name="title" :item="question" v-bind="state" /></template>
        <template v-if="$slots.description" #description="state"><slot name="description" :item="question" v-bind="state" /></template>
        <template v-if="$slots.error" #error="state"><slot name="error" :item="question" v-bind="state" /></template>
        <template v-if="$slots.choice" #choice="state"><slot name="choice" :item="question" v-bind="state" /></template>
        <template v-if="$slots.input" #input="state"><slot name="input" :item="question" v-bind="state" /></template>
      </QuestionnaireItem>
    </template>
    <QuestionnaireActions>
      <slot name="actions" v-bind="scope">
        <QuestionnairePrevious><slot name="previous-label" v-bind="scope"><DisplayContent :value="previousLabel ?? messages.previousQuestion" /></slot></QuestionnairePrevious>
        <QuestionnaireSkip><slot name="skip-label" v-bind="scope"><DisplayContent :value="skipLabel ?? messages.skip" /></slot></QuestionnaireSkip>
        <QuestionnaireNext><slot name="next-label" v-bind="scope"><DisplayContent :value="nextLabel ?? messages.nextQuestion" /></slot></QuestionnaireNext>
        <QuestionnaireSubmit><slot name="submit-label" v-bind="scope"><DisplayContent :value="submitLabel ?? messages.submit" /></slot></QuestionnaireSubmit>
      </slot>
    </QuestionnaireActions>
  </QuestionnaireForm>
</template>
