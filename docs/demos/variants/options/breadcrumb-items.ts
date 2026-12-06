import { defineComponent } from 'vue'
import { SBreadcrumb } from '@icecreamqaq/shadcn/breadcrumb'

const items = [
  { value: 'docs', label: '组件总览', href: '/components/' },
  { value: 'path', label: '面包屑' },
]

export default defineComponent({
  components: { SBreadcrumb },
  data() { return { items } },
})
