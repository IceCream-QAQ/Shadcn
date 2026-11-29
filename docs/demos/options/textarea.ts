import { defineComponent, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { STextarea } from "@icecreamqaq/shadcn/textarea"

export default defineComponent({
  components: { SLabel, STextarea },
  setup() {
    return { id: useId() }
  },
  data() {
    return { summary: "" }
  },
})
