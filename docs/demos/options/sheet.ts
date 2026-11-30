import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSheet } from '@icecreamqaq/shadcn/sheet'

export default defineComponent({
  components: { SButton, SSheet },
  data() {
    const checked: string[] = []
    return { tasks: ['核对版本号', '检查安装包', '更新发布记录'], checked }
  },
})
