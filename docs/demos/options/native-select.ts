import { defineComponent } from "vue"
import { SNativeSelect, SNativeSelectOptGroup, SNativeSelectOption } from "@icecreamqaq/shadcn/native-select"

export default defineComponent({
  components: { SNativeSelect, SNativeSelectOptGroup, SNativeSelectOption },
  data() {
    return { zone: "Asia/Shanghai" }
  },
})
