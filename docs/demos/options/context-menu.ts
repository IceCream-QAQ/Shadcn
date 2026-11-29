import { defineComponent } from 'vue'
import {
  SContextMenu,
  SContextMenuContent,
  SContextMenuItem,
  SContextMenuTrigger,
} from '@icecreamqaq/shadcn/context-menu'

export default defineComponent({
  components: { SContextMenu, SContextMenuContent, SContextMenuItem, SContextMenuTrigger },
  data() {
    return { favorite: false }
  },
})
