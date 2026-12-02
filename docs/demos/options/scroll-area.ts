import { defineComponent } from 'vue'
import { SScrollArea } from '@icecreamqaq/shadcn/scroll-area'

export default defineComponent({
  components: { SScrollArea },
  data() {
    return {
      files: [
        'docs/components/组件清单.md',
        'docs/design/navigation/导航规范.pdf',
        'src/themes/tokens/主题色板.json',
        'assets/icons/图标目录.svg',
        'docs/content/文案指南.md',
        'docs/release/发布清单.md',
        'reports/activity/操作记录.csv',
        'reports/components/visual-regression/mobile/测试报告.pdf',
      ],
    }
  },
})
