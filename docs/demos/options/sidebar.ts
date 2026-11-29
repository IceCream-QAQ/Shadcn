import { defineComponent } from 'vue'
import {
  SSidebar,
  SSidebarContent,
  SSidebarGroup,
  SSidebarGroupLabel,
  SSidebarMenu,
  SSidebarMenuButton,
  SSidebarMenuItem,
  SSidebarProvider,
} from '@icecreamqaq/shadcn/sidebar'

export default defineComponent({
  components: {
    SSidebar,
    SSidebarContent,
    SSidebarGroup,
    SSidebarGroupLabel,
    SSidebarMenu,
    SSidebarMenuButton,
    SSidebarMenuItem,
    SSidebarProvider,
  },
  data() {
    const sections = ['项目总览', '团队成员', '活动记录']
    return { sections, current: sections[0] }
  },
})
