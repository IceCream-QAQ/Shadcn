import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SInputGroup } from "@icecreamqaq/shadcn/input-group"

export default defineComponent({
  components: { SButton, SInputGroup },
  data() {
    return { domain: "example.com" }
  },
})
