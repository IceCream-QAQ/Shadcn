import { defineComponent } from 'vue'
import { SAccordion } from '@icecreamqaq/shadcn/accordion'

const items = [
  { value: 'install', label: '如何安装？', content: '使用 bun add @icecreamqaq/shadcn 安装。' },
  { value: 'theme', label: '如何启用主题？', content: '在应用入口引入样式文件。' },
]

export default defineComponent({
  components: { SAccordion },
  data() { return { items } },
})
