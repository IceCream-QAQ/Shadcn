<template>
  <div class="survey">
    <s-questionnaire :items="items" @submit.prevent="submit">
      <s-questionnaire-item name="channel" required>
        <s-questionnaire-title>想在哪里收到更新？</s-questionnaire-title>
        <s-questionnaire-choices>
          <s-questionnaire-choice value="邮件">邮件</s-questionnaire-choice>
          <s-questionnaire-choice value="站内通知">站内通知</s-questionnaire-choice>
        </s-questionnaire-choices>
        <s-questionnaire-error>请选择一种方式。</s-questionnaire-error>
      </s-questionnaire-item>
      <s-questionnaire-item name="comment">
        <s-questionnaire-title>还有什么建议？</s-questionnaire-title>
        <s-questionnaire-input aria-label="建议" placeholder="可不填" />
      </s-questionnaire-item>
      <s-questionnaire-actions>
        <s-questionnaire-previous>上一步</s-questionnaire-previous>
        <s-questionnaire-next>下一步</s-questionnaire-next>
        <s-questionnaire-submit>保存偏好</s-questionnaire-submit>
      </s-questionnaire-actions>
    </s-questionnaire>
    <output aria-live="polite">{{ result }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  SQuestionnaire, SQuestionnaireActions, SQuestionnaireChoice, SQuestionnaireChoices, SQuestionnaireError,
  SQuestionnaireInput, SQuestionnaireItem, SQuestionnaireNext, SQuestionnairePrevious,
  SQuestionnaireSubmit, SQuestionnaireTitle,
} from '@icecreamqaq/shadcn/questionnaire'

const items = [{ name: 'channel', required: true }, { name: 'comment' }]
const result = ref('')

function submit(event: Event) {
  if (!(event.target instanceof HTMLFormElement)) return
  const data = new FormData(event.target)
  result.value = '已保存 ' + data.get('channel') + (data.get('comment') ? ' · ' + data.get('comment') : '')
}
</script>

<style scoped>
.survey { width: min(100%, 23rem); }
.survey output:not(:empty) { display: block; margin-top: 1rem; }
</style>
