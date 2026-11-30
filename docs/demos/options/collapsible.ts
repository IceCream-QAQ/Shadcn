import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCollapsible } from '@icecreamqaq/shadcn/collapsible'

export default defineComponent({
  components: { SButton, SCollapsible },
  data() {
    return { open: false }
  },
})
