import { defineComponent } from 'vue'
import { SAvatar } from '@icecreamqaq/shadcn/avatar'

export default defineComponent({
  components: { SAvatar },
  data() {
    return { members: ['林舟', '孟雨', '陈夏'] }
  },
})
