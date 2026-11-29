import { defineComponent } from 'vue'
import { SAlert } from '@icecreamqaq/shadcn/alert'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SAlert, SButton },
  data() {
    return { archived: false }
  },
})
