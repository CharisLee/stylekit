"use client";

import { useState } from "react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { PlatformCutaway, ExitPlan } from "./station-views";
import s from "./station.module.css";
import { useI18n } from "@/lib/i18n/context";

type Language = "zh" | "en";
type Name = Record<Language, string>;
type Code = "A" | "B" | "C";
type Turn = "left" | "ahead" | "right";
type Branch = {
  end: Name;
  via: Name;
  platform: number;
  turn: Turn;
  walk: number;
  first: number;
};
type Line = {
  code: Code;
  name: Name;
  color: string;
  y: number;
  junction: number;
  branches: [Branch, Branch];
};

type Train = { line: Line; branch: Branch; wait: number };

const lines: Line[] = [
  {
    code: "A", name: { en: "Pier", zh: "码头线" }, color: "#cf302b", y: 185, junction: 185,
    branches: [
      {
        end: { en: "West Hill", zh: "西岭" }, via: { en: "Orchard", zh: "果园" },
        platform: 1, turn: "left", walk: 2, first: 8,
      },
      {
        end: { en: "East Pier", zh: "东码头" }, via: { en: "Quay", zh: "滨岸" },
        platform: 2, turn: "right", walk: 3, first: 2,
      },
    ],
  },
  {
    code: "B", name: { en: "Harbour", zh: "海港线" }, color: "#155cca", y: 65, junction: 145,
    branches: [
      {
        end: { en: "Old Mill", zh: "老磨坊" }, via: { en: "Market", zh: "集市" },
        platform: 3, turn: "left", walk: 2, first: 4,
      },
      {
        end: { en: "Harbour", zh: "海港" }, via: { en: "Locks", zh: "船闸" },
        platform: 4, turn: "right", walk: 2, first: 10,
      },
    ],
  },
  {
    code: "C", name: { en: "Park", zh: "公园线" }, color: "#007555", y: 305, junction: 225,
    branches: [
      {
        end: { en: "Dunes", zh: "沙丘" }, via: { en: "Bay", zh: "海湾" },
        platform: 5, turn: "ahead", walk: 4, first: 12,
      },
      {
        end: { en: "Hill Park", zh: "山顶公园" }, via: { en: "Grove", zh: "树林" },
        platform: 6, turn: "ahead", walk: 3, first: 6,
      },
    ],
  },
];

const turns: Record<Turn, Name> = {
  left: { zh: "左转", en: "Turn left" },
  right: { zh: "右转", en: "Turn right" },
  ahead: { zh: "直行", en: "Straight ahead" },
};
const station = { zh: "潮汇站", en: "Tidecross" };
const interval = 12;
const start = 8 * 60 + 40;
const services = lines.flatMap((line) => line.branches.map((branch) => ({ line, branch })));

function clock(offset: number) {
  const time = start + offset;
  return [Math.floor(time / 60), time % 60].map((part) => String(part).padStart(2, "0")).join(":");
}

// A fixed reference clock makes walking margins comparable while exploring the map.
function minutesUntil(first: number, offset: number) {
  return (first - offset % interval + interval - 1) % interval + 1;
}

function walkMinutes(branch: Branch, lift: boolean) {
  return branch.walk + (lift ? 2 : 0);
}

function departuresAt(offset: number, filter: Code | null) {
  const rows: Train[] = [];
  for (const service of services) {
    if (filter && service.line.code !== filter) continue;
    const wait = minutesUntil(service.branch.first, offset);
    for (let cycle = 0; cycle < (filter ? 3 : 1); cycle++) {
      rows.push({ ...service, wait: wait + cycle * interval });
    }
  }
  return rows.sort((a, b) => a.wait - b.wait);
}

function Direction({ turn }: { turn: Turn }) {
  const angle = turn === "ahead" ? -90 : turn === "left" ? 180 : 0;
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className="size-12 shrink-0 sm:size-16">
      <g transform={`rotate(${angle} 32 32)`}>
        <path fill="currentColor" d="M2 27h41L27 11l7-7 28 28-28 28-7-7 16-16H2Z" />
      </g>
    </svg>
  );
}

function Badge({ line }: { line: Line }) {
  return (
    <span className="inline-grid size-8 shrink-0 place-items-center text-xl font-bold leading-none text-white sm:size-9" style={{ background: line.color }}>
      {line.code}
    </span>
  );
}

function Diagram({ lang, filter, train, choose }: {
  lang: Language; filter: Code | null; train: Train; choose: (code: Code, branch: Branch) => void;
}) {
  const zh = lang === "zh";
  return (
    <figure className="flex min-w-0 flex-col justify-between p-3 sm:p-6">
      <h2 className="text-2xl font-bold sm:text-3xl">{zh ? "换乘线路图" : "Interchange map"}</h2>
      <div className={s.map}>
        <svg
          viewBox="0 0 560 370" role="img"
          aria-label={zh ? `潮汇站，${train.line.code} 线开往${train.branch.end.zh}` : `Tidecross, line ${train.line.code} towards ${train.branch.end.en}`}
          fill="#101d32" fontSize="25" fontWeight="700" className="w-full"
        >
          {lines.map((line) => (
            <g key={line.code}>
              {line.branches.map((branch, side) => {
                const right = side === 1;
                const endX = right ? 514 : 46;
                const viaX = right ? 436 : 124;
                const active = branch === train.branch;
                const color = filter && filter !== line.code ? "#9099a4" : line.color;
                return (
                  <g key={branch.platform}>
                    <path
                      d={`M${endX} ${line.y}H${right ? 404 : 156}L${right ? 324 : 236} ${line.junction}H280`}
                      stroke={color} strokeWidth="12" strokeLinejoin="round" fill="none"
                    />
                    <circle cx={viaX} cy={line.y} r="10" fill="#f8f7ee" stroke="#101d32" strokeWidth="4" />
                    <text x={viaX} y={line.y + 43} textAnchor="middle">{branch.via[lang]}</text>
                    <text x={right ? 536 : 24} y={line.y - 34} textAnchor={right ? "end" : "start"}>{branch.end[lang]}</text>
                    <rect x={endX - 21} y={line.y - 21} width="42" height="42" fill={line.color} />
                    <text x={endX} y={line.y + 10} textAnchor="middle" fontSize="29" fill="white">{line.code}</text>
                    {active && (
                      <g>
                        <rect x={endX - 27} y={line.y - 27} width="54" height="54" fill="none" stroke="#101d32" strokeWidth="4" />
                        <path d="M-10 -14L6 0L-10 14" transform={`translate(${right ? 477 : 83} ${line.y}) scale(${right ? 1 : -1} 1)`} stroke="#101d32" strokeWidth="7" fill="none" />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          ))}
          <text x="280" y="61" fontSize="32" textAnchor="middle">{station[lang]}</text>
          <text x="280" y="91" textAnchor="middle">{zh ? "当前位置" : "You are here"}</text>
          <path d="M267 101H293L280 119Z" />
          <rect x="262" y="127" width="36" height="116" rx="18" fill="#f8f7ee" stroke="#101d32" strokeWidth="6" />
          {lines.map((line) => (
            <circle key={line.code} cx="280" cy={line.junction} fill={line.color} r={train.line === line ? 11 : 6} />
          ))}
        </svg>
        {services.map(({ line, branch }) => (
          <button
            key={branch.platform}
            type="button"
            aria-label={zh ? `${line.code} 线 · 前往${branch.end.zh}` : `Line ${line.code} · Find a train to ${branch.end.en}`}
            aria-pressed={train.branch === branch}
            onClick={() => choose(line.code, branch)}
            style={{ left: line.branches[0] === branch ? "8.2%" : "91.8%", top: line.y * 100 / 370 + "%" }}
          />
        ))}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t-2 border-[#101d32] pt-3 text-sm font-bold sm:text-base">
        <span className="flex items-center gap-2"><svg aria-hidden="true" width="18" height="18"><circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="3" /></svg>{zh ? "经停站" : "Stop"}</span>
        <span className="flex items-center gap-2"><svg aria-hidden="true" width="26" height="18"><rect x="2" y="2" width="22" height="14" rx="7" fill="none" stroke="currentColor" strokeWidth="3" /></svg>{zh ? "换乘站" : "Interchange"}</span>
        <span className="flex items-center gap-2"><svg aria-hidden="true" width="16" height="20"><path d="M3 2L12 10L3 18" fill="none" stroke="currentColor" strokeWidth="4" /></svg>{zh ? "列车方向" : "Train direction"}</span>
      </figcaption>
    </figure>
  );
}

function ArrivalBoard({ lang, rows, index, offset, pick }: {
  lang: Language;
  rows: Train[];
  index: number;
  offset: number;
  pick: (index: number) => void;
}) {
  const zh = lang === "zh";
  return (
    <section id="arrivals" className="min-w-0 bg-[#101d32] p-3 text-[#f8f7ee] sm:p-6">
      <h2 className="mb-3 text-2xl font-bold sm:text-3xl">{zh ? "即将到站" : "Arrivals"}</h2>
      <table className="w-full table-fixed text-left tabular-nums">
        <caption className="sr-only">{zh ? "选择班次查看步行方向" : "Choose a train for walking directions"}</caption>
        <thead className="text-sm text-[#f8f7ee] sm:text-base">
          <tr>
            <th scope="col" className="pb-2 pl-1">{zh ? "开往" : "Towards"}</th>
            <th scope="col" className="w-12 pb-2 text-center sm:w-20">{zh ? "站台" : <><span className="sm:hidden">Plat.</span><span className="hidden sm:inline">Platform</span></>}</th>
            <th scope="col" className="hidden w-20 pb-2 text-right sm:table-cell">{zh ? "时刻" : "Time"}</th>
            <th scope="col" className="w-14 pb-2 pr-2 text-right sm:w-16">{zh ? "分钟" : "min"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ branch, line, wait }, i) => {
            const time = clock(offset + wait);
            const label = zh
              ? `${line.code} 线，开往${branch.end.zh}，${branch.platform} 号站台，${time}，${wait} 分钟后到站`
              : `${line.code} to ${branch.end.en}, platform ${branch.platform}, ${time}, in ${wait} min`;
            return (
              <tr
                key={time}
                className={`relative border-t border-[#526178] text-lg font-bold hover:bg-[#253750] focus-within:outline-2 focus-within:-outline-offset-4 focus-within:outline-white sm:text-2xl ${i === index ? "outline-2 -outline-offset-2 outline-[#ffda39]" : ""}`}
              >
                <td className="py-1 pl-2">
                  <button
                    type="button" aria-label={label} aria-pressed={i === index}
                    className="flex min-h-12 items-center gap-2 text-left leading-tight after:absolute after:inset-0 sm:min-h-14 sm:gap-3"
                    onClick={() => pick(i)}
                  >
                    <Badge line={line} />
                    <span>{branch.end[lang]}<span className="block text-sm font-normal sm:hidden">{time}</span></span>
                  </button>
                </td>
                <td className="text-center">{branch.platform}</td>
                <td className="hidden text-right text-lg font-normal sm:table-cell">{time}</td>
                <td className="pr-2 text-right text-2xl text-[#ffda39] sm:text-3xl">{wait}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function WalkingSign({ lang, train, offset, lift }: { lang: Language; train: Train; offset: number; lift: boolean }) {
  const { branch, line, wait } = train;
  const zh = lang === "zh";
  const walk = walkMinutes(branch, lift);
  const margin = wait - walk;
  return (
    <section aria-live="polite" aria-atomic="true" id="platform" tabIndex={-1} className="scroll-mt-6 border-t-2 border-[#101d32]">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#ffda39] p-4 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-5">
          <Direction turn={branch.turn} />
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {zh ? `${branch.platform} 号站台` : `Platform ${branch.platform}`}
            </h2>
            <p className="font-bold sm:text-lg">{turns[branch.turn][lang]} · {zh ? `步行 ${walk} 分钟` : `${walk} min walk`}</p>
          </div>
        </div>
        <div className="text-lg font-bold sm:text-xl lg:text-right">
          <p>{clock(offset + wait)} · {line.code} · {branch.end[lang]}</p>
          <p className="text-base font-normal">
            {margin <= 0
              ? (zh ? `步行时间不足，建议乘坐 ${clock(offset + wait + interval)} 的下一班。` : `Allow more time. Take the ${clock(offset + wait + interval)} instead.`)
              : (zh ? `步行后还有 ${margin} 分钟。` : `${margin} min to spare after walking.`)}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 px-4 py-5 sm:px-6">
        <h3 className="font-bold">{zh ? "停靠顺序" : "Calling pattern"}</h3>
        <ol className="flex flex-wrap items-center gap-2 text-lg font-bold">
          {[station, branch.via, branch.end].map((stop, i) => (
            <li key={stop.en} className="flex items-center gap-2">
              {i > 0 && <svg aria-hidden="true" viewBox="0 0 40 16" width="36"><path d="M0 8H38M30 1L38 8L30 15" fill="none" stroke={line.color} strokeWidth="4" /></svg>}
              {stop[lang]}
            </li>
          ))}
        </ol>
        <a href="#walk" className="font-bold underline sm:ml-auto">{zh ? "逐步指引" : "Walking guide"}</a>
      </div>
    </section>
  );
}

function StopFinder({ lang, offset, choose, lift }: {
  lift: boolean;
  lang: Language;
  offset: number;
  choose: (line: Code, branch: Branch) => void;
}) {
  const [query, setQuery] = useState("");
  const zh = lang === "zh";
  const term = query.trim().toLowerCase();
  const route = lines.find((line) => line.code.toLowerCase() === term);
  const matches = !term ? services : services.filter(({ branch, line }) => {
    if (route) return line === route;
    return [branch.via.en, branch.via.zh, branch.end.en, branch.end.zh].some((value) => value.toLowerCase().includes(term));
  });
  return (
    <section id="finder" className="mt-8 border-t-4 border-[#101d32] py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold sm:text-3xl"><label htmlFor="stop">{zh ? "查找直达车站" : "Find a direct train"}</label></h2>
        <div className="flex w-full gap-2 sm:w-auto">
          <input id="stop" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder={zh ? "站名或线路字母" : "Stop or line letter"} className="min-h-11 w-full rounded-none border-2 border-[#101d32] bg-[#f8f7ee] px-3 text-base text-[#101d32] placeholder:text-[#40516a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32] min-w-0" />
          <button type="button" disabled={!query} onClick={() => setQuery("")} className="min-h-11 shrink-0 border-2 border-[#101d32] px-3 font-bold disabled:opacity-50">
            {zh ? "清除" : "Clear"}
          </button>
        </div>
      </div>
      <p role="status" className="py-3">
        {matches.length
          ? (zh ? `找到 ${matches.length} 个方向。选择后查看有足够步行时间的班次。` : `${matches.length} directions. Pick one for the first train with time to walk.`)
          : (zh ? "无直达列车。请清除搜索或尝试其他站名。" : "No direct trains. Clear your search or try another stop.")}
      </p>
      <ul className="grid sm:grid-cols-2 sm:gap-x-8">
        {matches.map(({ line, branch }) => {
          const wait = minutesUntil(branch.first, offset);
          const time = offset + wait + (wait <= walkMinutes(branch, lift) ? interval : 0);
          return (
            <li key={branch.platform}>
              <button type="button" className="flex w-full items-center gap-3 border-t border-[#40516a] py-3 text-left hover:underline" onClick={() => choose(line.code, branch)}>
                <Badge line={line} />
                <span className="grow"><b className="block text-xl">{branch.end[lang]}</b>{zh ? "经停" : "via "}{branch.via[lang]}</span>
                <b className="tabular-nums">{clock(time)}</b>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Journey({ train, offset, lang, lift, setLift, nextTrain }: {
  train: Train;
  offset: number;
  lang: Language;
  lift: boolean;
  setLift: (lift: boolean) => void;
  nextTrain: () => void;
}) {
  const [stage, setStage] = useState(0);
  const { branch, line, wait } = train;
  const zh = lang === "zh";
  const walk = walkMinutes(branch, lift);
  const departure = offset + wait;
  const late = wait <= walk;
  const mode = lift ? (zh ? "电梯" : "Lift") : (zh ? "楼梯" : "Stairs");
  const platform = zh ? branch.platform + " 号站台" : "Platform " + branch.platform;
  const board = zh ? "开往" + branch.end.zh : "To " + branch.end.en;
  const headings = zh ? ["正门", "站厅", "站台"] : ["Entrance", "Concourse", "Platform"];
  const steps = [
    { title: turns[branch.turn][lang],
      text: zh ? `从正门进入，面向大厅。找 ${line.code} 线的方形标志，沿指示方向穿过闸机。` : `Face into the main hall. Look for the square ${line.code} sign and follow the arrow through the gates.` },
    { title: zh ? "乘" + mode + "下行" : "Take the " + mode.toLowerCase(),
      text: lift
        ? (zh ? "经过楼梯，使用右手边的电梯下到站台层。全程无台阶，预留两分钟候梯。" : "Pass the stairs. Use the lift on the right to reach the platform level. This step-free walk includes two minutes for the lift.")
        : (zh ? "在站厅中央沿黄色扶手下楼。下到站台层后左转，找带有站台号的黄牌。" : "Follow the yellow rail down the central stairs. Turn left at the landing and find your number on the yellow sign.") },
    { title: platform,
      text: zh ? `请在黄线后等候。上车前核对车头终点是${branch.end.zh}，下一站${branch.via.zh}。` : `Wait behind the yellow line. Check for ${branch.end.en} on the train. Your first stop will be ${branch.via.en}.` },
  ];
  const stepsTime = [offset, offset + 1, offset + walk];
  const stops = [station, branch.via, branch.end];
  const ticket = [station[lang] + " / " + line.code + " / " + platform + " / " + mode,
    ...stops.map((name, i) => clock(departure + i * 4) + "  " + name[lang]),
    zh ? "虚构时刻表，不可乘车。" : "Fictional timetable. Not valid for travel.",
  ];
  return (
    <section className={s.trip} id="walk" tabIndex={-1}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
        <h2 className={s.large}>{zh ? "从正门到站台" : "From door to platform"}</h2>
        <div className={s.toggles} role="group" aria-label={zh ? "步行方式" : "Walking route"}>
          <button aria-pressed={!lift} onClick={() => { setLift(false); setStage(0); }}>{zh ? "楼梯" : "Stairs"}</button>
          <button aria-pressed={lift} onClick={() => { setLift(true); setStage(0); }}>{zh ? "无台阶 · 电梯" : "Step-free · Lift"}</button>
        </div>
      </div>
      <div className={s.walk}>
        <PlatformCutaway color={line.color} code={line.code} platform={branch.platform} destination={branch.end[lang]} lift={lift} stage={stage} zh={zh} />
        <div className={s.tripText}>
          <div>
            <div className={s.steps}>
              {headings.map((name, i) => <button key={name} data-step={"0" + (i+1)} aria-current={i === stage ? "step" : undefined} onClick={() => setStage(i)}>{name}</button>)}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <div className={s.step} key={stage}>
                <time>{clock(stepsTime[stage])}</time>
                <h3>{steps[stage].title}</h3>
                <p>{steps[stage].text}</p>
              </div>
            </div>
          </div>
          <div>
            <p role="status" className="mb-4 font-bold">
              {late
                ? (zh ? `步行需 ${walk} 分钟，赶不上 ${clock(departure)} 这班车。` : `The ${walk} min walk leaves no time to board at ${clock(departure)}.`)
                : (zh ? `步行 ${walk} 分钟，候车 ${wait - walk} 分钟。` : `${walk} min walk · ${wait - walk} min to spare.`)}
            </p>
            <div className="flex flex-wrap gap-3">
              {late ? <button className={s.action} onClick={nextTrain}>{zh ? "改乘下一班" : "Take the next train"} · {clock(departure + interval)}</button>
                : stage < 2 ? <button className={s.action} onClick={() => setStage(stage + 1)}>{zh ? "下一步" : "Next step"}<Direction turn="right" /></button>
                : <button className={s.action} onClick={() => setStage(0)}>{zh ? "重走路线" : "Walk again"}</button>}
            </div>
          </div>
        </div>
      </div>
      <div className={s.ticket}>
        <div><h3>{line.code} · {board}</h3><p>{platform} · {mode}</p></div>
        <ol>{stops.map((stop, i) => <li key={stop.en}><time>{clock(departure + i * 4)}</time>{stop[lang]}</li>)}</ol>
        {late ? <span>{zh ? "待改乘" : "Change required"}</span> : <a download={`Tidecross-${line.code}${branch.platform}.txt`} href={`data:text/plain;charset=utf-8,${encodeURIComponent(ticket.join("\n"))}`}>{zh ? "下载行程" : "Download trip"}</a>}
      </div>
    </section>
  );
}

function HallGuide({ lang }: { lang: Language }) {
  const [active, setActive] = useState(0);
  const zh = lang === "zh";
  return (
    <section id="exits" className="mt-12 border-t-4 border-[#101d32] py-7">
      <h2 className={`${s.large} mb-7`}>{zh ? "大厅出口" : "Way out"}</h2>
      <ExitPlan zh={zh} active={active} choose={setActive} />
      <blockquote className="mt-5 max-w-3xl border-l-8 border-[#ffda39] pl-4 text-lg">
        {zh ? "站内广播：从正门面向大厅查看方向。请按线路字母和终点核对站台，不要只看颜色。" : "Station announcement: Read the arrows facing into the hall from the main entrance. Check the line letter and destination, not just the color."}
      </blockquote>
    </section>
  );
}

export default function TransitWayfindingShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const lang = zh ? "zh" : "en";
  const [filter, setFilter] = useState<Code | null>(null);
  const [offset, setOffset] = useState(0);
  const [index, setIndex] = useState(0);
  const [lift, setLift] = useState(false);
  const rows = departuresAt(offset, filter);
  const train = rows[index];

  function changeLine(code: Code | null) {
    setFilter(code);
    setIndex(0);
  }

  function selectTrain(code: Code, branch: Branch) {
    setFilter(code);
    setIndex(departuresAt(offset, code).findIndex((row) => row.branch === branch && row.wait > walkMinutes(branch, lift)));
  }

  function findTrain(code: Code, branch: Branch) {
    selectTrain(code, branch);
    const sign = document.getElementById("platform");
    sign?.focus({ preventScroll: true });
    sign?.scrollIntoView({ block: "center" });
  }

  return (
    <div lang={lang} className={`${s.station} min-h-screen bg-[#f8f7ee] text-[#101d32] tabular-nums`}>
      <header id="hall" className="bg-[#101d32] text-[#f8f7ee]">
        <div className="mx-auto max-w-[1280px] px-3 sm:px-8">
          <div className="flex items-center justify-between gap-2 py-5 sm:py-7">
            <div className="flex items-center gap-2 sm:gap-5">
              <svg aria-hidden="true" viewBox="0 0 64 64" className="size-10 shrink-0 text-[#ffda39] sm:size-16">
                <path fill="currentColor" fillRule="evenodd" d="M16 4h32q8 0 8 9v29q0 8-8 8H16q-8 0-8-8V13q0-9 8-9Zm5 5v4h22V9Zm-7 9v15h36V18Zm7 23a4 4 0 1 0-8 0 4 4 0 1 0 8 0Zm30 0a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z" />
                <path fill="currentColor" d="M19 48h8L16 62H7Zm18 0h8l12 14h-9Z" />
              </svg>
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-6xl">{station[lang]}</h1>
                <p className="text-sm sm:text-lg">{zh ? "换乘站 · 主大厅" : "Interchange · Main hall"}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm sm:text-lg">{zh ? "示例时刻" : "Sample time"}</p>
              <time className="text-3xl font-bold text-[#ffda39] sm:text-6xl">{clock(offset)}</time>
            </div>
          </div>
          <nav aria-label={zh ? "大厅索引" : "Hall index"} className="flex flex-wrap gap-x-4 border-t border-[#526178] font-bold sm:gap-x-8 sm:text-lg">
            <a href="#arrivals" className="py-3">{zh ? "到站板" : "Arrivals"}</a>
            <a href="#walk" className="py-3">{zh ? "步行" : "Walk"}</a>
            <a href="#finder" className="py-3">{zh ? "找车站" : "Find a stop"}</a>
            <a href="#exits" className="py-3 text-[#ffda39]">{zh ? "出口" : "Way out"}</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-3 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 sm:py-5">
          <div role="group" aria-label={zh ? "筛选线路" : "Filter arrivals by line"} className="flex flex-wrap gap-1 sm:gap-2">
            {[null, ...lines].map((line) => {
              const code = line?.code ?? null;
              const selected = filter === code;
              return (
                <button key={code ?? "all"} type="button" aria-pressed={selected}
                  aria-label={line ? `${line.code} · ${line.name[lang]}` : (zh ? "全部线路" : "All lines")}
                  onClick={() => changeLine(code)}
                  className={`flex min-h-12 items-center justify-center gap-2 border-2 border-[#101d32] px-2 font-bold hover:underline sm:px-3 sm:text-lg ${selected ? "bg-[#ffda39]" : ""}`}
                >
                  {selected && <svg aria-hidden="true" width="18" height="16"><path d="M2 8L7 13L16 2" fill="none" stroke="currentColor" strokeWidth="3" /></svg>}
                  {line ? <><Badge line={line} /><span className="hidden sm:inline">{line.name[lang]}</span></> : (zh ? "全部" : "All lines")}
                </button>
              );
            })}
          </div>
          <div role="group" aria-label={zh ? "选择时刻" : "Choose sample time"} className="flex gap-1">
            {[0, 5, 10].map((minute) => (
              <button type="button" key={minute} aria-pressed={offset === minute}
                onClick={() => { setOffset(minute); setIndex(0); }}
                className="min-h-11 px-3 font-bold hover:underline aria-pressed:bg-[#101d32] aria-pressed:text-[#f8f7ee]"
              >
                {clock(minute)}
              </button>
            ))}
          </div>
        </div>
        <div className="border-2 border-[#101d32]">
          <div className="grid lg:grid-cols-2">
            <Diagram lang={lang} filter={filter} train={train} choose={selectTrain} />
            <ArrivalBoard lang={lang} rows={rows} index={index} offset={offset} pick={setIndex} />
          </div>
          <WalkingSign lang={lang} train={train} offset={offset} lift={lift} />
        </div>
        <p className="mt-3 text-[#40516a]">
          {zh ? "点线路图上的终点选择赶得上的车，或在到站板上手动选班次。各方向每 12 分钟一班。" : "Pick an endpoint on the map for the first train you can reach, or select an arrival. Trains run every 12 minutes."}
        </p>
        <Journey key={offset + ":" + train.wait} train={train} offset={offset} lang={lang} lift={lift} setLift={setLift}
          nextTrain={() => {
            selectTrain(train.line.code, train.branch);
            requestAnimationFrame(() => document.querySelector<HTMLButtonElement>("#walk ." + s.action)?.focus({ preventScroll: true }));
          }} />
        <StopFinder lang={lang} offset={offset} choose={findTrain} lift={lift} />
        <HallGuide lang={lang} />
      </main>
      <footer className="mt-6 bg-[#101d32] text-[#f8f7ee]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-3 py-5 sm:px-8">
          <p>{zh ? "潮汇站 · 虚构线路与演示时刻表" : "Tidecross · Fictional network and sample timetable"}</p>
          <a href="#hall" className="font-bold underline">{zh ? "回到站厅" : "Back to main hall"}</a>
          <LocalizedLink className="py-3 font-bold text-[#ffda39] underline" href="/styles/transit-wayfinding">
            {zh ? "交通导视风格" : "Transit Wayfinding style"}
          </LocalizedLink>
        </div>
      </footer>
    </div>
  );
}
