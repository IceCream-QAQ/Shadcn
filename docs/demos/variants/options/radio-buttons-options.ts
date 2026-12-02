import { defineComponent } from "vue"
import { SRadioGroup } from "@icecreamqaq/shadcn/radio-group"

export default defineComponent({
  components: { SRadioGroup },
  data() {
    return { period: "周", periods: ["日", "周", "月"].map(value => ({ value, label: value })) }
  },
})
