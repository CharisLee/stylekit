"use client";

import { useRef, useState } from "react";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import { plates, year, type Plant } from "./_journal";
import { blocks, Print } from "./_engravings";
import { choose, Register } from "./_register";
import s from "./folio.module.css";

const inks = [
  ["旧纸", "Paper", "#faf5ef"],
  ["枝叶", "Foliage", "#2d4a2d"],
  ["花瓣", "Petals", "#6b3a3a"],
  ["花药", "Anthers", "#8b6914"],
  ["叶脉", "Veins", "#3d5c3d"],
];

function Rule() {
  return (
    <div aria-hidden="true" className="flex min-w-0 items-center gap-1 sm:gap-2">
      <span className="h-px flex-1 bg-[#8b6914]/60" />
      <svg viewBox="0 -1 64 24" className="w-14 max-w-full">
        <use href="/styles/victorian-botanical.svg#sprig" />
      </svg>
      <span className="h-px flex-1 bg-[#8b6914]/60" />
    </div>
  );
}

function Turn({ back = false, children, onClick }: {
  back?: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button className={s.turn + (back ? " flex-row-reverse" : "")} onClick={onClick}>
      {children}
      <svg viewBox="0 0 32 12" aria-hidden="true" className={back ? "rotate-180" : ""}>
        <path d="M1 6H30M21 1Q24 5 31 6Q24 7 21 11" fill="none" stroke="currentColor" />
      </svg>
    </button>
  );
}

function FigureKey({ plant, figure, onChange, zh }: {
  plant: Plant;
  figure: number;
  onChange: (figure: number) => void;
  zh: boolean;
}) {
  return (
    <div className={s.key} role="group" aria-label={(zh ? "选择放大部位：" : "Enlarge a figure: ") + plant.latin}>
      {plant.figures.map((item, index) => (
        <button key={item.name} onClick={() => onChange(index)} aria-pressed={figure === index}>
          {zh ? item.zh : item.name}
        </button>
      ))}
    </div>
  );
}

function Glass({ zh, plant, figure }: { zh: boolean; plant: Plant; figure: number }) {
  const [active, setActive] = useState(false);
  const lens = useRef<HTMLDivElement>(null);
  const point = useRef([.5, .5]);

  // Move the second impression under a fixed-size aperture without committing
  // a React render for each pointer sample. The aperture stops at the paper edge.
  function move(x: number, y: number) {
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const frame = lens.current;
    const image = frame?.firstElementChild;
    if (!frame || !(image instanceof HTMLElement)) return;
    point.current = [clamp(x), clamp(y)];
    const [u, v] = point.current;
    // At the margins keep the ring on the page, but let the specimen move
    // beneath it so that even a tooth on the outermost leaf is reachable.
    const left = Math.min(150, Math.max(0, u * 250 - 50));
    const top = Math.min(150, Math.max(0, v * 250 - 50));
    frame.style.transform = "translate(" + left + "%," + top + "%)";
    image.style.transform = "translate(" + (8 - u * 100) + "%," + (8 - v * 100) + "%)";
  }

  function track(event: React.PointerEvent<HTMLDivElement>) {
    if (!active) return;
    const box = event.currentTarget.getBoundingClientRect();
    move((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  }

  return (
    <figure className="my-3 md:col-start-1 md:row-span-2 md:row-start-1 md:my-0">
      <div className={active ? "relative cursor-crosshair touch-none" : "relative"}
        onPointerMove={track} onPointerDown={track}>
        <div className={s.fresh} key={plant.number + figure}>
          <Print plant={plant} zh={zh} figure={figure} keyed />
        </div>
        {active && (
          <div aria-hidden="true" ref={lens} className={s.lens + " top-0 left-0"} style={{ transform: "translate(75%,75%)" }}>
            <div style={{ transform: "translate(-42%,-42%)" }}><Print plant={plant} zh={zh} figure={figure} /></div>
          </div>
        )}
      </div>
      <figcaption className="flex min-h-11 flex-wrap items-center justify-center gap-x-5 text-base">
        <button className="gap-2 italic" aria-pressed={active} onClick={() => {
          point.current = [.5, .5];
          setActive(!active);
        }} onKeyDown={event => {
          if (!active) return;
          if (event.key === "Escape") setActive(false);
          const [x, y] = point.current;
          switch (event.key) {
            case "ArrowUp": move(x, y - .05); break;
            case "ArrowDown": move(x, y + .05); break;
            case "ArrowLeft": move(x - .05, y); break;
            case "ArrowRight": move(x + .05, y); break;
            default: return;
          }
          event.preventDefault();
        }}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="21" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="9" cy="9" r="7.5" /><path d="M14 14L17 17M16 17L17 16L23 22L22 23Z" />
          </svg>
          {active ? (zh ? "收起放大镜" : "Put down loupe") : (zh ? "放大镜 · 2.5 倍" : "Use loupe · 2.5×")}
        </button>
        {active && <span className="text-[#6b3a3a]">{zh ? "拖动或按方向键" : "Drag or use arrow keys"}</span>}
      </figcaption>
    </figure>
  );
}

type Examine = (index: number, figure?: number) => void;
type Inscribe = (index: number, observation?: string) => void;

function visit(id: string) {
  const section = document.getElementById(id);
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ block: "start" });
}

function Comparison({ zh, figure, setFigure, left, right, setLeft, setRight, examine, inscribe }: {
  zh: boolean;
  figure: number;
  setFigure: (i: number) => void;
  left: number;
  right: number;
  setLeft: (index: number) => void;
  setRight: (index: number) => void;
  examine: Examine;
  inscribe: Inscribe;
}) {
  const options = zh ? ["全图", "图 i", "图 ii", "图 iii · 叶"] : ["Whole plates", "Fig. i", "Fig. ii", "Fig. iii · Leaves"];
  return (
    <section id="compare" tabIndex={-1} className={s.chapter}>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
        <h2>{zh ? "两版对读" : "Plates in parallel"}</h2>
        <div className={s.key} role="group" aria-label={zh ? "对照局部" : "Compare details"}>
          {options.map((label, i) => (
            <button key={label} aria-pressed={i === figure} onClick={() => setFigure(i)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 divide-x divide-[#8b6914]/40">
        {[left, right].map((index, side) => {
          const item = plates[index];
          const detail = item.figures[figure];
          const other = side ? left : right;
          const set = side ? setRight : setLeft;
          return (
            <article key={side} className="min-w-0 first:pr-[6%] last:pl-[6%]">
              <div role="group" aria-label={side ? (zh ? "右图" : "Right plate") : (zh ? "左图" : "Left plate")}
                className="grid grid-cols-3 sm:grid-cols-6">
                {plates.map((p, i) => (
                  <button key={p.number} className={s.choice} aria-pressed={index === i} aria-label={p.number + ". " + p.latin} onClick={() => {
                    if (i === other) {
                      if (side) setLeft(index);
                      else setRight(index);
                    }
                    set(i);
                  }}>{p.number}</button>
                ))}
              </div>
              <div aria-live="polite">
                <div key={item.number + figure} className={s.fresh + " my-3 sm:my-6"}>
                  <Print plant={item} figure={figure} zh={zh} />
                </div>
                <p className={s.caption}>{zh ? detail.zh : detail.name}</p>
                <h3 className="mt-2 italic [overflow-wrap:anywhere]">{item.latin}</h3>
                <p className="mt-3 text-base sm:text-lg">
                  {figure ? (zh ? detail.noteZh : detail.note) : (zh ? item.noteZh : item.note)}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 text-base">
                <button className={s.line} onClick={() => examine(index, figure)}>{zh ? "细看" : "Examine"}</button>
                <button className={s.line} onClick={() => inscribe(index)}>{zh ? "题签" : "Label"}</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Seasons({ zh, index, setIndex, examine, inscribe }: {
  zh: boolean;
  index: number;
  setIndex: (index: number) => void;
  examine: Examine;
  inscribe: Inscribe;
}) {
  const plant = plates[index];
  const next = year[(year.indexOf(index) + 1) % year.length];
  const study = plant.figures[plant.study];
  const story = zh ? plant.storyZh : plant.story;
  return (
    <section className={s.chapter} id="seasons" tabIndex={-1}>
      <h2>{zh ? "四季手记" : "A year in the garden"}</h2>
      <div className="mt-8 mb-10 grid grid-cols-3 border-y border-[#8b6914]/50 sm:grid-cols-6" role="group" aria-label={zh ? "手记日期" : "Journal dates"}>
        {year.map(i => (
          <button className={s.choice + " py-3 text-base italic"} key={i} onClick={() => setIndex(i)} aria-pressed={index === i}>
            {zh ? plates[i].dateZh : plates[i].date}
          </button>
        ))}
      </div>
      <article className="grid items-center gap-x-[8%] gap-y-6 md:grid-cols-[56%_36%]" aria-live="polite">
        <div>
          <p className={s.caption}>{zh ? plant.seasonZh + " · " + plant.placeZh : plant.season + " · " + plant.place}</p>
          <h3 className="mt-3 italic">{zh ? plant.zh + " · " : ""}{plant.latin}</h3>
          <p className="mt-6 text-xl leading-[1.8] first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:leading-none first-letter:text-[#6b3a3a]">{story}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
            <button className={s.line} onClick={() => inscribe(index, story)}>{zh ? "抄入题签" : "Copy entry to label"}</button>
            <Turn onClick={() => setIndex(next)}>{zh ? "下一则 · " + plates[next].dateZh : "Next · " + plates[next].date}</Turn>
          </div>
        </div>
        <button className="mx-auto w-full max-w-[21rem] flex-col gap-3 text-base italic" onClick={() => examine(index, plant.study)}>
          <span key={index} className={s.fresh + " block w-full overflow-hidden rounded-[50%] border border-[#8b6914]/60"}>
            <Print plant={plant} figure={plant.study} zh={zh} />
          </span>
          <span className={s.line}>{zh ? "细看图版" + plant.number + " · " + study.zh : "Examine Pl. " + plant.number + " · " + study.name}</span>
        </button>
      </article>
    </section>
  );
}

export default function ShowcaseContent() {
  const zh = useI18n().locale === "zh";
  const [index, setIndex] = useState(2);
  const [figure, setFigure] = useState(0);
  const [comparison, setComparison] = useState(0);
  const [left, setLeft] = useState(2);
  const [right, setRight] = useState(0);
  const [season, setSeason] = useState(4);
  const [draft, setDraft] = useState(() => choose(2));
  const [tab, setTab] = useState(0);
  const plant = plates[index];
  const current = plant.figures[figure];
  const previous = (index + plates.length - 1) % plates.length;
  const next = (index + 1) % plates.length;

  function examine(i: number, part = 0) {
    setIndex(i);
    setFigure(part);
    visit("plate");
  }

  function compare(i: number) {
    setLeft(index);
    setComparison(i === index ? figure : 0);
    if (i !== index) setRight(i);
    else if (index === right) setRight(left);
    visit("compare");
  }

  function inscribe(i: number, story?: string) {
    const updated = choose(i, draft);
    if (story) {
      const item = plates[i];
      const previousPlant = plates[draft.index];
      if (!draft.date || draft.date === previousPlant.date || draft.date === previousPlant.dateZh) {
        updated.date = zh ? item.dateZh : item.date;
      }
      if (!draft.locality || draft.locality === previousPlant.place || draft.locality === previousPlant.placeZh) {
        updated.locality = zh ? item.placeZh : item.place;
      }
      if (!updated.notes.includes(story)) updated.notes = [updated.notes, story].filter(Boolean).join("\n\n");
    }
    setDraft(updated);
    setTab(2);
    visit("components");
  }

  return (
    <main className={s.folio} lang={zh ? "zh-CN" : "en"}>
      {blocks}
      <div className="mx-auto max-w-[1200px]">
        <div className={s.omit}>
          <header className="flex flex-wrap items-center justify-between gap-x-6 border-b-4 border-double border-[#8b6914]/70 pt-5 pb-3 sm:pt-7">
            <Link href="/styles/victorian-botanical" className={s.masthead + " tracking-wide"}>
              {zh ? "维多利亚植物图谱" : "The Glasshouse Flora"}
            </Link>
            <nav aria-label={zh ? "图谱" : "Folio"} className="flex w-full flex-wrap justify-between gap-x-2 text-[.94rem] sm:w-auto sm:gap-x-5 lg:gap-x-8">
              <a href="#specimens">{zh ? "图录" : "Index"}</a>
              <a href="#compare">{zh ? "对读" : "Compare"}</a>
              <a href="#seasons">{zh ? "四季" : "Seasons"}</a>
              <a href="#components">{zh ? "题签" : "Labels"}</a>
              <a href="#principles">{zh ? "印制" : "Imprint"}</a>
            </nav>
          </header>
          <section id="plate" tabIndex={-1} className="grid items-center gap-x-[5%] pt-8 pb-6 md:grid-cols-[54%_41%] md:pt-12">
            <div aria-live="polite" className="min-w-0 md:col-start-2 md:row-start-1 md:self-end">
              <p className={s.caption}>{plant.family}　·　{zh ? plant.figures[0].zh : "Pl. " + plant.number}</p>
              <h1 className="mt-3" data-long={plant.latin.length > 17}>
                <i>{plant.latin}</i> <span className="text-[.41em]">{plant.author}</span>
              </h1>
              <p className="mt-3 tracking-widest">{zh ? plant.zh : plant.common}</p>
            </div>
            <Glass zh={zh} plant={plant} figure={figure} />
            <div className="mt-3 min-w-0 md:col-start-2 md:row-start-2 md:mt-7 md:self-start">
              <FigureKey plant={plant} figure={figure} onChange={setFigure} zh={zh} />
              <aside className="mt-6 text-[#6b3a3a]">
                <h2 className="tracking-wide">
                  {zh ? plant.dateZh + "，" + plant.placeZh : plant.date + ", " + (["in", "on", "in", "on", "along", "on"][index]) + " " + plant.place}
                </h2>
                <p aria-live="polite" className="mt-2 min-h-[5.1em] max-w-[36ch] text-lg leading-[1.7] italic lg:text-xl">
                  {zh ? current.noteZh : current.note}
                </p>
              </aside>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
                <button className={s.action} onClick={() => inscribe(index)}>{zh ? "制作题签" : "Make a label"}</button>
                <button className={s.line} onClick={() => compare(index)}>{zh ? "对照图版" : "Compare plates"}</button>
                <button className={s.line} onClick={() => { setSeason(index); visit("seasons"); }}>{zh ? "四季手记" : "Seasonal note"}</button>
              </div>
            </div>
          </section>
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 sm:gap-8">
            <Turn back onClick={() => examine(previous)}>{zh ? "上一图" : "Previous plate"}</Turn>
            <Rule />
            <Turn onClick={() => examine(next)}>{zh ? "下一图" : "Next plate"}</Turn>
          </div>
          <div className="mx-auto max-w-[1040px]">
            <section id="specimens" className={s.chapter}>
              <h2 className="mb-8">{zh ? "六种植物图录" : "Index of six plants"}</h2>
              {plates.map((item, i) => (
                <details name="plant" key={item.number} className="group border-t border-[#2d4a2d]/30 last:border-b">
                  <summary className="grid-cols-[1.75rem_1fr_auto] items-center gap-x-2 py-4 sm:grid-cols-[3rem_1fr_10rem_auto] md:grid-cols-[4rem_1fr_12rem_10rem_auto]">
                    <span className="text-[#6b3a3a]">{item.number}.</span>
                    <i className="text-lg sm:text-xl">{item.latin}</i>
                    <span className="col-start-2 text-base sm:col-start-3 sm:row-start-1">{zh ? item.zh : item.family}</span>
                    <span className="hidden text-base italic md:block">{zh ? item.dateZh : item.date}</span>
                    <span aria-hidden="true" className="col-start-3 row-start-1 text-xl text-[#8b6914] sm:col-start-4 md:col-start-5">
                      <span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <div className="grid items-center gap-x-9 gap-y-3 pb-7 sm:grid-cols-[27%_1fr] sm:pl-12">
                    <div className="mx-auto w-full max-w-56"><Print plant={item} zh={zh} /></div>
                    <div>
                      <p className={s.caption}>{zh ? item.family : item.common}</p>
                      <p className="mt-2 max-w-[52ch]">{zh ? item.noteZh : item.note}</p>
                      <div className="mt-3 flex flex-wrap gap-x-6 text-base">
                        <button className={s.line} onClick={() => examine(i)}>
                          {zh ? "查看" + item.figures[0].zh : (index === i ? "Return to Plate " : "Open Plate ") + item.number}
                        </button>
                        <button className={s.line} onClick={() => compare(i)}>
                          {index === i ? (zh ? "对照图版" : "Compare plates") : (zh ? "与" + plant.figures[0].zh + "对读" : "Compare with Pl. " + plant.number)}
                        </button>
                        <button className={s.line} onClick={() => inscribe(i)}>{zh ? "题签" : "Label"}</button>
                      </div>
                    </div>
                  </div>
                </details>
              ))}
            </section>
            <Comparison zh={zh} figure={comparison} setFigure={setComparison} left={left} right={right} setLeft={setLeft} setRight={setRight} examine={examine} inscribe={inscribe} />
            <Rule />
            <Seasons zh={zh} index={season} setIndex={setSeason} examine={examine} inscribe={inscribe} />
            <Rule />
          </div>
        </div>
        <div className="mx-auto max-w-[1040px]">
          <Register zh={zh} draft={draft} setDraft={setDraft} tab={tab} setTab={setTab} />
          <div className={s.omit}>
            <Rule />
            <section id="principles" className="grid items-start gap-x-16 gap-y-8 py-16 md:grid-cols-[55%_1fr] md:py-24">
              <div id="rules">
                <h2 className="mb-6">{zh ? "印制札记" : "Notes on the impression"}</h2>
                <p className="leading-[1.8]">
                  {zh ? "六幅新绘图版沿用十九世纪植物图谱的刻法。看山茶叶片，背光处排线紧密，花瓣处则将线条拉开，留出纸白。再看广玉兰，翻转的叶片换用绛红色线条，画出叶背的锈色绒毛。" : "These six studies follow the practice of nineteenth-century botanical illustrators. On the camellia, the strokes sit close together in the shade of each leaf. On the petals they spread apart, leaving the paper to catch the light. On the magnolia, a change of ink tells us that a leaf has turned over."}
                </p>
                <button className={s.line + " mt-4"} onClick={() => { setComparison(3); setLeft(2); setRight(5); visit("compare"); }}>{zh ? "对读山茶与广玉兰" : "Compare camellia and magnolia"}</button>
              </div>
              <dl id="palette" className="space-y-3">
              {inks.map(([cn, en, ink]) => (
                <div key={ink} className="flex items-center justify-between border-b border-[#2d4a2d]/20 pb-2">
                  <dt className="flex items-center gap-4 italic">
                    <svg aria-hidden="true" width="46" height="18" viewBox="0 0 46 18">
                      <path stroke="#8b6914" strokeWidth=".5" fill={ink} d="M1 4L43 1 39 6 45 9 37 13 41 15 2 17 6 12 1 9Z" />
                    </svg>
                    {zh ? cn : en}
                  </dt>
                  <dd>{ink}</dd>
                </div>
              ))}
            </dl>
            </section>
          </div>
        </div>
        <footer className={s.omit + " flex flex-wrap justify-between gap-x-5 border-t-4 border-double border-[#8b6914]/70 py-7"}>
          <Link href="/styles/victorian-botanical">{zh ? "查看风格说明" : "Victorian Botanical"}</Link>
          <a href="#plate">{zh ? "返回图版" : "Back to the plate"}</a>
          <Link href="/">StyleKit</Link>
        </footer>
      </div>
    </main>
  );
}
