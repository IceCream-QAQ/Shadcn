import { defineComponent } from 'vue'
import { SContextMenu, SMenuItem } from '@icecreamqaq/shadcn/context-menu'

export default defineComponent({
  components: { SContextMenu, SMenuItem },
  data() {
    return { favorite: false }
  },
})
