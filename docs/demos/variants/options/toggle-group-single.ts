import { defineComponent } from "vue"
import { SToggleGroup } from "@icecreamqaq/shadcn/toggle-group"

export default defineComponent({
  components: { SToggleGroup },
  data() {
    return {
      status: "进行中" as string | undefined,
      options: ["待处理", "进行中", "已完成"].map(value => ({ value, label: value })),
    }
  },
})
