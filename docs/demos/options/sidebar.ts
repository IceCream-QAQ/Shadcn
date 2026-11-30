import { defineComponent } from 'vue'
import { SSidebar, SSidebarGroup, SSidebarMenuItem, SSidebarProvider } from '@icecreamqaq/shadcn/sidebar'

export default defineComponent({
  components: { SSidebar, SSidebarGroup, SSidebarMenuItem, SSidebarProvider },
  data() {
    const sections = ['项目总览', '团队成员', '活动记录']
    return { sections, current: sections[0] }
  },
})
