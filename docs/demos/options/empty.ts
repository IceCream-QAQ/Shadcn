import { defineComponent } from 'vue'
import { NotebookPen } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SEmpty } from '@icecreamqaq/shadcn/empty'

export default defineComponent({
  components: { NotebookPen, SButton, SEmpty },
  data() {
    return { note: '' }
  },
})
