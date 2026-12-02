import { common, enumDemo } from "./common"
import { formRecipes } from "./forms"
import { dataRecipes } from "./data"
import { navigationRecipes } from "./navigation"
import { contentRecipes } from "./content"
import { nativeDemo } from "./native"
import { elementRecipe } from "./elements"
import { crosshairRecipes } from "./crosshair"
import { choose, expr, type PropertyDemo } from "./schema"

const components = { ...formRecipes, ...dataRecipes, ...navigationRecipes, ...contentRecipes,
  SChartCrosshair: crosshairRecipes,
  SKbd: { keys: choose("快捷键组合", "每个按键显示在独立的键帽内，组合顺序与传入数组相同。",
    [expr("Ctrl + K","['Ctrl','K']"),expr("⌘ + K","['⌘','K']"),expr("Ctrl + Shift + P","['Ctrl','Shift','P']")]) },
}
export function propertyRecipe(owner: string, name: string, type: string): PropertyDemo {
  const recipe = (components as Record<string, Record<string, PropertyDemo>>)[owner]?.[name]
    ?? nativeDemo(owner, name) ?? elementRecipe(owner, name) ?? common[name] ?? enumDemo(type, name)
  if (!recipe) throw new Error(`缺少属性演示：${owner}.${name}`)
  if (owner === "SButton" && name === "size") return {
    ...recipe,title:"按钮尺寸",description:"文字按钮按内容分配宽度。icon 系列使用正方形按钮，为同一个添加操作保留图标空间。",
    template:'<s-button ATTRS aria-label="添加项目"><span v-if="setting.startsWith(\'icon\')" aria-hidden="true">＋</span><template v-else>添加项目</template></s-button>',
  }
  if (owner === "STypography" && name === "variant") return {
    ...recipe, title:"文字与内容排版", description:"比较标题、引文、正文、列表和表格的排版，同时查看每种变体生成的 HTML 元素。",
    choices:["p","lead","h1","h2","h3","h4","large","small","muted","blockquote","code","list","table"].map(value=>expr(value,JSON.stringify(value))),
    template:'<s-typography ATTRS><template v-if="setting === \'table\'"><tbody><tr><th>本周任务</th><td>发布文档</td></tr></tbody></template><template v-else-if="setting === \'list\'"><li>撰写周报</li><li>发布文档</li></template><template v-else>项目周报</template></s-typography>',
    observe:{tag:true},
  }
  return recipe
}
