import { defineComponent } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup, SButtonGroupText } from "@icecreamqaq/shadcn/button-group"

export default defineComponent({
  components: { SButton, SButtonGroup, SButtonGroupText },
  data() {
    return { zoom: 100 }
  },
})
