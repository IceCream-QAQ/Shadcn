import { defineComponent } from 'vue'
import { SMenu, type MenuKey, type MenuOption } from '@icecreamqaq/shadcn/menu'

export default defineComponent({
  components: { SMenu },
  data() {
    const items: MenuOption[] = [
      { key: 'overview', label: '概览' },
      { key: 'settings', label: '设置', children: [
        { key: 'members', label: '成员' },
        { key: 'billing', label: '账单' },
      ] },
    ]
    return { items, page: 'members' as MenuKey | null }
  },
})
