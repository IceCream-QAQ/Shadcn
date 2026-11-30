import { defineComponent } from 'vue'
import { SCommand } from '@icecreamqaq/shadcn/command'

const options = [
  { label: '文档', options: [
    { value: 'guide', label: '快速上手', shortcut: 'G', textValue: '快速上手 guide' },
    { value: 'api', label: '组件 API', textValue: '组件 api' },
  ] },
]

export default defineComponent({
  components: { SCommand },
  data() { return { options } },
})
