import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SPopover, SPopoverContent, SPopoverTrigger } from '@icecreamqaq/shadcn/popover'

export default defineComponent({
  components: { SButton, SPopover, SPopoverContent, SPopoverTrigger },
  data() {
    return { zoom: 100, open: false }
  },
})
