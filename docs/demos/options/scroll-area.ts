import { defineComponent } from 'vue'
import { SScrollArea } from '@icecreamqaq/shadcn/scroll-area'

export default defineComponent({
  components: { SScrollArea },
  data() {
    return {
      files: [
        '组件清单.md', '导航规范.pdf', '主题色板.json', '图标目录.svg',
        '文案指南.md', '发布清单.md', '操作记录.csv', '测试报告.pdf',
      ],
    }
  },
})
