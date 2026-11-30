import { defineComponent } from "vue"
import { SField, SFieldSet } from "@icecreamqaq/shadcn/field"
import { SInput } from "@icecreamqaq/shadcn/input"

export default defineComponent({
  components: { SFieldSet, SField, SInput },
  data() {
    return { name: "", touched: false }
  },
  computed: {
    invalid(): boolean {
      return this.touched && !this.name.trim()
    },
  },
})
