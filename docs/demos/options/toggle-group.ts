import { defineComponent } from "vue"
import { SToggleGroup, SToggleGroupItem } from "@icecreamqaq/shadcn/toggle-group"

export default defineComponent({
  components: { SToggleGroup, SToggleGroupItem },
  data() {
    return { days: ["周一", "周三"] }
  },
})
