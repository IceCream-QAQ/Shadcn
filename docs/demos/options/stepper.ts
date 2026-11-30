import { defineComponent } from 'vue'
import { SStepper, SStepperItem } from '@icecreamqaq/shadcn/stepper'

export default defineComponent({
  components: { SStepper, SStepperItem },
  data() { return { active: 1 as number | undefined, phases: ['选取文件', '核对清单', '完成交付'] } },
})
