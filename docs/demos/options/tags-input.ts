import { defineComponent } from "vue"
import { STagsInput } from "@icecreamqaq/shadcn/tags-input"

export default defineComponent({
  components: { STagsInput },
  data() {
    return { tags: ["设计", "待评审"] }
  },
})
