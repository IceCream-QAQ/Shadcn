import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SSkeleton } from '@icecreamqaq/shadcn/skeleton'

export default defineComponent({
  components: { SButton, SSkeleton },
  data() {
    return { loading: true }
  },
})
