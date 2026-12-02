import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SInput } from "@icecreamqaq/shadcn/input"

export default defineComponent({
  components: { SButton, SInput },
  data() {
    return { domain: "example.com" }
  },
})
