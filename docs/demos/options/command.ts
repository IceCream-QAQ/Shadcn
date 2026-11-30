import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCommandDialog, SCommandGroup, SCommandItem } from '@icecreamqaq/shadcn/command'

export default defineComponent({
  components: { SButton, SCommandDialog, SCommandGroup, SCommandItem },
  data() {
    return {
      open: false,
      current: '收件箱',
      pages: ['收件箱', '我的草稿', '团队文档'],
    }
  },
  methods: {
    goTo(page: string) {
      this.current = page
      this.open = false
    },
  },
})
