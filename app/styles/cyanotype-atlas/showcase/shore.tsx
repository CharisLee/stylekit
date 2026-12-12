import { useId, useState } from "react";
import styles from "./showcase.module.css";

// A section through a fictional collecting site, not a scale or a tide prediction.
const sites = [
  { x: 185, y: 278, title: "Low shore", zh: "低潮带", low: "Trace the fan at the pool’s edge. Small hollows hold seawater after the rest of the ledge drains.", lowZh: "退潮后，礁石凹处依然蓄着海水。沿着水边寻找扇状轮廓。", high: "Now below the surface. The spreading blades move together in the current.", highZh: "此时已在水下，扇状藻体随着水流一起摇曳。" },
  { x: 496, y: 218, title: "Rock shelf", zh: "岩架", low: "Broad ribbons lie flat on the slope. Look for matching bladders on either side of the midrib.", lowZh: "宽阔的带状藻体平铺在石坡上，寻找中肋两侧成对的气囊。", high: "The incoming water lifts the blades. The paired air pockets help them float.", highZh: "水面上升，藻体随之展开，成对的气囊帮助它浮起。" },
  { x: 953, y: 119, title: "Shaded wall", zh: "背阴石墙", low: "Above the wrack line, a fern unrolls from a crack where the stones hold moisture.", lowZh: "海藻堆积线以上，石缝间蓄着湿气，一片蕨叶在这里展开。", high: "Still out of reach of the tide. The leaflet outline stays visible against the pale masonry.", highZh: "海水仍够不到墙顶。浅色石墙衬出蕨叶两侧的轮廓。" },
];

export function Shore({ zh }: { zh: boolean }) {
  const hatch = useId();
  const [high, setHigh] = useState(false);
  return (
    <section id="shore" className="py-12 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 font-mono text-xs tracking-wider">{zh ? "虚构采集地 · 海岸剖面" : "Field section · An imagined shore"}</p>
          <h2 className={styles.chapter}>{zh ? "从潮池到石墙" : "The tide line"}</h2>
        </div>
        <div role="group" aria-label={zh ? "潮位" : "Tide level"} className="flex gap-1">
          <button className={styles.selector} aria-pressed={!high} onClick={() => setHigh(false)}>{zh ? "低潮" : "Low tide"}</button>
          <button className={styles.selector} aria-pressed={high} onClick={() => setHigh(true)}>{zh ? "高潮" : "High tide"}</button>
        </div>
      </div>
      <svg viewBox="0 0 1200 380" className="my-7 block w-full border-y border-[#083e78]" aria-hidden fill="none" stroke="#083e78">
        <defs>
          <pattern id={hatch} width="7" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 0V8M3 0V3" strokeWidth="1.5" />
          </pattern>
        </defs>
        <circle cx="326" cy="83" r="53" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${253-i*4} ${94+i*6}h${154+i*8}`} opacity=".65" />)}
        <path d="M0 165q57-39 129-26t118 33q84 24 166 5t193-55l79 31 51-45 40 23 68-41 97 38H0" strokeWidth="2" />
        <path d="M0 186c248 6 349-21 529-41s190-6 431-38M0 179q37-32 197 0t254 0" opacity=".5" />
        <path d="M62 67q25-7 35 10 8-16 33-20M161 79q8-5 18 3 5-10 17-8M414 49q15-3 22 7 2-11 19-16" strokeWidth="3" />
        <path d="M0 372l62-15 62-38 19-4 40 12 28-23 39-4 27 21 65-31 44 6 16-28 113-19 53 11 108-99 43-4 53-37 42 33 80 4 9 14 112-3 10-50 55-30 120-21v313H0Z" fill={`url(#${hatch})`} strokeWidth="3" />
        <g strokeWidth="3" fill="#f3f1de">
          <path d="m806 156 3-35 96 3 2 38-99-6Zm102 4 7-35h109v37Zm-58-38 4-36 89-5-3 38Zm91-42 69-3 15 42-82 3Z" />
          <path d="M393 259l13-29 53-15 57 17 6 16-100 25ZM1006 168l23-18 47 29-24 27-60-5Z" />
        </g>
        <g strokeWidth="4">
          {[-36, -18, 0, 28, 44].map((a) => <path key={a} transform={`rotate(${a} 1050 120)`} d="M1050 120Q1082 44 1128 40m-65 52 4-30m-2 28 30-5m-19-12 8-24m-6 22 30-3m-19-7 15-25m-10 20 24-1" />)}
        </g>
        <g className={styles.water} style={{ transform: high ? "translateY(-126px)" : "translateY(0)" }}>
          <path d="M0 300H815L660 360 580 520H0Z" fill="#a5d2e1" fillOpacity=".65" stroke="none" />
          {Array.from({ length: 32 }, (_, i) => <path key={i} d={`M0 ${300+i*7}q30 -6 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0`} strokeWidth={i ? 1 : 3} />)}
        </g>
        {sites.map(({ x, y }, i) => (
          <g key={x} transform={`translate(${x} ${y})`} fill="#082b55">
            <path d="M0-42V26" strokeWidth="3" />
            <circle cy="-55" r="27" />
            <text textAnchor="middle" y="-44" fontSize="32" fill="#f3f1de" stroke="none">{["I", "II", "III"][i]}</text>
          </g>
        ))}
      </svg>
      <div className="grid gap-7 md:grid-cols-3 md:gap-12" aria-live="polite">
        {sites.map((site, i) => <article key={site.title}>
          <h3 className="text-2xl"><i className="mr-3">{["I", "II", "III"][i]}.</i>{zh ? site.zh : site.title}</h3>
          <p className="mt-3 leading-relaxed">{high ? (zh ? site.highZh : site.high) : (zh ? site.lowZh : site.low)}</p>
        </article>)}
      </div>
    </section>
  );
}
