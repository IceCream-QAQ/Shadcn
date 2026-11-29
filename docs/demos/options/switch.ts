import { defineComponent, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { SSwitch } from "@icecreamqaq/shadcn/switch"

export default defineComponent({
  components: { SLabel, SSwitch },
  setup() {
    return { id: useId() }
  },
  data() {
    return { enabled: true }
  },
})
