import { defineComponent } from "vue"
import { SOption, SOptionGroup, SSelect } from "@icecreamqaq/shadcn/select"

export default defineComponent({
  components: { SOption, SOptionGroup, SSelect },
  data() { return { visibility: null as string | null } },
})
