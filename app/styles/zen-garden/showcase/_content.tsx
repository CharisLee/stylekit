"use client";

import { useRef, useState } from "react";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import { MossPath, Pond, RoundWindow, Woodcuts } from "./_woods";
import { GardenPlan, PlaceTitle, seasons, sites, WindowSeat } from "./_stroll";
import styles from "./garden.module.css";

const rake = [
  {
    id: "ripples",
    name: "Ripples",
    water: "A drop touches the pond. Like the rings around the low pair, the outermost circle is the first to disappear.",
    waterZh: "一滴水落进池里。像双石周围的砂纹一样，最外面的一圈，最先淡去。",
    zh: "涟漪",
    mark: "M2 12a18 9 0 1 0 36 0a18 9 0 1 0-36 0M8 12a12 5 0 1 0 24 0a12 5 0 1 0-24 0M15 12h10",
    note: "Follow the first ring around the two low stones. There is no line between them.",
    noteZh: "沿着近处的第一道砂纹绕一圈。两块低石之间，没有划线。",
  },
  {
    id: "furrows",
    name: "Parallel",
    water: "Use the far bank as a straightedge. A little wind has drawn six short lines below it.",
    waterZh: "把对岸当作一把直尺。一阵轻风在它下方画出了六道短纹。",
    zh: "平行",
    mark: "M2 5h36M2 10h36M2 15h36M2 20h36",
    note: "Pick a furrow at the left edge. Find where it comes out from behind the tallest stone.",
    noteZh: "在左沿选一道直纹，看看它在立石背后从何处再次出现。",
  },
  {
    id: "current",
    name: "Current",
    water: "Start beneath the bridge. A seam of water bends along the near bank, just as the rake curved around the tall stone.",
    waterZh: "从桥下看起，一道水流顺着近岸折回来，像耙子绕过立石时留下的弧线。",
    zh: "流水",
    mark: "M1 9C16-5 22 16 39 3M1 14C16 0 22 21 39 8M1 19C16 5 22 26 39 13",
    note: "Start at the small stone in the distance. Trace the bend back towards the near shore.",
    noteZh: "从远处那块小石头出发，循着弧线，慢慢回到近岸。",
  },
];

const materials = [
  ["砂白", "Sand", "#f5f3ee", "78 471 112 54", "ripples"],
  ["砂砾", "Gravel", "#c4bba8", "138 431 60 29", "sand"],
  ["岩面", "Rock", "#7a7062", "441 136 102 49", "basalt"],
  ["苔绿", "Moss", "#8a9a7b", "-3 -35 118 57", "moss"],
  ["青石", "Stone", "#4a5548", "-96 -69 192 93", "shelf"],
];

const quiet = styles.action;
const field = "mt-2 block min-h-11 w-full rounded-none border-b border-[#7a7062] bg-transparent py-2 text-base tracking-normal focus:border-[#4a5548]";

function RakeChooser({ pattern, zh, onChange, pond = false }: {
  pattern: number;
  zh: boolean;
  onChange: (index: number) => void;
  pond?: boolean;
}) {
  const name = pond ? (zh ? "池面与砂纹" : "Water and rake pattern") : (zh ? "选择耙纹" : "Rake pattern");
  return (
    <div role="group" aria-label={name} className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-9">
      {rake.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(index)}
          aria-label={pond ? (zh ? `池面：${item.zh}` : `${item.name} on the pond`) : undefined}
          aria-pressed={index === pattern}
          className={`${styles.choice} flex-col sm:flex-row`}
        >
          <svg aria-hidden="true" className="w-10" viewBox="0 0 40 24" stroke="currentColor" fill="none">
            <path d={item.mark} />
          </svg>
          {zh ? item.zh : item.name}
        </button>
      ))}
    </div>
  );
}

function Landscape({ pattern, zh }: { pattern: number; zh: boolean }) {
  return (
    <svg
      role="img"
      viewBox="0 0 900 570"
      className="w-full"
      aria-label={zh
        ? rake[pattern].zh + "：一块远石、一对近石，中间三石倚苔而立。"
        : rake[pattern].name + ": a far stone, a low pair and three stones rising from moss."}
    >
      <use href="/styles/zen-garden.svg#sand" />
      {rake.map(({ id }, i) => (
        <use
          key={id}
          href={"/styles/zen-garden.svg#" + id}
          opacity={i === pattern ? 1 : 0}
          className="transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
        />
      ))}
      <use href="/styles/zen-garden.svg#islands" />
    </svg>
  );
}

function Notebook({ zh, showGarden, pattern, season }: {
  zh: boolean;
  showGarden: (place: number) => void;
  pattern: number;
  season: number;
}) {
  const [memory, setMemory] = useState(0);
  const place = sites[memory];
  const caption = zh
    ? `${seasons[season].zh} · ${place.zh} · ${rake[pattern].zh}`
    : `${seasons[season].en} · ${place.en} · ${rake[pattern].name}`;
  const [tab, setTab] = useState(0);
  const [entry, setEntry] = useState("");
  const [signature, setSignature] = useState("");
  const [intention, setIntention] = useState(0);
  const [correspondence, setCorrespondence] = useState("");
  const reflection = useRef<HTMLTextAreaElement>(null);
  const card = useRef<HTMLElement>(null);

  function writeNote() {
    setTab(2);
    requestAnimationFrame(() => reflection.current?.focus());
  }
  const headings = zh ? ["静观", "题签", "手记"] : ["Viewing", "Note card", "Write"];
  const intentions = zh ? ["静坐", "观察", "练习"] : ["Stillness", "Observation", "Practice"];

  return (
    <section id="components" className={styles.book}>
      <div>
        <h2 className={styles.place}>
          <span className={styles.inscription}><span lang="ja">手帖</span></span>
          {zh ? "观庭手帖" : "A garden notebook"}
        </h2>
        <div role="group" aria-label={zh ? "手帖页" : "Notebook pages"} className="mt-6 flex flex-wrap gap-x-5">
          {headings.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
              className={styles.choice}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div hidden={tab !== 0}>
        <p className="text-lg">{zh ? "选一景，印在题签上。" : "Choose a view for your note card."}</p>
        <div className="mt-3 flex flex-wrap gap-x-5" role="group" aria-label={zh ? "手帖插画" : "Notebook illustration"}>
          {sites.map((site, i) => (
            <button key={site.id} type="button" aria-pressed={i === memory} className={styles.choice} onClick={() => setMemory(i)}>
              {zh ? site.zh : site.en}
            </button>
          ))}
        </div>
        <Print place={place} pattern={pattern} />
        <div aria-live="polite">
          <p className="mb-3 text-sm tracking-wider">{caption}</p>
          <p className={styles.prose}>{zh ? place.askZh : place.ask}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <button type="button" onClick={() => showGarden(memory)} className={quiet} aria-haspopup="dialog">
            {zh ? "静观全庭" : "Quiet view"}
          </button>
          <button type="button" onClick={writeNote} className={quiet}>
            {zh ? "记下一笔" : "Write a line"}
          </button>
        </div>
      </div>
      <div hidden={tab !== 1}>
        <article ref={card} tabIndex={-1} className="border border-[#c4bba8]/50 p-7 sm:p-10">
          <p className="text-sm tracking-[.2em]">{intentions[intention]}</p>
          <Print place={place} pattern={pattern} />
          <p className="text-sm tracking-wider">{caption}</p>
          <blockquote className="my-8 whitespace-pre-wrap [overflow-wrap:anywhere] text-xl leading-[1.9]">
            {entry.trim() || (zh ? place.askZh : place.ask)}
          </blockquote>
          <p className="[overflow-wrap:anywhere] text-right italic">{signature || (zh ? "无名" : "Anonymous")}</p>
          <p className="[overflow-wrap:anywhere] text-right text-sm">{correspondence}</p>
        </article>
        <div className="mt-4 flex flex-wrap gap-x-8">
          <button type="button" className={quiet} onClick={writeNote}>{zh ? "编辑" : "Edit note"}</button>
          {tab === 1 && entry.trim() && (
            <a
              className={quiet}
              download="garden-note.txt"
              href={`data:text/plain;charset=utf-8,${encodeURIComponent([caption, intentions[intention], "", entry.trim(), "", signature, correspondence].join("\n").toWellFormed())}`}
            >
              {zh ? "下载文字" : "Download text"}
            </a>
          )}
        </div>
      </div>
      <form
        hidden={tab !== 2}
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          setTab(1);
          requestAnimationFrame(() => card.current?.focus());
        }}
        onReset={() => { setEntry(""); setSignature(""); setIntention(0); setCorrespondence(""); }}
      >
        <div>
          <p className="mb-2 text-sm tracking-wider">{caption}</p>
          <p className={styles.prose}>{zh ? place.askZh : place.ask}</p>
          <p className="mt-4 text-sm leading-loose">{zh ? "内容只在当前页面预览。刷新前，可在题签页下载文字。" : "Your note stays on this page until you reload it. Download the text from the note card to keep it."}</p>
        </div>
        <label className="block">
          {zh ? "意向" : "Intention"}
          <select className={field} value={intention} onChange={(event) => setIntention(Number(event.target.value))}>
            {intentions.map((name, index) => <option value={index} key={name}>{name}</option>)}
          </select>
        </label>
        <label className="block">
          {zh ? "观感" : "Reflection"}
          <textarea ref={reflection} className={field} rows={3} value={entry} onChange={(event) => setEntry(event.target.value)} />
        </label>
        <label className="block">
          {zh ? "落款" : "Signature"}
          <input className={field} value={signature} onChange={(event) => setSignature(event.target.value)} />
        </label>
        <label className="block">
          {zh ? "回信邮箱（可选）" : "Return address (optional)"}
          <input className={field} type="email" value={correspondence} onChange={(event) => setCorrespondence(event.target.value)} />
        </label>
        <div className="flex gap-8">
          <button type="submit" className={quiet}>{zh ? "预览题签" : "Read note"}</button>
          <button type="reset" className={quiet}>{zh ? "清空" : "Clear"}</button>
        </div>
      </form>
    </section>
  );
}

function Print({ place, pattern }: { place: (typeof sites)[number]; pattern: number }) {
  return (
    <svg aria-hidden="true" viewBox={place.box} className={styles.print}>
      {place.print ? <use href={`#${place.print}`} /> : (
        <>
          <use href="/styles/zen-garden.svg#sand" />
          <use href={`/styles/zen-garden.svg#${rake[pattern].id}`} />
          <use href="/styles/zen-garden.svg#islands" />
        </>
      )}
    </svg>
  );
}

export default function ZenGardenShowcase() {
  const zh = useI18n().locale === "zh";
  const [pattern, setPattern] = useState(0);
  const [season, setSeason] = useState(2);
  const [stop, setStop] = useState(1);
  const view = useRef<HTMLDialogElement>(null);
  const [quietSite, setQuietSite] = useState(0);
  const [visit, setVisit] = useState(0);
  const current = rake[pattern];
  const time = seasons[season];

  function showGarden(place: number) {
    setQuietSite(place);
    view.current?.showModal();
  }

  function restart() {
    setPattern(0);
    setSeason(2);
    setStop(1);
    setVisit((index) => index + 1);
  }

  function directions(next: number) {
    const place = sites[next];
    return (
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
        <a className={quiet} href={`#${place.id}`} onClick={() => setStop(next)}>
          {zh ? `下一景：${place.zh}` : `Next: ${place.en}`} <span aria-hidden="true">↓</span>
        </a>
        <a href="#plan" onClick={() => setStop(next)} className={styles.choice}>{zh ? "看庭园图" : "Garden plan"}</a>
      </div>
    );
  }

  return (
    <main className={styles.garden} data-season={time.id} lang={zh ? "zh-CN" : "en"}>
      <Woodcuts />
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-wrap items-center justify-between gap-x-5 py-5 sm:py-8">
          <Link href="/styles/zen-garden" className="gap-3 tracking-widest">
            <span aria-hidden="true">←</span> {zh ? "枯山水" : "Zen Garden"}
          </Link>
          <nav className="flex flex-wrap gap-x-5 text-[15px] sm:gap-x-10" aria-label={zh ? "庭园" : "Garden"}>
            <a href="#philosophy">{zh ? "造庭" : "Stone setting"}</a>
            <a href="#plan">{zh ? "庭园图" : "Garden plan"}</a>
            <a href="#window">{zh ? "静坐" : "Sit awhile"}</a>
            <a href="#components">{zh ? "手帖" : "Notebook"}</a>
          </nav>
        </header>

        <section id="patterns" className="grid items-center gap-y-7 pt-10 md:grid-cols-[1fr_2.6fr] md:pt-5">
          <div className="flex items-center gap-7 md:block md:pl-[12%]">
            <h1 className="flex items-center gap-4 md:flex-col md:items-start md:gap-8">
              <span className="text-5xl tracking-[.18em] md:text-7xl md:[writing-mode:vertical-rl]" lang="ja">砂紋</span>
              <span className="text-sm uppercase tracking-[.28em]">{zh ? "白砂三式" : "Samon"}</span>
              <span className="sr-only">{zh ? sites[0].zh : sites[0].en}</span>
            </h1>
            <svg className="w-8 text-[#617555] md:mt-7" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 2h28v28H2zM6 10h11m-6-5v22M5 23l6-11 7 9m-1-13 9 17m-8 1 8-21" />
            </svg>
          </div>
          <Landscape pattern={pattern} zh={zh} />
          <div id="animations" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 md:col-span-2">
            <RakeChooser pattern={pattern} zh={zh} onChange={setPattern} />
            <button type="button" onClick={() => showGarden(0)} aria-haspopup="dialog" className={quiet}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M1 6V1h5m6 0h5v5m0 6v5h-5m-6 0H1v-5" />
              </svg>
              {zh ? "静观全庭" : "Quiet view"}
            </button>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-6 border-t border-[#c4bba8]/60 pt-5 md:col-span-2">
            <div aria-live="polite" className="flex items-baseline gap-6">
              <span className="whitespace-nowrap tracking-widest">0{pattern + 1} / 03</span>
              <p className="max-w-xl leading-loose min-h-16">{zh ? current.noteZh : current.note}</p>
            </div>
            <a href="#plan" onClick={() => setStop(1)} className={quiet}>{zh ? "选时节，入庭散步" : "Choose a season & walk"} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <dialog ref={view} className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-[#f5f3ee] text-[#4a5548]" aria-label={zh ? "静观全庭" : "Quiet view"}>
          <div className="flex min-h-full flex-col items-center justify-center p-5">
            {quietSite === 0 ? (
              <div className="w-full max-w-[calc(158dvh-11rem)]">
                <Landscape pattern={pattern} zh={zh} />
              </div>
            ) : (
              <svg role="img" aria-label={zh ? sites[quietSite].zh : sites[quietSite].en} viewBox={sites[quietSite].box} className="h-[calc(100dvh-7rem)] w-full">
                <use href={`#${sites[quietSite].print}`} />
              </svg>
            )}
            <form method="dialog" className="mt-4">
              <button className={quiet}>
                {quietSite === 0 ? (zh ? "返回庭前" : "Return to the veranda") : (zh ? "回到手帖" : "Return to notebook")}
              </button>
            </form>
          </div>
        </dialog>

        <div className={styles.study}>
          <section id="philosophy" className="grid items-center gap-x-12 gap-y-6 sm:grid-cols-[1fr_1.2fr]">
            <svg viewBox="23 365 350 190" className="w-3/4 sm:w-full" aria-hidden="true">
              <use href="/styles/zen-garden.svg#sand" />
              <use href={`/styles/zen-garden.svg#${current.id}`} />
              <use href="/styles/zen-garden.svg#islands" />
            </svg>
            <div>
              <h2 className="text-3xl"><span className={styles.inscription}><span lang="ja">石組</span>01</span>{zh ? "六石，三组" : "Six stones in three groups"}</h2>
              <p className="mt-5 text-lg leading-[1.9]">
                {zh ? "把低矮的两石放在近处，最高的一块移过中线。再退后一步，给远处的小石留出足够的白砂。它若与立石挨得太近，庭院就浅了。" : "Set the low pair close to the veranda. Stand the tallest stone just beyond the centre. Leave a strip of white gravel behind it. Without that interval, the far stone would look like a chip from the larger one."}
              </p>
            </div>
          </section>
          <section id="palette" className="mt-16">
            <h2 className="mb-8 text-lg tracking-widest">{zh ? "庭园用色" : "Garden colours"}</h2>
            <dl className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5">
              {materials.map(([cn, en, color, crop, fragment]) => (
                <div className="border-t border-[#c4bba8]/50 pt-3" key={color}>
                  <dt>
                    <svg className="mb-4 w-full max-w-24 overflow-hidden" viewBox={crop} aria-hidden="true">
                      <use href={`/styles/zen-garden.svg#${fragment}`} />
                    </svg>
                    {zh ? cn : en}
                  </dt>
                  <dd className="mt-1 text-sm tracking-wide">{color}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <GardenPlan zh={zh} pattern={current.id} season={season} setSeason={setSeason} stop={stop} setStop={setStop} />

        <section id="path" className={styles.path}>
          <MossPath label={zh ? `${time.zh}，杉林里，飞石绕过一座石灯笼。` : `${time.en}. Stepping stones curve past a lantern in a cedar grove.`} />
          <div>
            <PlaceTitle site={1} zh={zh} />
            <p className={`${styles.prose} mt-6`}>
              {zh ? "刚才在廊下，一眼就看遍了六块石头。到了这里，要一块一块地走。看脚下那块宽石，再找下一处落脚的地方。" : "From the veranda you could take in all six stones at once. Here they come one at a time. Start on the broad slab at your feet. Where would you step next?"}
            </p>
            <p className="mt-8 max-w-sm border-l border-[#8a9a7b]/60 pl-5 leading-[1.9]">
              <span className="mb-2 block text-sm tracking-[.18em]">{zh ? time.zh : time.en}</span>
              {zh ? time.lineZh : time.line}
            </p>
            {directions(2)}
          </div>
        </section>

        <section id="pond" className={styles.pond}>
          <div className="mx-auto flex max-w-[68rem] flex-wrap items-end justify-between gap-6">
            <PlaceTitle site={2} zh={zh} />
            <p className={styles.prose}>{zh ? "在桥头停步。试着把池里的水纹换一换，回到廊下时，白砂会记得它。" : "Stop just short of the bridge. Try a different mark on the water. You’ll find it in the gravel when you return."}</p>
          </div>
          <Pond pattern={pattern} label={zh ? `${time.zh}，松枝之间，拱桥映在池中。水面：${current.zh}。` : `${time.en}. An arched bridge reflected between pines. Water pattern: ${current.name}.`} />
          <div className="mx-auto grid max-w-[68rem] items-start gap-7 lg:grid-cols-2">
            <RakeChooser pond pattern={pattern} zh={zh} onChange={setPattern} />
            <div>
              <p className="min-h-16 max-w-lg leading-loose" aria-live="polite">{zh ? current.waterZh : current.water}</p>
              {directions(3)}
            </div>
          </div>
        </section>

        <section id="window" className={styles.seat}>
          <RoundWindow label={zh ? `${time.zh}，透过茶室的圆窗，看见草叶、屋顶和远山。` : `${time.en}. A tea room window frames grasses, a roof and a distant ridge.`} />
          <div>
            <PlaceTitle site={3} zh={zh} />
            <WindowSeat key={visit} zh={zh} pattern={pattern} />
            <div className="mt-8 flex flex-wrap gap-x-8 text-[15px]">
              <a className={quiet} href="#components">{zh ? "翻开手帖" : "Open notebook"} <span aria-hidden="true">↓</span></a>
              <a href="#plan" onClick={() => setStop(3)} className={styles.choice}>{zh ? "看庭园图" : "Garden plan"}</a>
            </div>
          </div>
        </section>

        <Notebook zh={zh} pattern={pattern} season={season} showGarden={showGarden} />
        <div className="mx-auto max-w-[960px]">
          <footer className="flex flex-wrap justify-between gap-6 border-t border-[#c4bba8]/60 py-10">
            <Link href="/styles">{zh ? "全部风格" : "All styles"}</Link>
            <a href="#patterns">{zh ? "回到砂纹" : "Back to the gravel"} ↑</a>
            <a href="#patterns" onClick={restart}>{zh ? "重置庭园，保留手记" : "Reset garden, keep note"}</a>
            <Link href="/">StyleKit</Link>
          </footer>
        </div>
      </div>
    </main>
  );
}
