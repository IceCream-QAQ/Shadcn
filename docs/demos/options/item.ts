import { defineComponent } from 'vue'
import { FileText } from '@lucide/vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SItem, SItemActions, SItemContent, SItemDescription, SItemMedia, SItemTitle } from '@icecreamqaq/shadcn/item'

export default defineComponent({
  components: { FileText, SButton, SItem, SItemActions, SItemContent, SItemDescription, SItemMedia, SItemTitle },
  data() {
    return { saved: false }
  },
})
