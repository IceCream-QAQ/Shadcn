import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SProgress } from '@icecreamqaq/shadcn/progress'

export default defineComponent({
  components: { SButton, SProgress },
  data() {
    return { completed: 2, total: 4 }
  },
})
