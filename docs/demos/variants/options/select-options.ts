import { defineComponent } from 'vue'
import { SSelect, type SelectEntry } from '@icecreamqaq/shadcn/select'

export default defineComponent({
  components: { SSelect },
  data() {
    const groups: SelectEntry[] = [
      { label: '亚洲', options: [{ value: 'ap-shanghai', label: '上海' }, { value: 'ap-tokyo', label: '东京' }] },
      { label: '欧洲', options: [{ value: 'eu-berlin', label: '柏林' }] },
    ]
    return { region: 'ap-shanghai', groups }
  },
})
