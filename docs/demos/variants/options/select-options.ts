import { defineComponent, h, markRaw } from 'vue'
import { SSelect, type SelectEntry } from '@icecreamqaq/shadcn/select'

const Europe = markRaw(defineComponent({ render: () => h('strong', '欧洲') }))

export default defineComponent({
  components: { SSelect },
  data() {
    const groups = [
      { label: '亚洲', options: [
        { value: 'ap-shanghai', label: async () => '上海' },
        { value: 'ap-tokyo', label: [h('span', '东京'), h('small', '（TYO）')] },
      ] },
      { label: Europe, options: [{ value: 'eu-berlin', label: () => '柏林' }] },
    ] satisfies SelectEntry[]
    return { region: 'ap-shanghai', groups }
  },
})
