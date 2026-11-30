import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup } from "@icecreamqaq/shadcn/button-group"

export default defineComponent({
  components: { SButton, SButtonGroup },
  data() {
    return { zoom: 100 }
  },
})
