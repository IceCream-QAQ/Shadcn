import { defineComponent } from 'vue'
import { FileText } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SItem } from '@icecreamqaq/shadcn/item'

export default defineComponent({
  components: { FileText, SButton, SItem },
  data() {
    return { saved: false }
  },
})
