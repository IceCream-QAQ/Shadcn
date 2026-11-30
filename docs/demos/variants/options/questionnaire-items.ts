import { defineComponent } from 'vue'
import { SQuestionnaire } from '@icecreamqaq/shadcn/questionnaire'

const items = [
  { name: 'topics', title: '想订阅哪些内容？', multiple: true, required: true, error: '至少选择一项。',
    inputProps: { 'aria-label': '自填订阅主题', placeholder: '也可以填写其他主题' },
    choices: [{ value: '新组件', label: '新组件' }, { value: '更新日志', label: '更新日志' }] },
  { name: 'note', title: '备注', inputProps: { placeholder: '其他想看的内容' } },
]

export default defineComponent({
  components: { SQuestionnaire },
  data() { return { items, result: '' } },
  methods: {
    submit(event: Event) {
      if (event.target instanceof HTMLFormElement) this.result = '已订阅 ' + new FormData(event.target).getAll('topics').join('、')
    },
  },
})
