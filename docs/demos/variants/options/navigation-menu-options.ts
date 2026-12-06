import { defineComponent } from 'vue'
import { SNavigationMenu, type MenuOption } from '@icecreamqaq/shadcn/navigation-menu'

const options: MenuOption[] = [
  { key: 'guide', label: '使用指南', children: [
    { key: 'start', label: '快速开始', href: '/guide/getting-started' },
    { key: 'state', label: '状态与渲染', href: '/guide/component-api' },
  ] },
  { key: 'home', label: '组件总览', href: '/components/' },
]

export default defineComponent({
  components: { SNavigationMenu },
  data() { return { options } },
})
