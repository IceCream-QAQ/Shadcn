import { defineComponent } from 'vue'
import {
  SQuestionnaire, SQuestionnaireActions, SQuestionnaireChoice, SQuestionnaireChoices,
  SQuestionnaireError, SQuestionnaireInput, SQuestionnaireItem, SQuestionnaireNext,
  SQuestionnairePrevious, SQuestionnaireSubmit, SQuestionnaireTitle,
} from '@icecreamqaq/shadcn/questionnaire'

export default defineComponent({
  components: {
    SQuestionnaire, SQuestionnaireActions, SQuestionnaireChoice, SQuestionnaireChoices,
    SQuestionnaireError, SQuestionnaireInput, SQuestionnaireItem, SQuestionnaireNext,
    SQuestionnairePrevious, SQuestionnaireSubmit, SQuestionnaireTitle,
  },
  data() {
    return {
      items: [{ name: 'channel', required: true }, { name: 'comment' }],
      result: '',
    }
  },
  methods: {
    submit(event: Event) {
      if (!(event.target instanceof HTMLFormElement)) return
      const data = new FormData(event.target)
      const comment = data.get('comment')
      this.result = '已保存 ' + data.get('channel') + (comment ? ' · ' + comment : '')
    },
  },
})
