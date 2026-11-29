import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SCard, SCardContent, SCardDescription, SCardFooter, SCardHeader, SCardTitle } from '@icecreamqaq/shadcn/card'

export default defineComponent({
  components: { SButton, SCard, SCardContent, SCardDescription, SCardFooter, SCardHeader, SCardTitle },
  data() {
    return { saved: false }
  },
})
