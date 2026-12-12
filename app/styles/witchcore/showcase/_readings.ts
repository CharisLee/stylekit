// Each observation has two lines so a margin mark survives a change of language.
export const observations = [
  ["The well has gone dark.", "A single cricket marks the rhythm of the rope.", "井口一片漆黑。", "只有一只蟋蟀在为井绳打着拍子。"],
  ["A sliver of light catches on the spindle.", "The first silk thread is almost invisible.", "一线月光缠住纺锤。", "第一根丝线细得几乎看不见。"],
  ["Someone has wound a little silk around the well crank.", "The handle turns without a sound.", "有人在井把上缠了点丝。", "摇起井把时，一点声响也没有。"],
  ["We lowered the bucket at dusk.", "It came up dry, with a pear blossom stuck to the bottom.", "天擦黑时，我们把桶放进井里。", "提上来时桶里没水，桶底粘着一朵梨花。"],
  ["A loose end runs from the bucket to the orchard gate.", "I can feel a small pulse in it.", "一根散线从木桶一直牵到果园门口。", "捏在手里，能觉出轻微的跳动。"],
  ["Three loops of silk have gathered on the latch.", "I slip one over my wrist and the gate swings in.", "门闩上绕了三圈丝线。", "我把一圈套上手腕，门就向里开了。"],
  ["An empty cocoon hangs from the first pear tree.", "Against my ear it sounds like a bucket filling.", "第一棵梨树上挂着一枚空茧。", "贴在耳边，像有水正往桶里流。"],
  ["Half the orchard lies in ink.", "The white moths keep to the other half.", "半座果园浸在墨中。", "白蛾只在另一半飞舞。"],
  ["One moth settles on the cuff of my coat.", "Its two eyespots blink out of time.", "一只蛾停在我大衣的袖口。", "翅上两枚眼斑，一前一后眨了眨。"],
  ["By midnight the moths have found the old path.", "Their wings brush the grass clean of dew.", "到了半夜，蛾群找到了旧路。", "翅膀拂过，草上的露水一滴也不剩。"],
  ["Fine gold gathers on the wings of the silk moth.", "By the well, jasmine opens one flower at a time.", "蚕蛾的翅上积起细金。", "井边的茉莉，一朵接一朵地开了。"],
  ["The open flowers face the well instead of the sky.", "A yellow dust rims the stones.", "花全朝着井口开，没有一朵朝天。", "井沿的石头镶了一圈黄粉。"],
  ["I dip a finger into the dust.", "A print of a moth’s wing comes away on my skin.", "我伸出一根手指蘸了蘸。", "指尖上印着半扇蛾翅。"],
  ["The bucket has begun to rise on its own.", "All along the rope, white wings open and close.", "木桶自己升了上来。", "整条井绳上，白色的翅膀一开一合。"],
  ["The well holds a second moon.", "A falling petal breaks it into rings.", "井里还住着一轮月。", "一片花瓣落下，把它分成许多圆环。"],
  ["In the bucket lies a small green pear.", "Its stem still joins a branch under the water.", "桶里躺着一只小青梨。", "梨梗还连着水下的一根枝条。"],
  ["The fruit grows heavier as I lift it.", "On the far wall a long shadow bends.", "梨子越提越沉。", "远墙上，一道长影慢慢弯了下去。"],
  ["On the far wall, the pear tree’s shadow has lost a branch.", "Look for it in the water.", "远墙上，梨树的影子少了一枝。", "不妨去水里找找。"],
  ["A silver leaf turns slowly in the well.", "Its veins make a map of the orchard paths.", "一片银叶在井里慢慢打转。", "叶脉画出了果园里的小路。"],
  ["I follow the shortest vein to a crumbling tower.", "The stair smells of cut pears.", "我沿最短的一条叶脉，走到一座残塔下。", "楼梯间有刚切开的梨子的气味。"],
  ["At the top step the thread pulls tight.", "One end disappears between two roof tiles.", "登上最后一级台阶，丝线绷紧了。", "一头消失在两片瓦之间。"],
  ["A pale seam divides the roof.", "Below it, the nightjar folds a wing.", "一道淡色的缝分开屋顶。", "屋檐下，夜鹰收起一只翅膀。"],
  ["A single feather slips between the tiles.", "It comes to rest on the back of my hand.", "一根羽毛从瓦缝间滑落。", "它轻轻停在我手背上。"],
  ["The quill has been cut to a point.", "A bead of well water gleams at its tip.", "羽管削成了笔尖。", "尖上亮着一滴井水。"],
  ["I draw the gate from memory.", "Before I finish the latch, the paper opens along the fold.", "我凭记忆画下园门。", "门闩还没画完，纸就沿折痕打开了。"],
  ["Beyond the fold the first pear tree is in bloom again.", "A bird sings from inside the empty cocoon.", "折痕那边，第一棵梨树又开花了。", "空茧里传出鸟鸣。"],
  ["I wind the thread back onto the spindle.", "With every turn the song drops one note.", "我把丝线重新绕回纺锤上。", "每绕一圈，歌声就低一个音。"],
  ["The last silver shaving slips behind the hill.", "A thread still trails from the spindle.", "最后一片银屑滑到山后。", "纺锤上还垂着一缕丝。"],
] as const;

export const days = observations.map((_, day) => day);
export const numerals = ["I", "II", "III", "IV"];
export const digits = (day: number) => String(day + 1).padStart(2, "0");
export const night = (day: number, zh: boolean) => zh ? `第 ${day + 1} 夜` : `Night ${digits(day)}`;

const phases = [
  ["New", "Moon", "新月"], ["Waxing", "Crescent", "蛾眉月"],
  ["First", "Quarter", "上弦月"], ["Waxing", "Gibbous", "盈凸月"],
  ["Full", "Moon", "满月"], ["Waning", "Gibbous", "亏凸月"],
  ["Last", "Quarter", "下弦月"], ["Waning", "Crescent", "残月"],
];

export function phaseOf(index: number) {
  return phases[Math.floor(index / 7) * 2 + (index % 7 ? 1 : 0)];
}

export function phaseName(index: number, zh: boolean) {
  const [first, second, name] = phaseOf(index);
  return zh ? name : `${first} ${second}`;
}

export const stations = [
  {
    name: ["The Spindle", "纺锤"],
    text: [
      "Find the two close stars at the hook. Follow the crooked thread down to the weight. The orchard keeper used to draw it longer each night, until the point touched the gate.",
      "找找钩子上紧挨着的两颗星，沿着弯曲的丝线往下看，直到锤头。守园人每夜都把纺锤画长一点，直到尖端触及园门。",
    ],
  },
  {
    name: ["The Silk Moth", "蚕蛾"],
    text: [
      "Two amber stars sit in the eyespots. Join them across the body and the line passes through the well below. That is where the keeper found the first scales of gold.",
      "两颗琥珀色的星嵌在眼斑里。将它们连起来，线穿过蛾身，正好落在下面的井口。守园人最早就是在那里找到金色鳞粉的。",
    ],
  },
  {
    name: ["The Pear Bough", "梨枝"],
    text: [
      "A fork of pale stars ends in a single heavy fruit. In the keeper’s copy this figure hangs upside down. She drew it leaning over the lip of the well.",
      "几颗淡白的星分成两杈，枝头坠着一只沉甸甸的梨。守园人那一册里的梨枝是倒过来的。她当时正俯身在井沿上作画。",
    ],
  },
  {
    name: ["The Nightjar", "夜鹰"],
    text: [
      "Trace the long wing back to the little star at the throat. A blot there once hid the whole beak. The keeper lifted it with the tip of a feather.",
      "沿着长翅往回，找到喉头的小星。曾有一滴墨渍把整个鸟喙都遮住了，守园人用一根羽毛的尖端将它吸去。",
    ],
  },
];

export const plates = [
  {
    numeral: "XVIII",
    name: ["The Moon", "月亮"],
    title: ["A borrowed light", "借来的光"],
    reading: [
      "The crescent hangs between two cypresses. In the pool below, its reflection is almost a circle. The engraver cut the water first and changed her mind about the sky.",
      "两株柏树之间悬着一弯月。下方池水里的倒影，却几乎是个整圆。刻版人先刻了水，刻到天空时又改了主意。",
    ],
    prompt: ["Which detail changed when you looked twice?", "再看一眼，哪处细节变了？"],
  },
  {
    numeral: "XVII",
    name: ["The Star", "星星"],
    title: ["Water for the road", "留给路上的水"],
    reading: [
      "Count the rays above the pitcher. Seven end in open air. The eighth reaches into the clay, so that even after the last drop falls, a thread of light stays in the vessel.",
      "数数水罐上方的星芒。七道消散在空中，第八道伸进陶土里。这样，最后一滴水落下后，罐里仍存着一线光。",
    ],
    prompt: ["What small thing would you carry into the next cycle?", "你愿意带哪件小东西走入下一个月轮？"],
  },
  {
    numeral: "XVI",
    name: ["The Tower", "高塔"],
    title: ["A view through stone", "石缝里的风景"],
    reading: [
      "Lightning has opened the watchtower from the crown to the upper window. Through the split, a strip of untouched sky is just wide enough for the nightjar to pass.",
      "一道闪电劈开了望塔，从塔顶直抵上层窗棂。裂缝里露出一线完好的夜空，刚够夜鹰穿过。",
    ],
    prompt: ["What would the garden look like without its walls?", "若撤去围墙，花园会是什么模样？"],
  },
];
