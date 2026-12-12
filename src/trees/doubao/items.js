import {stories} from './stories.js'

import {keepsakes} from './culture.js'
const item=(id,label,text,actions=['inspect'],extra={})=>({
  id,mesh:id,label,actions,inspect:{title:label,text},culture:'',...extra
})
export function catalogue(){
  const entries=[
    item('tree','圣诞树','红围巾的线头，勾住了一根松针。'),
    item('sofa','沙发','靠窗那个座位，坐下去会往左边陷。',['sit','inspect']),
    item('fire','壁炉','木头响了一声，袜尖跟着动了一下。',['warm','inspect']),
    item('window','窗','隔壁厨房的灯还亮着。'),
    item('tv','电视','这一班夜车还要再开两站。',['switch','inspect']),
    item('remote','遥控器','电池盖用一小截胶布粘着。',['switch','pickup','inspect']),
    item('drawer','抽屉','剪刀、麻绳，还有几张没用完的标签。',['open','inspect']),
    item('fridge','冰箱','门缝里透出一点凉意。',['open','inspect']),
    item('postcard','明信片','只写了一句话。明天见。'),
    item('calendar','十二月','有人把二十六日轻轻圈了两遍。'),
    item('receipt','小票','铅笔在背面写了个零比零。'),
    item('phone','旧手机','二月的照片，围巾的结打在另一边。',['pickup','inspect']),
    item('tin','茶叶罐','里面装着纽扣。',['pickup','inspect']),
    item('cat','壁炉边','她的胡须动了一下。'),
    item('pot','小奶锅','里面刚好还有一杯。',['heat','inspect']),
    item('sink','水槽','碗留到明早再洗吧。'),
    item('puzzle','拼图','还缺一片蓝色的天。'),
    item('bag','零食袋','袋底还有一点盐。',['pickup','inspect']),
    item('frame','湖边','那年湖水结冰，走到了平时去不了的地方。'),
    item('album','相片','同一个冬天的姿势，隔了十年。'),
    item('stocking','羊毛袜','摸起来像有一颗橘子。'),
    item('lamp','落地灯','旧灯罩的内侧印着一行小字。'),
    ...['热可可','牛奶','可乐','红酒','柠檬水'].map((name,i)=>item(
      ['cocoa','milk','cola','wine','lemon'][i],name,
      ['表面还有一圈没化开的棉花糖。','杯底是昨天留下的奶渍。','拉环已经开了。','玻璃上留着一枚淡淡的指印。','柠檬似乎放多了。'][i],
      ['drink','knock','inspect'],{liquid:[0x592511,0xfff5db,0x40190b,0x67172d,0xeabb51][i]})),
    ...['曲奇','姜饼','橘子','烤土豆','面包','苹果派'].map((name,i)=>item(
      ['cookie','ginger','orange','potato','bread','pie'][i],name,
      ['边缘烤得比中间脆。','有一点肉桂的气味。','剥开就知道甜不甜。','还带着一小片迷迭香。','手心里沾了一层面粉。','最后一角留给谁呢。'][i],
      ['eat','pickup','inspect'],{bites:2})),
    ...['Feilcia','Jo','Mia','Lin','Noel','Ana'].map((name,i)=>item('gift'+i,'礼物','标签上写着 '+name+'。',['pickup','inspect'],{name})),
    ...['靠垫','针织枕','瓷盘','餐盘','玻璃球','水晶球'].map((name,i)=>item(['pillow','cushion','plate','dish','bauble','glass'][i],name,
      ['翻一面还是凉的。','有一针织反了。','盘子上的花快磨没了。','明天还要用。','里面倒映着整间屋子。','捧在手心里，小心一点。'][i],['pickup','inspect'])),
    ...stories.map(([name,...pages],i)=>item('book'+(i+1),name,'扉页上写着，读完请放回原处。',['read','pickup','inspect'],{read:{pages}}))
  ]
  const items=Object.fromEntries(entries.map(entry=>[entry.id,entry]))
  for(const [id,[culture,label,text]] of Object.entries(keepsakes)){
    items[id]=item(id,label,text,items[id]?.actions,{culture})
  }
  return items
}
export const words={heat:'加热',pour:'倒',eat:'吃',drink:'喝',knock:'打翻',pickup:'拿起',inspect:'看看',read:'翻开',open:'打开',warm:'烤火',sit:'坐下',switch:'开关'}
