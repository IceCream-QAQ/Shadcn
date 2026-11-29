import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { STooltip, STooltipContent, STooltipProvider, STooltipTrigger } from '@icecreamqaq/shadcn/tooltip'

export default defineComponent({
  components: { SButton, STooltip, STooltipContent, STooltipProvider, STooltipTrigger },
  data() {
    return { pinned: false }
  },
})
