import { defineComponent } from 'vue'
import { SQuestionnaire, SQuestionnaireChoice, SQuestionnaireItem } from '@icecreamqaq/shadcn/questionnaire'

export default defineComponent({
  components: { SQuestionnaire, SQuestionnaireChoice, SQuestionnaireItem },
  data() { return { result: '' } },
  methods: {
    submit(event: Event) {
      if (!(event.target instanceof HTMLFormElement)) return
      const data = new FormData(event.target)
      const comment = data.get('comment')
      this.result = '已保存 ' + data.get('channel') + (comment ? ' · ' + comment : '')
    },
  },
})
