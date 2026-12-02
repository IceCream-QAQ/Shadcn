import { compare as c, expr, flag, type Recipes } from "./schema"
import { crosshairPlot } from "./scenes"

const track = { forceShowAt: null }
const pointer = { attrs: track }
const stacked = { attrs: { y: null, yStacked: "[d=>d.count/2, d=>d.count/4]" } }
const guide = '<s-chart-crosshair ATTRS />'
const radius = { circleRadius: "8" }
const target = 'import { Crosshair } from "@unovis/ts/components/crosshair"'
const scale = 'import { Scale } from "@unovis/ts/types/scale"'
const notify = (detail: string) => "(x, row, i, event) => event?.target.dispatchEvent(new CustomEvent('point', {bubbles:true, detail:" + detail + "}))"

export const crosshairRecipes: Recipes = {
  x: c("横坐标取值", "十字线固定在第 2 天。将数据点统一平移半天，比较参考线吸附到的位置。",
    expr("原始日序","row=>row.day"),expr("平移半天","row=>row.day+0.5")),
  y: c("圆点纵坐标", "比较第 2 天的原始访问量和折半后的高度。", expr("访问量","row=>row.count"),expr("访问量的一半","row=>row.count/2")),
  color: c("圆点填色","十字线上同一个圆点分别使用蓝色和橙色。","#3978be","#c15a34"),
  strokeColor: c("圆点描边颜色","对比圆点外圈的描边色，线宽固定为 4 像素。","#315589","#b86230",{attrs:{strokeWidth:"4"}}),
  strokeWidth: c("圆点描边宽度","比较同一个圆点的细边和粗边。",1,5,{attrs:{strokeColor:"'#384a62'"}}),
  circleRadius: c("圆点半径","比较第 2 天数据点的标记大小，单位为像素。",3,10),
  showHorizontalLine: flag("水平参考线","比较只显示竖线和同时标出数值高度的十字线。"),
  yStacked: c("堆叠数值的定位","对比按一个数值定位与按两个分量累加定位的标记。",expr("单层","[d=>d.count/2]"),expr("两层","[d=>d.count/2,d=>d.count/4]"),{attrs:{y:null}}),
  baseline: c("堆叠起点","保持两层数据相同，对比从 0 或 4 起算的圆点高度。",0,4,stacked),
  template: c("十字线提示内容","依次悬停柱条，比较只显示访问量与同时显示日期的提示。",
    expr("访问量","d=>d ? d.count+' 人' : ''"),expr("带日期","d=>d ? '第 '+d.day+' 天，访问 '+d.count+' 人' : ''"),pointer),
  tooltip: c("指定提示实例","点击连接后悬停图表。比较容器自带的提示层和使用蓝色虚线轮廓的自定义提示层。",
    expr("内置提示","false"),expr("自定义提示","true"),{binding:"setting ? $refs.tip.component : undefined", attrs:{...track,template:"d=>d ? '访问 '+d.count+' 人' : ''"},
      template:'<s-chart-tooltip ref="tip" class-name="prop-example-outline" :container="mountPoint" /><s-button @click="connected=true">连接提示</s-button>' + crosshairPlot('<s-chart-crosshair v-if="connected" ATTRS />'),
      state:{connected:"false"},locals:{mountPoint:"document.body"}}),
  hideWhenFarFromPointer: flag("远离数据点时隐藏","在两根柱条之间缓慢移动鼠标。开启后距最近数据点超过 10 像素时参考线隐藏。",{attrs:{...track,hideWhenFarFromPointerDistance:"10"}}),
  hideWhenFarFromPointerDistance: c("隐藏距离","在两根柱条之间移动鼠标，比较参考线在距数据点多少像素时消失。",5,80,{attrs:{...track,hideWhenFarFromPointer:"true"}}),
  snapToData: flag("吸附到数据点","沿着横轴移动鼠标，比较线条连续跟随与逐点跳转。",pointer),
  snapMode: c("最近点的判断方式","在图表上方和下方移动鼠标。x 只比较横向距离，xy 按屏幕上的二维距离选择数据点。","x","xy",pointer),
  getCircles: c("自定义圆点","关闭吸附后悬停图表，比较由回调返回一个或两个参考点。回调用纵轴比例尺把数值换算成像素。",
    expr("一个参考点","(x,data,y)=>[{y:y(8),color:'#3978be'}]"),expr("两个参考点","(x,data,y)=>[{y:y(8),color:'#3978be'},{y:y(16),color:'#c15a34'}]"),{attrs:{...track,snapToData:"false"}}),
  onCrosshairMove: c("读取指针命中的数据","移到柱条上，比较回调报告的日期或行序号。移出图表会清空读数。",
    expr("日期",notify("row ? '第 '+row.day+' 天' : ''")),expr("行序号",notify("i == null ? '' : '索引 '+i")),
    {attrs:track,template:'<div @point="report=$event.detail">' + crosshairPlot(guide) + '<output>{{ report }}</output></div>',state:{report:"''"}}),
  forceShowAt: c("固定十字线位置","无需移动鼠标，比较十字线停在第 1 天与第 3 天的位置。",1,3),
  skipRangeCheck: flag("跳过绘图区范围判断","从柱条移向图表的边缘。开启后，来自同一图表容器的指针事件可以绕过横纵轴范围判断；离开容器仍会隐藏。",{attrs:{...track,hideWhenFarFromPointer:"false"}}),
  visibilityThreshold: c("提示所需的可视比例","保持指针在图上，并在预览区内滚动，直到只露出部分图表。比较允许提示显示所需的图表可见面积比例。",0,0.9,{
    attrs:{...track,template:"d=>d ? d.count+' 人' : ''"},template:'<div style="width:100%;padding-block:8rem">'+crosshairPlot(guide)+'</div>'}),
  id: c("数据标识函数","这是 XY 组件继承的标识接口。十字线按圆点位置和横坐标选择数据，修改记录标识不会重排柱条。",
    expr("日序","d=>String(d.day)"),expr("带前缀","d=>'day-'+d.day")),
  colorKeys: c("系列颜色键","两条纵轴取值器按顺序读取颜色键。交换键，比较高低两个圆点的填色。",["visits","previous"],["previous","visits"],{
    attrs:{y:"[d=>d.count,d=>d.count/2]",color:"(d,i,series)=>series==='visits' ? '#3978be' : '#c15a34'"}}),
  xScale: c("自定义横轴映射","比较沿用图表的横轴与手动提供的数据域、像素范围。观察固定圆点的水平位置。",undefined,
    expr("固定像素范围","Scale.scaleLinear().domain([1,3]).range([0,120])"),{imports:[scale]}),
  yScale: c("自定义纵轴映射","比较沿用容器的纵轴与手动将 0 到 30 映射到 80 至 0 像素产生的圆点高度。",undefined,
    expr("固定像素范围","Scale.scaleLinear().domain([0,30]).range([80,0])"),{imports:[scale]}),
  excludeFromDomainCalculation: flag("参与数据域计算","XY 容器用绘图组件计算数据域。此例的柱状图提供范围，切换十字线继承的这个标记时柱条刻度相同。"),
  duration: c("数据点过渡时间","在各柱之间移动指针，比较圆点立即到位与平滑移动的速度。",0,650,pointer),
  events: c("图形事件","点击固定圆点，比较注册回调前后的点击计数。示例显式允许圆点接收指针事件。",
    expr("无监听","{}"),expr("记录点击","{[Crosshair.selectors.circle]:{click:(d,event)=>event.target.dispatchEvent(new Event('point',{bubbles:true}))}}"),{
      imports:[target],attrs:{...radius,attributes:"circleAttrs"},locals:{circleAttrs:"{[Crosshair.selectors.circle]:{style:'pointer-events:all;cursor:pointer'}}"},
      template:'<div @point="hits++">'+crosshairPlot(guide)+'<output>点击 {{ hits }} 次</output></div>' ,state:{hits:"0"}}),
  attributes: c("圆点的 SVG 属性","读取真实 SVG 圆点上的数据标记。",expr("访问量标记","{[Crosshair.selectors.circle]:{'data-series':'visits'}}"),
    expr("历史值标记","{[Crosshair.selectors.circle]:{'data-series':'previous'}}"),{imports:[target],observe:{selector:"svg circle[data-series]",attribute:"data-series"}}),
  data: c("十字线数据来源","比较给十字线传入不同数组后的提示。嵌在此 XY 容器内时，它优先使用容器的三天记录。悬停可读取实际数据。",
    [],[{day:2,count:100}],{attrs:{...track,template:"d=>d ? '图中记录：'+d.count : ''"}}),
}
