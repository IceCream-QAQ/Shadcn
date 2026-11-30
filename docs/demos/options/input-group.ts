import { defineComponent } from "vue"
import { SInputGroup, SInputGroupButton } from "@icecreamqaq/shadcn/input-group"

export default defineComponent({
  components: { SInputGroup, SInputGroupButton },
  data() {
    return { domain: "example.com" }
  },
})
