import { defineComponent } from "vue"
import { SSwitch } from "@icecreamqaq/shadcn/switch"

export default defineComponent({
  components: { SSwitch },
  data() {
    return { enabled: true }
  },
})
