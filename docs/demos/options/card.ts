import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard } from '@icecreamqaq/shadcn/card'

export default defineComponent({
  components: { SButton, SCard },
  data() {
    return { saved: false }
  },
})
