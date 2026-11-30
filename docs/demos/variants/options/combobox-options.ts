import { defineComponent } from 'vue'
import { SCombobox } from '@icecreamqaq/shadcn/combobox'

const options = [
  { label: '产品研发', options: [{ value: 'web', label: '前端', textValue: '前端 web' }, { value: 'api', label: '服务端', textValue: '服务端 api' }] },
  { value: 'ops', label: '运维', textValue: '运维 ops' },
]

export default defineComponent({
  components: { SCombobox },
  data() { return { options, selected: ['web'] as string[] } },
})
