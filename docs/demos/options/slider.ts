import { defineComponent } from "vue"
import { SSlider } from "@icecreamqaq/shadcn/slider"

export default defineComponent({
  components: { SSlider },
  data() {
    return { volume: [45] }
  },
})
