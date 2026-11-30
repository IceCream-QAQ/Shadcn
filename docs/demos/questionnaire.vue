<template>
  <div class="survey">
    <s-questionnaire shortcuts="numbers" previous-label="上一步" next-label="下一步" skip-label="跳过"
      submit-label="保存偏好" @submit.prevent="submit">
      <template #progress="{ current, total }">第 {{ current }} 题，共 {{ total }} 题</template>
      <s-questionnaire-item name="channel" title="想在哪里收到更新？" required error="请选择一种方式。">
        <s-questionnaire-choice value="邮件" label="邮件" />
        <s-questionnaire-choice value="站内通知">站内通知</s-questionnaire-choice>
      </s-questionnaire-item>
      <s-questionnaire-item name="comment" title="还有什么建议？" description="可以填写建议或直接跳过。"
        :input-props="{ 'aria-label': '建议', placeholder: '写下建议' }" />
    </s-questionnaire>
    <output aria-live="polite">{{ result }}</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SQuestionnaire, SQuestionnaireChoice, SQuestionnaireItem } from '@icecreamqaq/shadcn/questionnaire'

const result = ref('')
function submit(event: Event) {
  if (!(event.target instanceof HTMLFormElement)) return
  const data = new FormData(event.target)
  const comment = data.get('comment')
  result.value = '已保存 ' + data.get('channel') + (comment ? ' · ' + comment : '')
}
</script>

<style scoped>
.survey { width: min(100%, 25rem); }
.survey output:not(:empty) { display: block; margin-top: 1rem; }
</style>
