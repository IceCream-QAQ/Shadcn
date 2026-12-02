import { choose, compare as c, flag, expr, type Recipes } from "./schema"
import { placementDemo } from "./common"
import { modelCases } from "./forms"

const entries = [{key:"project",label:"项目",children:[{key:"draft",label:"草稿",href:"#example"},{key:"review",label:"评审",href:"#property-examples"}]},{key:"files",label:"文件",href:"#exports"}]
const navigation: Recipes = {
  options:c("菜单树","先打开“项目”，比较子菜单或导航链接的数量。",entries.slice(0,1),entries),
  renderLabel:c("菜单标签渲染","比较数据标签与带标记的自定义标签。",undefined,expr("带标记","({option})=>h('strong','› '+option.label)")),
}
const command: Recipes = {
  ...modelCases("draft","review","选择命令后观察模型中的条目标识。"),
  autoFocus:flag("自动聚焦搜索框","重新挂载内联面板或打开弹窗，比较搜索输入是否取得焦点。",{observe:{selector:"[data-slot=command-input]",property:"focus"}}),
  max:c("多选数量上限","按回车选择多项，达到上限后先取消一个已选命令。",1,2,{attrs:{multiple:"true"}}),
  selectionBehavior:c("选择策略","多选时依次激活两项，比较替换和逐项切换。","replace","toggle",{attrs:{multiple:"true"}}),
  keepFocusOnValueChange:flag("选值变化后的焦点","用键盘高亮并选中命令，比较更新模型后焦点所在的选项。",{observe:{property:"activeElement"}}),
  by:c("对象值比较","使用具有相同 id 的不同对象作为初值和选项。比较是否按 id 识别已选项。",expr("按引用","(a,b)=>a===b"),"id",{attrs:{options:"[{value:{id:1},label:'草稿'},{value:{id:2},label:'评审'}]",defaultValue:"{id:1}"}}),
}
const checkMenu = {attrs:{type:"'checkbox'"}}
export const navigationRecipes: Record<string, Recipes> = {
  SBreadcrumb:{items:c("路径层级","比较两级与三级路径，最后一项代表当前位置。",[{value:"root",label:"文档",href:"#example"},{value:"current",label:"按钮"}],[{value:"root",label:"文档",href:"#example"},{value:"form",label:"表单",href:"#property-examples"},{value:"current",label:"按钮"}])},
  SBreadcrumbItem:{
    current:flag("当前位置","比较链接和当前页标记，当前页会带有 aria-current。",{observe:{attribute:"aria-current",selector:"[data-slot=breadcrumb-item]:last-child > :first-child"}}),
    ellipsis:flag("折叠路径标记","观察条目显示名称还是省略标记。"),
  },
  SCommand:command, SCommandDialog:{...command,ariaLabel:c("搜索框的无障碍名称","打开命令窗口，比较搜索框实际提供给辅助技术的名称。","项目命令","文档检索",{observe:{selector:"[data-slot=command-input]",attribute:"aria-label"}})},
  SCommandGroup:{
    heading:c("分组标题","比较列表内分组标题的文字。","工作区","最近使用",{attrs:{label:null}}),
    separator:flag("组间分隔","检查分组旁是否增加分隔线。"),
  },
  SCommandItem:{
    value:c("命令标识","点击同名命令，父级模型记录不同的标识。","draft","project-draft",{template:'<s-command v-model="picked" :auto-focus="false"><s-command-item ATTRS /></s-command><output>{{ picked }}</output>',state:{picked:"undefined"}}),
    shortcut:c("快捷键提示","比较命令右侧显示的快捷键文字。此标签用于提示，绑定快捷键由应用负责。","⌘ K","Ctrl K"),
  },
  SContextMenu:{...navigation,pressOpenDelay:c("长按打开时间","在触摸设备上按住触发区，比较打开所需的时间。右键仍立即打开。",200,900)},
  SDropdownMenu:{...navigation,contentProps:placementDemo},
  SMenu:{...navigation,...modelCases("draft","review","展开项目分支，比较当前激活的菜单项。",{attrs:{defaultExpandedKeys:"['project']"}})},
  SMenuGroup:{...modelCases("draft","review","打开菜单，查看单选组的选中标记。"),
    type:c("普通组与单选组","依次选择两个状态。单选组只保留一个选项，选中的状态会显示在下方。","group","radio-group",{
      template:'<s-menu><s-menu-group ATTRS v-model="picked"><s-menu-item value="draft" label="草稿" /><s-menu-item value="review" label="审核中" /></s-menu-group></s-menu><output>组值 {{ picked }}</output>',
      state:{picked:"'draft'"},hint:"",
    }),
    value:c("分组标识","分组标签使用菜单传给插槽的 option.key。切换标识可以看到声明树实际使用的键。","sort","status",{
      template:'<s-menu><s-menu-group ATTRS><s-menu-item value="draft" label="草稿" /></s-menu-group><template #label="{option}">{{ option.label }}（{{ option.key }}）</template></s-menu>',hint:""}),
  },
  SMenuItem:{
    type:choose("菜单项类型","打开「项目操作」，中间一项可以是普通操作、可勾选的设置或只占一行的分隔线。",["item","checkbox","separator"],{
      template:'<s-dropdown-menu trigger-label="项目操作"><s-menu-item value="open" label="打开文件" /><s-menu-item ATTRS /><s-menu-item value="archive" label="归档" /></s-dropdown-menu>',
      attrs:{label:"'显示草稿'",defaultChecked:"true"},
    }),
    disabled:flag("禁用菜单项","在文件上点击右键。禁用「归档」时，仍然可以选择「打开」。",{
      template:'<s-context-menu trigger-label="项目周报.pdf"><s-menu-item value="open" label="打开" /><s-menu-item ATTRS /></s-context-menu>',attrs:{label:"'归档'"},hint:"",
    }),
    checked:c("受控勾选","打开菜单，点击后重新打开，比较菜单项的勾选标记。",false,true,{...checkMenu,model:true}),
    defaultChecked:flag("初始勾选","重新挂载后打开菜单，观察复选项的初始标记。",checkMenu),
    value:c("菜单项标识","点击同名菜单项，再比较父菜单收到的 key。","draft","editing",{template:'<s-menu v-model="picked"><s-menu-item ATTRS /></s-menu><output>{{ picked }}</output>',state:{picked:"undefined"}}),
    shortcut:c("操作快捷键说明","打开菜单，比较条目末端的按键提示。","⌘ S","Ctrl S"),
    active:flag("激活样式","比较菜单项的初始高亮。",{template:'<s-menu><s-menu-item ATTRS /><s-menu-item value="other" label="其他项目" /></s-menu>'}),
    content:c("导航面板内容","展开“我的草稿”，比较顶级导航项提供的面板内容。","项目说明","团队协作指南",{template:'<s-navigation-menu><s-menu-item ATTRS /></s-navigation-menu>'}),
  },
  SSubMenu:{
    value:c("子菜单键","展开分支后查看展开键数组，比较使用的标识。","project","workspace",{template:'<s-menu v-model:expanded-keys="expanded"><s-sub-menu ATTRS><s-menu-item value="draft" label="草稿" /></s-sub-menu></s-menu><output>{{ expanded }}</output>',state:{expanded:"[]"}}),
    content:c("自定义导航内容","展开“项目”，比较面板中的自定义文字。","项目说明","新版项目说明",{template:'<s-navigation-menu><s-sub-menu ATTRS /></s-navigation-menu>'}),
  },
  SMenubar:{...navigation,...modelCases("project","files","比较选中的顶级菜单。",{attrs:{options:JSON.stringify([{key:"project",label:"项目",children:[{key:"new",label:"新建"}]},{key:"files",label:"文件",children:[{key:"save",label:"保存"}]}])}})},
  SNavigationMenu:{...navigation,...modelCases("", "project","比较导航面板的当前值。"),
    disableClickTrigger:flag("禁止点击展开","用键盘聚焦“项目”后按 Enter，比较点击触发策略。可移开指针避免悬停同时打开。",{attrs:{disableHoverTrigger:"true"}}),
    disableHoverTrigger:flag("禁止悬停展开","将指针停在“项目”上，对比是否必须点击才能打开。"),
    disablePointerLeaveClose:flag("移出后保持面板","打开项目面板后，把指针移到导航区外。"),
    viewport:flag("独立内容视口","打开项目面板，比较内容是否挂在共享 viewport 中。"),
    indicator:flag("活动项指示器","打开导航项，观察触发器附近的额外指示标记。"),
  },
  SPagination:{
    page:c("控制当前页","从不同页开始点击上一页、下一页，观察绑定页码。",2,6,{model:true,attrs:{defaultPage:null}}),
    defaultPage:c("初始页码","比较首次高亮的页码，再点击其他页。",1,5),
    itemsPerPage:choose("每页条数","总共 100 条记录。改变每页条数，比较末页的页码。",[10,20,25,50],{attrs:{defaultPage:"2",showEdges:"true"}}),
    total:c("记录总数","每页十条，比较总数改变后出现的页码。",40,100,{attrs:{defaultPage:"2",showEdges:"true"}}),
    siblingCount:choose("当前页两侧的页码","当前为第 5 页，比较省略号之间保留多少相邻页码。",[0,1,2]),
    showEdges:flag("显示首尾页码","查看页码列表的两个边缘是否始终显示数字 1 和末页。"),
    clampPage:flag("页数缩减时校正页码","先定位到第 8 页，再减少总数，比较页码是否回到有效范围。",{template:'<div><s-button @click="total=20">把总数减至 20</s-button><s-pagination ATTRS v-model:page="pageNumber" :total="total" /><output>页码 {{ pageNumber }}</output></div>',state:{total:"100",pageNumber:"8"},attrs:{total:null,defaultPage:null}}),
    showFirstLast:flag("首末页操作","比较分页两端是否提供直接跳到第一页或最后一页的按钮。"),
  },
  SSidebar:{...modelCases("draft","files","展开项目后观察当前选中的导航链接。",{attrs:{defaultExpandedKeys:"['project']"}}),
    side:c("侧栏停靠边","在桌面宽度观察侧栏停靠在左边或右边。","left","right"),
    collapsible:c("折叠方式","使用侧栏触发器，比较缩为图标和滑出视图。","icon","offcanvas"),
    items:c("导航数据树","比较一个入口和带有子菜单的工作区。",entries.slice(1),entries),
    rail:flag("边缘切换区域","将指针移到侧栏边缘，比较是否有用于折叠和展开的 rail。"),
  },
  SSidebarMenuItem:{
    value:c("导航项标识","选择“我的草稿”后查看侧栏选中值。","draft","personal",{template:'<s-sidebar-provider class="sv:min-h-0"><s-sidebar v-model="picked" collapsible="none"><s-sidebar-menu-item ATTRS /></s-sidebar></s-sidebar-provider><output>{{ picked }}</output>',state:{picked:"undefined"}}),
    option:c("数据化菜单项","比较一个普通链接与带徽标、子项的导航节点。",{key:"draft",label:"草稿"},{key:"project",label:"项目",badge:"3",children:[{key:"team",label:"团队"}]},{attrs:{label:null,value:null}}),
    tooltip:c("折叠时提示","将侧栏收为图标，再悬停菜单项，比较提示文字。","我的草稿","仅自己可见的草稿",{template:'<s-sidebar-provider class="sv:min-h-0" :default-open="false"><s-sidebar collapsible="icon"><s-sidebar-menu-item ATTRS /></s-sidebar></s-sidebar-provider>',attrs:{icon:"h('span','✎')"}}),
    badge:c("菜单徽标","比较标题旁的待处理数量。","2","12"),
  },
  SSidebarProvider:{
    open:c("控制桌面侧栏","在桌面宽度切换侧栏，观察展开状态和绑定值。",true,false,{model:true}),
    defaultOpen:c("桌面初始展开","在桌面宽度重新挂载，对比图标栏与完整侧栏。",true,false),
    openMobile:c("控制手机侧栏","在手机宽度查看，使用触发器打开侧栏，再通过遮罩或 Escape 关闭。",false,true,{model:true}),
    defaultOpenMobile:c("手机初始展开","在手机宽度重新挂载，比较侧栏抽屉首次是否已打开。",false,true),
  },
  SStepper:{...modelCases(1,2,"比较当前高亮步骤。"),
    linear:flag("按顺序前进","尝试从第一步直接点击第三步，比较是否必须先完成中间步骤。"),
    announce:c("步骤播报","切换步骤，查看提供给读屏的步骤公告。",false,expr("中文播报","(step,total)=>'当前第 '+step+' 步，共 '+total+' 步'"),{observe:{selector:"[aria-live]",property:"textContent"}}),
    items:c("生成步骤","比较两步以及包含发布环节的三步流程。",[{step:1,label:"草稿"},{step:2,label:"审核"}],[{step:1,label:"草稿"},{step:2,label:"审核"},{step:3,label:"发布"}]),
  },
  SStepperItem:{
    step:c("步骤编号","选择目标步骤并查看父级收到的编号。",1,3,{template:'<s-stepper v-model="picked" :linear="false"><s-stepper-item ATTRS /><s-stepper-item :step="2" label="审核" /></s-stepper><output>{{ picked }}</output>',state:{picked:"2"}}),
    completed:flag("标记完成","当前停留在「草稿」。切换后观察第二步的完成状态，图标插槽会把已完成的序号换成勾号。",{attrs:{step:"2",title:"'审核'"},template:'<s-stepper :default-value="1" :linear="false"><s-stepper-item :step="1" label="草稿" /><s-stepper-item ATTRS><template #icon="{state,step}">{{ state === \'completed\' ? \'✓\' : step }}</template></s-stepper-item></s-stepper>'}),
    label:c("步骤标签","比较同一步骤显示的文字。","拟稿","草稿整理",{attrs:{title:null}}),
  },
  STabs:{...modelCases("draft","review","比较活动标签和对应面板。"),
    items:c("面板列表","比较标签数量，并切换到新增的面板。",[{value:"draft",label:"草稿",content:"设计稿"}],[{value:"draft",label:"草稿",content:"设计稿"},{value:"review",label:"审核",content:"待核对"}]),
    activationMode:c("键盘激活方式","聚焦草稿标签并按方向键。自动模式随焦点切换，手动模式还需按 Enter 或空格。","automatic","manual"),
  },
  STabPane:{value:c("面板标识","点击同一个面板标签，观察父级选中值。","draft","editing",{template:'<s-tabs v-model="picked"><s-tab-pane ATTRS /><s-tab-pane value="review" label="审核" content="评审稿" /></s-tabs><output>{{ picked }}</output>',state:{picked:"'review'"}})},
}
