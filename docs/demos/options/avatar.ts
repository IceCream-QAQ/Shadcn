import { defineComponent } from 'vue'
import { SAvatar, SAvatarFallback } from '@icecreamqaq/shadcn/avatar'

export default defineComponent({
  components: { SAvatar, SAvatarFallback },
  data() {
    return { members: ['林舟', '孟雨', '陈夏'] }
  },
})
