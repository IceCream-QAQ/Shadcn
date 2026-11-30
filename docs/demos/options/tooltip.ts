import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STooltip } from '@icecreamqaq/shadcn/tooltip'

export default defineComponent({
  components: { SButton, STooltip },
  data() {
    return { pinned: false }
  },
})
