import { defineComponent } from 'vue'
import { SSidebar, SSidebarProvider, type SidebarItemOption } from '@icecreamqaq/shadcn/sidebar'

const items: SidebarItemOption[] = [
  { key: 'workspace', label: '工作区', type: 'group', children: [
    { key: 'inbox', label: '收件箱', badge: '3' },
    { key: 'drafts', label: '草稿' },
  ] },
]

export default defineComponent({
  components: { SSidebar, SSidebarProvider },
  data() { return { items } },
})
