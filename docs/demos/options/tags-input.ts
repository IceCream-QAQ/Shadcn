import { defineComponent } from "vue"
import { STagsInput, STagsInputInput, STagsInputItem, STagsInputItemDelete, STagsInputItemText } from "@icecreamqaq/shadcn/tags-input"

export default defineComponent({
  components: { STagsInput, STagsInputInput, STagsInputItem, STagsInputItemDelete, STagsInputItemText },
  data() {
    return { tags: ["设计", "待评审"] }
  },
})
