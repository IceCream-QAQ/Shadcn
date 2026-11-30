import { defineComponent } from 'vue'
import { SBreadcrumb, SBreadcrumbItem } from '@icecreamqaq/shadcn/breadcrumb'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SBreadcrumb, SBreadcrumbItem, SButton },
  data() {
    return { folders: ['工作区', '设计系统', '发布记录'], depth: 2 }
  },
})
