// Impressions use the existing Camellia plate's 620-unit square. Each drawing
// is cut once; the index, lens and specimen slips pull from the same blocks.
import type { Plant } from "./_journal";

const paper = "#faf5ef";
const green = "#2d4a2d";
const wine = "#6b3a3a";
const gold = "#8b6914";

function cuts(count: number, stroke: (i: number) => string) {
  return <path fill="none" strokeWidth=".72" d={Array.from({ length: count }, (_, i) => stroke(i)).join("")} />;
}

function impressions(id: string, transforms: string[]) {
  return transforms.map((transform) => <use key={transform} href={"#flora-" + id} transform={transform} />);
}

// Uneven teeth cut towards the tip; the same block is pulled at a narrower
// width for the long divisions of the Christmas rose.
function Leaflet() {
  const edge = (side: number) => Array.from({ length: 18 }, (_, step) => {
    const i = side < 0 ? step : 17 - step;
    const x = 10 * i;
    const y = side * Math.round(Math.sin(Math.PI * i / 18) * (51 - i + (i % 3)));
    const tooth = "L" + (x + 7) + " " + (y + side * 6);
    const notch = "L" + (x + 3) + " " + y;
    return side < 0 ? notch + tooth : tooth + notch;
  }).join("");
  return (
    <g id="flora-leaflet">
      <path d={"M0 0" + edge(-1) + "L187 0" + edge(1) + "Z"} />
      <path d="M-15 1Q83 -4 183 0Q66 -1 -15 4Z" />
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(1 " + side + ")"} fill="none">
          {cuts(14, (i) => {
            const x = 20 + i * 10;
            const y = Math.round(Math.sin(Math.PI * x / 180) * (50 - x / 10));
            return "M" + Math.max(3, x - 36) + " 1Q" + (x - 10) + " 11 " + x + " " + y;
          })}
          {cuts(side === 1 ? 51 : 24, (i) => {
            const x = i * (side === 1 ? 3 : 6) + 14;
            const y = Math.round(Math.sin(Math.PI * x / 180) * (41 - x / 10 - i % 4));
            return "M" + Math.max(4, x - 32) + " 2q17 7 " + Math.min(32, x - 4) + " " + y;
          })}
        </g>
      ))}
    </g>
  );
}

function Rose() {
  return (
    <g id="flora-I">
      <path d="M393 598Q370 532 350 505L347 488Q323 416 284 373L285 360L203 215L219 224Q250 297 286 348L304 379Q351 457 358 490L366 511L404 593Z" />
      <path fill="none" d="M399 594L361 514M356 506Q327 421 291 374M292 381L341 471M345 486L350 488M276 347L259 310" />
      <path d="M344 466Q358 464 370 476Q349 473 351 486ZM306 421Q301 439 285 441Q298 434 297 406ZM387 558Q391 564 378 579Q381 560 374 547Z" />
      <path d="M282 358Q402 325 462 175L468 172Q423 308 284 366ZM348 492Q442 438 477 391L479 394Q435 455 353 499ZM308 415Q227 431 145 386L147 382Q251 423 306 409Z" />
      {impressions("leaflet", [
        "translate(387 294) rotate(-86) scale(.59 .64)", "translate(398 283) rotate(-10) scale(.75 .73)",
        "translate(420 263) rotate(-26) scale(.95 .98)", "translate(215 409) rotate(-117) scale(.53 .67)",
        "translate(210 416) rotate(136) scale(.74 .8)", "translate(155 389) rotate(-157) scale(.73 .74)",
        "translate(408 454) rotate(67) scale(.62 .71)", "translate(411 448) rotate(-85) scale(.51 .67)",
        "translate(446 427) rotate(24) scale(.77 .81)", "translate(443 419) rotate(-67) scale(.56 .64)",
        "translate(480 392) rotate(-20) scale(.63 .71)",
      ])}
      <g transform="translate(460 188) rotate(19)">
        <path d="M1 3Q-21 -10 -18 -36L21 -39Q23 -9 1 3Z" />
        <path stroke={wine} d="M-14 -33C-57 -86 -26 -121 -3 -129L10 -135L12 -124C61 -116 35 -54 11 -31Z" />
        <path fill="none" stroke={wine} d="M-29 -76Q-14 -120 13 -122Q-3 -109 -4 -87M-24 -92Q0 -70 33 -99Q13 -69 12 -49M-21 -95L-10 -106M-23 -91L-8 -111M10 -93L22 -115M14 -95L27 -111M-7 -62L13 -79" />
        <path d="M0 -33Q-53 -31 -67 -93L-45 -68L-43 -82L-32 -62L-35 -117Q-26 -72 0 -53Q14 -65 26 -92L23 -61L56 -86L52 -70L73 -80Q35 -37 0 -33Z" />
        {cuts(7, i => "M0 -35Q" + (-38 + i * 7) + " -59 -33 -91M4 -35Q24 -51 " + (31 + i * 3) + " -62")}
      </g>
      <g transform="translate(212 187) rotate(-13)" stroke={wine}>
        {impressions("damask", ["rotate(2) scale(1.12 1.15)", "rotate(76) scale(1.26 1.12)", "rotate(152) scale(1.1 .98)", "rotate(215) scale(1.12 1.04)", "rotate(287) scale(1.2 1.22)"])}
        {impressions("roll", ["rotate(-36) scale(1 1.11)", "rotate(39)", "rotate(123) scale(1.22 .96)", "rotate(202) scale(.98 1.12)", "rotate(279) scale(1.07 1.04)"])}
        {impressions("damask", ["rotate(10) scale(.68 .53)", "rotate(113) scale(.7 .62)", "rotate(208) scale(.67 .71)", "rotate(290) scale(.65 .57)"])}
        {impressions("roll", ["rotate(-14) scale(.55 .5)", "rotate(74) scale(.51 .62)", "rotate(172) scale(.66 .51)", "rotate(260) scale(.5 .45)"])}
        <path d="M-14 19C-46 2 -25 -35 2 -25C13 -40 42 -6 17 18Q-8 44 -23 12Q31 3 15 -16Q-26 -24 -8 3Q-7 -15 7 -9Q4 10 -14 19Z" />
        <path fill="none" d="M-17 15Q-35 -10 -5 -23M-17 8Q-28 -11 -1 -20M24 7Q40 -8 6 -23M-19 18Q6 30 28 -6M-15 21Q8 33 23 5" />
      </g>
    </g>
  );
}

function RoseFolds() {
  return (
    <>
      <g id="flora-damask">
        <path d="M0 13C-40 -18 -102 -18 -91 -91Q-86 -113 -66 -107Q-63 -129 -26 -118C-12 -146 35 -103 53 -119C77 -120 99 -72 76 -50Q28 -27 0 13Z" />
        <path fill="none" d="M-91 -83Q-88 -112 -53 -94Q-61 -118 -28 -112C-5 -106 -12 -131 16 -116M-59 -93Q-15 -75 21 -99Q51 -119 69 -108M52 -90Q71 -103 84 -76" />
        {cuts(33, i => "M" + (i - 16) + " -4Q" + (i * 4 - 60) + " -36 " + (i * 5 - 80) + " " + (-87 + i % 6 * 6))}
      </g>
      <g id="flora-roll">
        <path d="M-9 9C-44 2 -98 -37 -73 -71Q-56 -103 -18 -85Q20 -72 42 -96C83 -102 98 -45 62 -38Q21 -27 -9 9Z" />
        <path d="M-75 -67C-44 -83 -21 -39 31 -70Q68 -95 80 -66Q55 -76 36 -56Q6 -33 -49 -54Q-72 -60 -75 -67Z" />
        {cuts(28, i => "M" + (i * 3 - 50) + " -57q" + (i - 9) + " -11 " + (i * 2 - 12) + " " + (-15 - i % 4 * 4) + "M-3 3Q" + (i * 4 - 57) + " -35 " + (i * 5 - 68) + " -47")}
      </g>
    </>
  );
}

function Fern() {
  // A fertile blade, seen from below. Upper lobes shorten into a single apex.
  return (
    <>
      <g id="flora-lobe">
        <path d="M-4 -23C41 -18 53 -37 101 -38Q121 -43 142 -42C169 -48 179 -27 154 -20Q114 -9 79 -6C43 -3 16 3 -4 20" />
        <path fill="none" d="M0 3Q73 -26 164 -32M0 0Q73 -27 155 -32" />
        {cuts(18, i => "M" + (i * 8) + " " + (2 - i * 3 + Math.round(i * i / 15)) + "q7 -11 19 -18m-15 19q10 10 19 5")}
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={"translate(" + (17 + i * 17) + " " + (-5 - i * 5 + i * i * .25) + ")"}>
            <use href="#flora-sorus" y="-7" />
            <use href="#flora-sorus" y="7" x="6" />
          </g>
        ))}
      </g>
      <g id="flora-sorus" stroke={gold}>
        <path d="M-3 0Q-4 -4 -1 -3Q3 -5 4 -1Q5 3 1 3Q-3 5 -3 0ZM0 0l1 1m-2 0v-2m3 -2v1" />
      </g>
      <g id="flora-II" transform="translate(218 560) rotate(23)">
        {Array.from({ length: 11 }, (_, i) => {
          const size = 1.19 - i * i / 114;
          return (
            <g key={i} transform={"translate(" + (i * 2) + " " + (-135 - 35 * i) + ")"}>
              <use href="#flora-lobe" transform={"rotate(" + (-i * 3) + ") scale(" + size + " 1)"} />
              <use href="#flora-lobe" transform={"translate(0 -10) scale(-1 1) rotate(" + (-i * 3 - 9) + ") scale(" + size + " 1)"} />
            </g>
          );
        })}
        <path d="M19 -490C2 -528 26 -543 36 -572C58 -541 31 -505 19 -490Z" />
        <path d="M-4 39L-5 -136Q8 -356 21 -506L34 -553L23 -505Q13 -355 5 -136L5 40Z" />
        <path d="M0 37L-2 -135L15 -380M23 -509L18 -524M28 -527L34 -534M1 -33L2 -130" fill="none" />
      </g>
    </>
  );
}

function Iris() {
  return (
    <>
      <g id="flora-standard">
        <path d="M0 8C-10 -78 -103 -91 -59 -145Q-69 -165 -43 -159Q-29 -192 -2 -168C34 -187 31 -153 55 -157Q41 -136 61 -134C81 -67 11 -81 0 8Z" />
        <path d="M-20 -67Q-51 -100 -38 -142Q-68 -122 -20 -67ZM26 -77Q59 -113 41 -137Q46 -112 26 -77Z" />
        {cuts(21, i => "M0 -5Q" + (i * 3 - 24) + " -98 " + (i * 5 - 52) + " " + (-147 + i % 5 * 6))}
      </g>
      <g id="flora-fall">
        <path d="M0 0C55 -53 117 -73 145 -23C210 -6 156 77 126 80Q130 51 103 63Q75 75 84 44C62 42 70 4 0 0Z" />
        <path d="M1 0Q124 -85 142 -8Q105 -46 1 0Z" />
        {cuts(22, i => "M30 -10Q" + (110 + i) + " " + (i * 3 - 57) + " " + (163 - i * 4) + " " + (10 + i * 4 - Math.round(i * i / 8) + (i % 3) * 7))}
        <g stroke={gold}>
          {cuts(36, i => "M" + (18 + i * 2) + " " + (-3 - i + Math.round(i * i / 39)) + "l" + (i % 5) + " -" + (4 + i % 8) + "l3 -2")}
        </g>
      </g>
      <g id="flora-IV">
        <path d="M266 584L265 208L284 213L285 581ZM279 420Q397 399 433 271L450 268Q421 400 279 442Z" />
        <path fill="none" d="M270 499L272 280M276 458L276 320M342 406Q420 348 434 298M273 414L292 412" />
        <path d="M257 596Q129 344 60 220Q190 344 295 595ZM289 594Q315 490 533 315Q428 427 332 592Z" />
        {cuts(9, i => "M" + (258 + i * 4) + " 588Q" + (161 + i * 6) + " 390 75 242M" + (295 + i * 4) + " 587Q" + (360 + i * 6) + " 490 504 343")}
        <g transform="translate(273 210)" stroke="#584356">
          {impressions("standard", ["rotate(-49) scale(.9 .95)", "rotate(53) scale(1 .86)", "rotate(7) scale(1.04 1.05)"])}
          {impressions("fall", ["scale(-1.1 1.04)", "rotate(-7) scale(1 .96)", "rotate(71) scale(.89 .8)"])}
        </g>
        <g transform="translate(430 310) rotate(25)">
          <path stroke="#584356" d="M1 0Q-57 -64 3 -164Q6 -146 21 -137Q60 -85 1 0Z" />
          {cuts(10, i => "M-5 -15Q" + (i * 9 - 29) + " -100 3 -153")}
          <path d="M0 5Q-51 -43 -33 -126L7 -26L39 -105Q46 -51 0 5Z" />
          {cuts(6, i => "M0 -7Q" + (-14 - i * 4) + " -48 -31 -110M4 -11Q" + (6 + i * 5) + " -41 37 -93")}
        </g>
      </g>
    </>
  );
}

function WinterRose() {
  return (
    <>
      <g id="flora-sepal">
        <path d="M0 6C-20 -27 -108 -59 -63 -131C-48 -158 -4 -160 19 -151C84 -152 94 -38 0 6Z" />
        <path fill="none" d="M-26 -92Q-64 -119 -27 -149M50 -134Q75 -81 27 -32M-19 -141Q-2 -148 10 -141" />
        {cuts(32, i => "M0 -7Q" + (i * 4 - 66) + " -65 " + (i * 3 - 48) + " " + (-134 + i % 5 * 13))}
      </g>
      <g id="flora-V">
        <path d="M243 585Q333 436 210 213L227 210Q353 448 257 590ZM313 591Q362 482 429 360L434 367Q389 454 329 594Z" />
        {cuts(5, i => "M" + (245 + 2 * i) + " 585Q" + (332 + i * 4) + " 436 224 227M" + (313 + 3 * i) + " 588L424 374")}
        {impressions("leaflet", [
          "translate(422 358) rotate(-164) scale(1.21 .73)", "translate(425 350) rotate(-126) scale(1.03 .79)",
          "translate(426 340) rotate(-94) scale(1.22 .86)", "translate(432 347) rotate(-68) scale(1.43 .89)",
          "translate(434 355) rotate(-35) scale(.96 .8)", "translate(435 364) rotate(9) scale(.89 .77)",
          "translate(434 371) rotate(46) scale(.93 .74)",
        ])}
        <g transform="translate(220 215) rotate(-19)">
          {impressions("sepal", ["rotate(-1) scale(1.13 1.15)", "rotate(76) scale(1.15 .85)", "rotate(145) scale(1.11 .99)", "rotate(215) scale(1.18 .95)", "rotate(293) scale(1.21 1.09)"])}
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 22.5 + ") translate(0 -" + (44 + i % 4 * 2) + ")"}>
              <path d="M0 11Q-11 9 -10 -22Q2 -29 11 -21Q13 -8 0 11ZM-10 -22Q0 -15 10 -21M-7 -16L-3 1M-5 -15L-3 -5" />
            </g>
          ))}
          {Array.from({ length: 35 }, (_, i) => (
            <g stroke={gold} key={i} transform={"rotate(" + i * 137 + ") translate(0 -" + (25 + i % 7 * 4) + ")"}>
              <path d="M0 24L-2 1Q-7 -10 0 -11Q5 -11 3 -2L0 0ZM0 -3V-9" />
            </g>
          ))}
          <path d="M-12 18Q-20 -20 -25 -25Q-5 -14 -2 1L0 -29L8 0L24 -23Q19 19 0 23Z" />
        </g>
      </g>
    </>
  );
}

function Magnolia() {
  return (
    <>
      <g id="flora-laurel">
        <path d="M-17 1L0 -4C78 -121 221 -52 286 1C205 39 89 122 0 4Z" />
        {[-1, 1].map(side => (
          <g key={side} transform={"scale(1 " + side + ")"}>
            {cuts(14, i => "M" + (i * 15) + " 0q31 7 58 " + (57 - Math.round((i - 4) ** 2 / 2)))}
            {cuts(side < 0 ? 64 : 30, i => {
              const x = i * (side < 0 ? 3 : 6) + 6;
              return "M" + x + " 3q31 11 50 " + (42 - Math.round((x - 57) ** 2 / 490) - i % 6);
            })}
          </g>
        ))}
        <path d="M-13 0Q69 -6 285 1Q74 -1 -13 3Z" />
      </g>
      <g id="flora-tepal">
        <path d="M0 11C-83 -50 -85 -201 -22 -227C-8 -224 -2 -255 19 -217C112 -136 20 -63 0 11Z" />
        <path fill="none" d="M-43 -81Q-72 -145 -42 -198M15 -207Q79 -150 33 -81M-29 -219Q-12 -221 9 -231" />
        {cuts(31, i => "M0 -1Q" + (i * 5 - 86) + " -140 " + (i * 2 - 30) + " " + (-202 + i % 9 * 13))}
      </g>
      <g id="flora-VI">
        <path d="M212 594L224 561L220 555L275 424L272 403L289 261L310 286L291 418L240 563L227 594Z" />
        <path d="M214 589L234 551L280 422M227 566L274 451M236 559L282 434M276 410L292 416M281 403L289 335M229 540L244 545" fill="none" />
        {impressions("laurel", [
          "translate(276 387) rotate(191) scale(.9 1.1)", "translate(303 374) rotate(-28) scale(1.14 1.2)",
          "translate(257 499) rotate(164) scale(.8 .84)",
        ])}
        <g stroke={wine}>
          <use href="#flora-laurel" transform="translate(290 429) rotate(24) scale(1.12 1.05)" />
        </g>
        <g transform="translate(301 296)">
          {impressions("tepal", ["rotate(-62) scale(1.26 1.17)", "rotate(59) scale(1.12 1.31)", "rotate(-26) scale(1.1 1.16)", "rotate(16) scale(1.05 1.08)"])}
          <g stroke={gold}>
            <path d="M-27 -31Q-34 -137 1 -155Q39 -125 27 -28Z" />
            {Array.from({ length: 13 }, (_, i) => (
              <path key={i} transform={"translate(0 " + (-138 + i * 8) + ") scale(" + (.36 + i / 13) + " 1)"} d="M0 7Q-6 -12 -12 -7Q-12 -2 -8 2L-26 -10Q-30 -6 -21 6L-24 17Q0 33 26 11Q29 -3 25 -9L7 4Q16 -10 10 -9Z" />
            ))}
          </g>
          {impressions("tepal", ["rotate(-84) scale(1 .94)", "rotate(94) scale(.89 1.06)", "rotate(163) scale(1.6 .5)"])}
        </g>
      </g>
    </>
  );
}

export const blocks = (
  <svg aria-hidden="true" width="0" height="0" className="absolute">
    <defs>
      <Leaflet />
      <RoseFolds />
      <Rose />
      <Fern />
      <Iris />
      <WinterRose />
      <Magnolia />
    </defs>
  </svg>
);

function Impression({ number, whole }: { number: string; whole: boolean }) {
  if (number === "III") {
    return <use href={whole ? "/styles/victorian-botanical.svg#plate" : "/styles/victorian-botanical.svg#spray"} />;
  }
  return <use stroke={green} strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.5" fill={paper} href={"#flora-" + number} />;
}

const keys: Record<string, number[][]> = {
  I: [[40, 64], [559, 83], [569, 540]],
  II: [[504, 71], [466, 388], [78, 506]],
  IV: [[332, 256], [542, 184], [130, 483]],
  V: [[34, 103], [325, 255], [550, 503]],
  VI: [[344, 147], [61, 123], [546, 502]],
};

export function Print({ plant, figure = 0, keyed = false, zh }: {
  plant: Plant;
  figure?: number;
  keyed?: boolean;
  zh: boolean;
}) {
  const current = plant.figures[figure];
  const whole = keyed && !figure;
  const description = whole && plant.number === "III"
    ? (zh ? "一枝山茶，一朵重瓣花，两枚花苞，深色锯齿叶片。" : "Camellia branch with one open flower, two closed buds and serrated leaves.")
    : (zh ? plant.zh + "，" + current.zh : plant.common + ", " + current.name);
  return (
    <svg className="block aspect-square w-full overflow-hidden" viewBox={current.box} role="img" aria-label={description}>
      <Impression number={plant.number} whole={whole} />
      {whole && keys[plant.number]?.map(([x, y], i) => (
        <text key={x} x={x} y={y} fontSize="26" fontStyle="italic" fill={wine}>{"i".repeat(i + 1)}.</text>
      ))}
    </svg>
  );
}
