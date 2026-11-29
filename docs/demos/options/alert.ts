import { defineComponent } from 'vue'
import { SAlert, SAlertDescription, SAlertTitle } from '@icecreamqaq/shadcn/alert'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SAlert, SAlertDescription, SAlertTitle, SButton },
  data() {
    return { archived: false }
  },
})
