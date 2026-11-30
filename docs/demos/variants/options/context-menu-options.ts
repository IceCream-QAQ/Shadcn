import { defineComponent } from 'vue'
import { SContextMenu, type MenuOption } from '@icecreamqaq/shadcn/context-menu'

const options: MenuOption[] = [
  { key: 'watch', label: '关注更新', type: 'checkbox' },
  { key: 'links', label: '相关页面', children: [
    { key: 'usage', label: '使用指南', href: '/guide/getting-started' },
  ] },
]

export default defineComponent({
  components: { SContextMenu },
  data() { return { options } },
})
