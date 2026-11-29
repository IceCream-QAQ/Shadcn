import { defineComponent } from 'vue'
import { NotebookPen } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SEmpty, SEmptyContent, SEmptyDescription, SEmptyHeader, SEmptyMedia, SEmptyTitle } from '@icecreamqaq/shadcn/empty'

export default defineComponent({
  components: {
    NotebookPen, SButton, SEmpty, SEmptyContent, SEmptyDescription, SEmptyHeader, SEmptyMedia, SEmptyTitle,
  },
  data() {
    return { note: '' }
  },
})
