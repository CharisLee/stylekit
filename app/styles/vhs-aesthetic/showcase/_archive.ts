export const tapes = [
  { name: "Midnight Drive", zh: "午夜公路", stamp: "AUG 24 1989", stock: "T-160", mode: "SP", length: 8073, stripe: "#ff6697" },
  { name: "Summer '88", zh: "八八年之夏", stamp: "JUL 02 1988", stock: "T-120", mode: "SP", length: 6432, stripe: "#4de1e6" },
  { name: "Arcade Nite", zh: "街机之夜", stamp: "NOV 17 1987", stock: "T-60", mode: "SP", length: 3525, stripe: "#ffdb68" },
  { name: "Neon Rain", zh: "霓虹雨", stamp: "APR 08 1991", stock: "T-90", mode: "SP", length: 4928, stripe: "#85a6ff" },
  { name: "City Lights", zh: "城市灯火", stamp: "OCT 11 1993", stock: "T-120", mode: "EP", length: 11119, stripe: "#d5a5f8" },
  { name: "New Year '90", zh: "九零年元旦", stamp: "JAN 01 1990", stock: "T-120", mode: "SP", length: 7080, stripe: "#ff865c" },
];

export function stamp(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0")).join(":");
}

// Chapter starts are source seconds. Each entry doubles as a contact-print caption.
export const rolls = [
  {
    place: ["Route 1, southbound", "一号公路南段"],
    note: ["The camera rode on a folded towel on the dash. Each bend brings the sun back into the windshield. At the last junction, the driver switches off the headlights for a second.", "摄影机垫着一条叠好的毛巾，搁在仪表台上。每转过一个弯，太阳就又回到挡风玻璃里。最后一个路口，司机把车灯关了一秒。"],
    shots: [
      [0, "Vacancy", "尚有空房", "A motel arrow points back the way we came.", "汽车旅馆的箭头指向来路。"],
      [3219, "Coast road", "滨海路", "Count the poles until the wires dip into the bay.", "沿着电线杆数下去，直到电线垂入海湾。"],
      [4560, "Last pump", "末班加油站", "Only one pump is lit on the ocean side.", "临海那侧，只有一台加油机还亮着。"],
      [6854, "Tail lights", "尾灯", "The car ahead disappears into the cut between the hills.", "前车消失在山间的豁口。"],
    ],
  },
  {
    place: ["North pier", "北码头"],
    note: ["We took the long way to the beach so the wheel would be in frame. The original box has sand caught in the hinge and a child's drawing of the light at the point.", "为了把摩天轮拍进去，我们绕远路去了海滩。原带盒的铰链里还卡着沙粒，盒面上有孩子画的岬角灯塔。"],
    shots: [
      [0, "First ride", "第一班摩天轮", "Empty cars against a sky the colour of pool paint.", "空座舱背后，天空像泳池里的蓝漆。"],
      [960, "Tower seven", "七号瞭望台", "A red flag goes up before anyone gets in the water.", "还没人下水，红旗就升起来了。"],
      [3128, "The regatta", "帆船赛", "Two triangles of canvas break the horizon.", "两片三角帆切开了海平线。"],
      [5980, "The point", "岬角", "At the edge of the rocks, the lantern comes on early.", "礁石尽头，灯塔早早亮了灯。"],
    ],
  },
  {
    place: ["Pier amusement hall", "码头游戏厅"],
    note: ["A whole roll spent trying to film a high score. The screens came out in bands, so we turned the camera on the controls. The worn red button belonged to player two.", "一整盘带都在试着拍下最高分。屏幕上全是横纹，镜头只好对准操作台。磨掉漆的红按钮属于二号玩家。"],
    shots: [
      [0, "Open late", "深夜营业", "The tubes above the door cast pink light on the pier.", "门头的灯管把码头映成粉色。"],
      [671, "Token row", "投币区", "Three cabinets, one coin between us.", "三台机器，我们一共只有一枚币。"],
      [1440, "Player two", "二号玩家", "The stick leans a little to the right at rest.", "松开手，摇杆依然微微偏向右边。"],
      [3291, "No credit", "代币用尽", "Hold on the last screen until the lights go out.", "最后一屏，一直拍到熄灯。"],
    ],
  },
  {
    place: ["Station forecourt", "车站广场"],
    note: ["Shot from under the ticket office awning during a two-hour delay. A crease in the sleeve marks the spot where a timetable was folded inside. The train left without us.", "晚点两小时，我们就在售票处的雨篷下拍了这段。封套的折痕里原来夹着一张时刻表。车开走了，我们还在拍。"],
    shots: [
      [0, "Local line", "区间车", "Each lit window is a little room on the move.", "亮着的车窗像一间间移动的小屋。"],
      [1250, "Shelter", "避雨", "Someone left an open umbrella beside the tracks.", "有人把撑开的伞留在铁轨边。"],
      [2442, "All night", "通宵餐厅", "Coffee, a window seat and the last bus home.", "咖啡，靠窗的座位，还有回家的末班车。"],
      [4140, "Crossing", "路口", "The walk home starts at a red light.", "走回家的路，从一盏红灯开始。"],
    ],
  },
  {
    place: ["East harbour", "东港"],
    note: ["The only extended-play tape in the box. Three hours of lights coming on in the financial district, interrupted by a trip across the water to see them from the other side.", "箱里唯一一盘长时录像带。三个多小时，拍金融街的灯一盏盏亮起。中途坐船过了一次海，换到对岸继续拍。"],
    shots: [
      [0, "Office hours", "办公楼", "One floor stays bright after all the others go dark.", "别的楼层都暗下去，唯独有一层一直亮着。"],
      [2800, "East span", "东桥", "The suspension cables trace two long loops over the water.", "悬索在水上划出两道长弧。"],
      [5060, "On the roof", "楼顶", "From here the dishes look like flowers turned to the moon.", "从这里看，天线像朝月亮开的花。"],
      [9900, "Night ferry", "夜渡", "A white boat cuts the reflections in two.", "白船将倒影一分为二。"],
    ],
  },
  {
    place: ["South breakwater", "南防波堤"],
    note: ["The first minutes of a new decade, then a hard cut to dawn. Nobody remembers who took the camera home. A paper star was taped over the record tab.", "新十年的头几分钟，紧接着一个硬切，天就亮了。谁也不记得是谁把摄影机带回家的。防录孔上贴着一颗纸星星。"],
    shots: [
      [0, "After twelve", "十二点过后", "The station clock runs a minute fast.", "车站的钟快了一分钟。"],
      [128, "Golden hour", "金色焰火", "Every boat in the harbour catches the same shower of sparks.", "满港的船都映着同一场焰火。"],
      [2640, "New decade", "新十年", "Two painted numbers hang above an empty dance floor.", "空舞池上方悬着两个涂了漆的数字。"],
      [6018, "First light", "第一缕光", "The sun comes up behind the last of the paper stars.", "最后一颗纸星星背后，太阳升起来了。"],
    ],
  },
] as const;

export function chapter(tape: number, time: number) {
  const shots = rolls[tape].shots;
  const next = shots.findIndex(([start]) => start > time);
  return (next < 0 ? shots.length : next) - 1;
}

export type Cue = { tape: number; name: string; start: number; end: number };
export type Transport = {
  index: number;
  position: number;
  playing: boolean;
  review?: { slot: number; sequence: boolean };
};

export function atCue(cues: Cue[], slot: number, sequence: boolean): Transport {
  const { tape, start } = cues[slot];
  return { index: tape, position: start, playing: true, review: { slot, sequence } };
}

export function advance(state: Transport, cues: Cue[]): Transport {
  if (!state.playing) return state;
  const { index, position, review } = state;
  const end = review ? cues[review.slot].end : tapes[index].length;
  if (position + 1 < end) return { ...state, position: position + 1 };
  if (review?.sequence && review.slot + 1 < cues.length) return atCue(cues, review.slot + 1, true);
  return { ...state, position: end, playing: false };
}

export function parseTime(value: string) {
  if (!/^\d\d:[0-5]\d:[0-5]\d$/.test(value)) return NaN;
  return value.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
}

export function validCue(cue: Cue) {
  return Number.isInteger(cue.tape) && !!tapes[cue.tape] &&
    typeof cue.name === "string" && !!cue.name.trim() && cue.name.length <= 36 &&
    Number.isInteger(cue.start) && Number.isInteger(cue.end) &&
    cue.start >= 0 && cue.start < cue.end && cue.end <= tapes[cue.tape].length;
}
