import { defineComponent } from 'vue'
import {
  SStepper,
  SStepperIndicator,
  SStepperItem,
  SStepperTitle,
  SStepperTrigger,
} from '@icecreamqaq/shadcn/stepper'

export default defineComponent({
  components: { SStepper, SStepperIndicator, SStepperItem, SStepperTitle, SStepperTrigger },
  data(): {
    active: number | undefined
    steps: Array<{ title: string, hint: string }>
  } {
    return {
      active: 1,
      steps: [
        { title: '选取文件', hint: '选择这次交付的文件。' },
        { title: '核对清单', hint: '检查文件名称和版本。' },
        { title: '完成交付', hint: '确认清单后即可发送。' },
      ],
    }
  },
})
