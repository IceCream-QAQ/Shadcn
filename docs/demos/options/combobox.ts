import { defineComponent } from "vue"
import { SCombobox } from "@icecreamqaq/shadcn/combobox"

export default defineComponent({
  components: { SCombobox },
  data() {
    return { cities: ["上海", "杭州", "成都", "厦门"].map(label => ({ value: label, label })), city: "" }
  },
})
