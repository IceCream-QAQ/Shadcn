import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCollapsible, SCollapsibleContent, SCollapsibleTrigger } from '@icecreamqaq/shadcn/collapsible'

export default defineComponent({
  components: { SButton, SCollapsible, SCollapsibleContent, SCollapsibleTrigger },
  data() {
    return { open: false }
  },
})
