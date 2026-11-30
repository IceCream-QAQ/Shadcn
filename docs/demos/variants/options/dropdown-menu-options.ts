import { defineComponent } from 'vue'
import { SDropdownMenu, type MenuOption } from '@icecreamqaq/shadcn/dropdown-menu'

const options: MenuOption[] = [
  { key: 'wrap', label: '自动换行', type: 'checkbox', defaultChecked: true },
  { key: 'mode', label: '阅读模式', children: [
    { key: 'size', type: 'radio-group', defaultValue: 'normal', children: [
      { key: 'normal', label: '标准字号' }, { key: 'large', label: '大字号' },
    ] },
  ] },
]

export default defineComponent({
  components: { SDropdownMenu },
  data() { return { options } },
})
