import { defineComponent, useId } from "vue"
import { SInput } from "@icecreamqaq/shadcn/input"
import { SLabel } from "@icecreamqaq/shadcn/label"

export default defineComponent({
  components: { SInput, SLabel },
  setup() {
    return { id: useId() }
  },
  data() {
    return { email: "" }
  },
})
