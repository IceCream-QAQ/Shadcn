import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SPopover } from '@icecreamqaq/shadcn/popover'

export default defineComponent({
  components: { SButton, SPopover },
  data() {
    return { zoom: 100, open: false }
  },
})
