import { defineComponent } from 'vue'
import { SMenubar, type MenuOption } from '@icecreamqaq/shadcn/menubar'

const options: MenuOption[] = [
  { key: 'view', label: '视图', children: [
    { key: 'line', label: '显示行号', type: 'checkbox', defaultChecked: true },
    { key: 'guide', label: '组件指南', href: '/guide/component-api' },
  ] },
]

export default defineComponent({
  components: { SMenubar },
  data() { return { options } },
})
