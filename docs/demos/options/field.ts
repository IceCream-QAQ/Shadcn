import { defineComponent, useId } from "vue"
import { SField, SFieldDescription, SFieldError, SFieldLabel } from "@icecreamqaq/shadcn/field"
import { SInput } from "@icecreamqaq/shadcn/input"

export default defineComponent({
  components: { SField, SFieldDescription, SFieldError, SFieldLabel, SInput },
  setup() {
    return { id: useId() }
  },
  data() {
    return { name: "", touched: false }
  },
  computed: {
    invalid(): boolean {
      return this.touched && !this.name.trim()
    },
  },
})
