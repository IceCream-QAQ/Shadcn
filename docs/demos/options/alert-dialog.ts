import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SAlertDialog } from '@icecreamqaq/shadcn/alert-dialog'

export default defineComponent({
  components: { SButton, SAlertDialog },
  data() {
    return { archived: false }
  },
})
