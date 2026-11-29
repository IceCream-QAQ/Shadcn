import { defineComponent, useId } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"
import { SLabel } from "@icecreamqaq/shadcn/label"

export default defineComponent({
  components: { SCheckbox, SLabel },
  setup() {
    return { id: useId() }
  },
  data(): { subscribed: boolean | "indeterminate" } {
    return { subscribed: true }
  },
})
