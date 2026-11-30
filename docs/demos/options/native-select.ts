import { defineComponent } from "vue"
import { SNativeSelect } from "@icecreamqaq/shadcn/native-select"

export default defineComponent({
  components: { SNativeSelect },
  data() {
    return { zone: "Asia/Shanghai" }
  },
})
