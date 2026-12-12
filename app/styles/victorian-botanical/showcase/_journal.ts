function detail(name: string, zh: string, box: string, note: string, noteZh: string) {
  return { name, zh, box, note, noteZh };
}

const figures = [
  {
    name: "Plate III", zh: "图版三", box: "0 0 620 620",
    note: "The first flower opened towards the glass. I turned the pot a little to see the two buds behind it.",
    noteZh: "第一朵花朝着窗玻璃开了。我把花盆稍稍转过来，才看清它背后的两枚花苞。",
  },
  {
    name: "i. Flower", zh: "i. 花", box: "43 15 355 355",
    note: "A little pollen came away on the brush. Look past the rolled edge of the nearest petal to the cluster of golden anthers.",
    noteZh: "笔尖沾了一点花粉。越过近处卷起的花瓣边缘，可以看到一簇金黄色的花药。",
  },
  {
    name: "ii. Bud", zh: "ii. 花苞", box: "374 27 187 187",
    note: "The upper bud is still held tight at its base. I left a sliver of paper between the overlapping scales.",
    noteZh: "上方的花苞，基部还包得很紧。我在相叠的鳞片之间留了一线纸白。",
  },
  {
    name: "iii. Leaf", zh: "iii. 叶", box: "306 314 297 297",
    note: "The leaf felt smooth under my thumb until I ran it back from the tip. Each tiny tooth points forwards.",
    noteZh: "指腹顺着叶片滑过，只觉光滑。若从叶尖往回摸，便触到一排朝前的细齿。",
  },
];

function sheet(number: string, zh: string, note: string, noteZh: string) {
  return detail("Plate " + number, "图版" + zh, "0 0 620 620", note, noteZh);
}

export const plates = [
  {
    number: "I", latin: "Rosa × damascena", family: "Rosaceae", author: "Herrm.", common: "Damask rose", zh: "大马士革玫瑰",
    date: "19 June", dateZh: "六月十九日", place: "the walled garden", placeZh: "围墙花园", season: "Summer", seasonZh: "夏",
    note: "Compare the leaflets in pairs along the stalk. The one at the tip has no partner.",
    noteZh: "沿叶轴成对观察两侧小叶。顶端一片单生。",
    story: "I tied a length of thread below the largest bud. By breakfast the next morning it was the only rose on the wall in full scent.",
    storyZh: "我在最大的一枚花苞下系了一段线。第二天早餐时，墙边只有这一朵玫瑰吐露浓香。",
    study: 1,
    figures: [
      sheet("I", "一", "A fallen petal lay on the path before I found the flower. The whole cane was leaning over the bricks.", "还未见到花，先在路上拾到了一片花瓣。整枝玫瑰都探出了砖墙。"),
      detail("i. Flower", "i. 花", "34 12 355 355",
        "The outer petals lie almost flat. Near the heart each lip turns back on itself, leaving a narrow pocket of shade.",
        "外瓣几乎平展。花心处每片花瓣都向后反卷，留下一道窄窄的阴影。"),
      detail("ii. Bud", "ii. 花苞", "385 18 208 208",
        "The tips of the green sepals extend well beyond the seam where the pink first shows.",
        "粉红才从缝里透出，绿色的萼尖已伸到缝外很远。"),
      detail("iii. Leaf", "iii. 叶", "334 289 286 286",
        "Five small blades share this stalk. The lowest pair spreads almost at right angles to it.",
        "一根叶轴上有五片小叶，最下的一对与叶轴几乎垂直。"),
    ],
  },
  {
    number: "II", latin: "Polypodium vulgare", family: "Polypodiaceae", author: "L.", common: "Common polypody", zh: "普通水龙骨",
    date: "8 October", dateZh: "十月八日", place: "the north wall", placeZh: "北墙", season: "Autumn", seasonZh: "秋",
    note: "Turn the frond over. On a fertile one, round clusters of spore cases line the backs of the lobes.",
    noteZh: "翻看能育叶片的背面，圆形孢子囊群沿裂片排列。",
    story: "Rain darkened the mortar and made the fern look quite pale. I turned a blade towards the path and found two rows of ochre dots.",
    storyZh: "雨水浸黑了砖缝，衬得蕨叶分外浅淡。我将叶片翻向小径，看到了两排赭黄色的小点。",
    study: 2,
    figures: [
      sheet("II", "二", "The frond sprang straight out of a crack. It took two hands to hold it still against the wind.", "蕨叶从石缝中直伸出来，需要两手才能在风里扶稳。"),
      detail("i. Tip", "i. 叶尖", "370 25 179 179",
        "The long lobes give way to shorter teeth. The last division looks like the point of a little spear.",
        "长裂片渐渐缩短成齿，末端的一片像个小矛尖。"),
      detail("ii. Sori", "ii. 孢子囊群", "330 291 148 148",
        "Under the glass each dot breaks into a little heap of spore cases. A pale vein runs between the two ranks.",
        "镜下一点便是一小堆孢子囊，两列之间有一条浅色叶脉。"),
      detail("iii. Frond", "iii. 蕨叶", "52 220 330 330",
        "I followed a valley between two lobes. A ribbon of green still joins them at the rib.",
        "沿两裂片之间的凹处向里看，到叶轴边仍有一带绿色相连。"),
    ],
  },
  {
    number: "III", latin: "Camellia japonica", family: "Theaceae", author: "L.", common: "Japanese camellia", zh: "山茶",
    date: "12 March", dateZh: "三月十二日", place: "the glasshouse", placeZh: "温室", season: "Spring", seasonZh: "春",
    note: "Each leaf joins the twig on its own short stalk. Trace the small teeth along the margin in figure iii.",
    noteZh: "每片叶各有一根短叶柄。图 iii 可见叶缘细齿。",
    story: "The glass misted over soon after dawn. I drew the bud before opening the lights. By noon a second red seam had appeared between the scales.",
    storyZh: "天刚亮，窗上就蒙了一层雾。我趁开气窗前画下花苞。到正午时，鳞片间又露出了一线红。",
    study: 2,
    figures: figures,
  },
  {
    number: "IV", latin: "Iris × germanica", family: "Iridaceae", author: "L.", common: "Bearded iris", zh: "德国鸢尾",
    date: "28 May", dateZh: "五月二十八日", place: "the gravel walk", placeZh: "砾石小径", season: "Spring", seasonZh: "春",
    note: "Three inner segments stand upright. The three that bend down each carry a small beard.",
    noteZh: "内侧三枚花被片直立，外侧三枚下垂，各带一丛须毛。",
    story: "The camellia has dropped its last flower. Beyond the glass a violet iris has opened, with a yellow line just where the bees alight.",
    storyZh: "山茶的最后一朵花已经落了。窗外紫鸢尾刚开，蜜蜂落脚的地方恰好有一道黄线。",
    study: 1,
    figures: [
      sheet("IV", "四", "By the time I had sharpened the pencil a third fall had slipped free of the bud.", "铅笔刚削好，第三枚外花被片就从花苞中舒展开了。"),
      detail("i. Beard", "i. 须毛", "258 134 161 161",
        "A line of yellow hairs runs along the fall. Near the throat the hairs are so close that they hide the ground colour.",
        "外花被片上有一排黄色须毛，近花喉处密得遮住了底色。"),
      detail("ii. Bud", "ii. 花苞", "372 117 209 209",
        "The narrow green sheaths part at different heights. Between them one edge of the folded flower is already visible.",
        "两枚细长的绿苞片在不同高度分开，中间已露出折叠的花被片边缘。"),
      detail("iii. Blade", "iii. 叶片", "70 309 281 281",
        "One blade crosses the stalk like a sword. The fine lines keep to its length, without a single branch to the margin.",
        "一片叶像剑一样斜过花茎。细脉顺着叶片伸展，不向边缘分枝。"),
    ],
  },
  {
    number: "V", latin: "Helleborus niger", family: "Ranunculaceae", author: "L.", common: "Christmas rose", zh: "黑根铁筷子",
    date: "7 January", dateZh: "一月七日", place: "the hazel walk", placeZh: "榛林小径", season: "Winter", seasonZh: "冬",
    note: "The broad white parts are sepals. Look inside for the small tubular petals that hold the nectar.",
    noteZh: "白色宽片是萼片。往里看，细小的筒形花瓣里藏着花蜜。",
    story: "Yesterday the frost held the flower face down. The stem lifted in the afternoon thaw and I could draw the little cups within.",
    storyZh: "昨日霜重，花朵低垂。午后解冻，花茎抬了起来，我才得以画下里面的小杯。",
    study: 2,
    figures: [
      sheet("V", "五", "I knelt in the damp leaves to see the face of this winter flower. A bee had got there first.", "我跪在湿叶上想看清这朵冬花，一只蜜蜂已捷足先登。"),
      detail("i. Sepals", "i. 萼片", "31 18 368 368",
        "The five white sepals overlap like the leaves of a book. One has begun to turn green along the edge.",
        "五枚白萼片像书页般相叠，其中一片边缘已微微泛绿。"),
      detail("ii. Cups", "ii. 蜜腺", "126 121 188 188",
        "Between the stamens and the white sepals is a ring of little hollow petals. Each holds a bead of nectar.",
        "雄蕊与白色萼片之间围着一圈中空的小花瓣，每片都盛着一滴蜜。"),
      detail("iii. Leaf", "iii. 叶", "294 237 316 316",
        "Seven divisions spread from the head of one long stalk. Their teeth grow coarser towards the tips.",
        "长柄顶端分出七片，越到尖端，边缘的齿越明显。"),
    ],
  },
  {
    number: "VI", latin: "Magnolia grandiflora", family: "Magnoliaceae", author: "L.", common: "Southern magnolia", zh: "广玉兰",
    date: "23 July", dateZh: "七月二十三日", place: "the south terrace", placeZh: "南露台", season: "Summer", seasonZh: "夏",
    note: "Beneath the gloss of an older leaf there is often a coat of fine rust-coloured hairs.",
    noteZh: "成熟叶片的正面有光泽，背面则常有细密的锈色绒毛。",
    story: "The rose beds are bare again. Above the terrace a single magnolia scents the whole flight of steps, most strongly after rain.",
    storyZh: "玫瑰花畦又空了。露台上一朵广玉兰便能让整段台阶都带上香气，雨后尤其浓。",
    study: 3,
    figures: [
      sheet("VI", "六", "The branch was too heavy for the little jug. I laid it along the table, with the flower towards the light.", "小陶罐撑不住这根枝条。我把它横放在桌上，让花朵朝着光。"),
      detail("i. Cone", "i. 花轴", "199 107 204 204",
        "The carpels sit in a spiral on the raised centre. The lower ranks disappear behind the nearest tepal.",
        "心皮沿隆起的花轴螺旋排列，下面几层被近处的花被片遮住了。"),
      detail("ii. Tepal", "ii. 花被片", "23 60 273 273",
        "The outer segment bends out like the bowl of a spoon. Its thick rim casts a hairline shadow.",
        "外层花被片向外弯成匙状，厚实的边缘投下一道细影。"),
      detail("iii. Leaf", "iii. 叶", "298 303 302 302",
        "I turned this leaf over to draw the russet nap. The margin makes one clean curve, without the teeth of the camellia.",
        "我把叶子翻过来描下锈色的绒毛。叶缘平滑，没有山茶那样的细齿。"),
    ],
  },
];

export type Plant = (typeof plates)[number];

export const year = [4, 2, 3, 0, 5, 1];
