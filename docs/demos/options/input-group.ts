import { defineComponent } from "vue"
import { SInputGroup, SInputGroupAddon, SInputGroupButton, SInputGroupInput, SInputGroupText } from "@icecreamqaq/shadcn/input-group"

export default defineComponent({
  components: { SInputGroup, SInputGroupAddon, SInputGroupButton, SInputGroupInput, SInputGroupText },
  data() {
    return { domain: "example.com" }
  },
})
