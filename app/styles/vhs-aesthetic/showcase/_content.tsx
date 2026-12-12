"use client";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { advance, atCue, chapter, parseTime, rolls, stamp, tapes, validCue, type Cue, type Transport } from "./_archive";
import { Frame } from "./_frames";
import s from "./_desk.module.css";
function Cassette({ index, progress, position }: { index: number; progress: number; position: number }) {
  const tape = tapes[index];
  return (
    <svg aria-hidden="true" viewBox="0 0 410 156" className="w-full bg-[#0a090e]" fontFamily="monospace">
      <rect x="3" y="3" width="404" height="150" rx="6" fill="#222128" stroke="#57555e" />
      <path d="M4 23h402M4 131h402M17 140h376M17 145h376" stroke="#09090b" strokeWidth="3" />
      <path d="M13 13h384" stroke="#75707b" strokeDasharray="2 3" strokeWidth="7" />
      {[62, 348].map((x, i) => (
        <g key={x} transform={`translate(${x} 77) rotate(${position * 14})`}>
          <circle r="48" fill="#100e14" stroke="#635d6b" />
          <circle r={28 + 16 * (i ? progress : 1 - progress)} fill="#30242b" stroke="#8c7265" />
          <circle r="24" fill="#c6c5b9" stroke="#63616b" strokeWidth="2" />
          <circle r="16" fill="#141217" stroke="#57535a" strokeWidth="8" strokeDasharray="8.38 8.38" />
          <circle r="7" fill="#08070b" />
        </g>
      ))}
      <g transform="rotate(-1 205 77)">
        <rect x="121" y="33" width="168" height="88" fill="#ede5cc" />
        <path stroke={tape.stripe} strokeWidth="10" d="M121 39h168" />
        <path stroke="#726e67" d="M130 83h150M130 104h150" />
        <text x="131" y="59" fill="#33252c" fontSize="10" fontWeight="bold">A-0{index + 1} / {tape.stock} / {tape.mode}</text>
        <text x="131" y="80" fontSize="16" fontWeight="bold" fontStyle="italic" fill="#1b1c4a">{tape.name.toUpperCase()}</text>
        <text x="131" y="100" fontSize="12" fill="#773944">{tape.stamp}</text>
        <path d="M238 96h42" stroke="black" strokeWidth="12" strokeDasharray="1 2 3 1 1 2" />
      </g>
    </svg>
  );
}
const key = s.key;
const storageKey = "stylekit:coastal-video:program:v1";
function goTo(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}
function CueEditor({ index, position, cue, zh, onSave, onCancel }: {
  index: number;
  position: number;
  cue?: Cue;
  zh: boolean;
  onSave: (cue: Cue) => void;
  onCancel: () => void;
}) {
  const [start, setStart] = useState(cue ? stamp(cue.start) : "");
  const [end, setEnd] = useState(cue ? stamp(cue.end) : "");
  const [error, setError] = useState(false);
  const point = start.trim() ? parseTime(start.trim()) : position;
  const limit = Math.min(point + 8, tapes[index].length);
  return (
    <form className="grid gap-3" onSubmit={(event) => {
      event.preventDefault();
      const name = String(new FormData(event.currentTarget).get("name")).trim();
      const next = { name, tape: index, start: point, end: end.trim() ? parseTime(end.trim()) : limit };
      if (!validCue(next)) {
        setError(true);
        return;
      }
      onSave(next);
    }}>
      <label className="grid gap-1">{zh ? "片段名" : "Shot label"}
        <input name="name" required maxLength={36} className={s.field} defaultValue={cue?.name} />
      </label>
      <p className="text-xs leading-relaxed text-[#d2cddb]">{zh ? "时:分:秒。留空则从当前位置取八秒，最长至带尾。" : "HH:MM:SS. Leave blank for eight seconds from the playhead, up to the tape end."}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1">
          <label htmlFor="cv-in">{zh ? "入点" : "In point"}</label>
          <input id="cv-in" className={s.field} value={start} onChange={(e) => setStart(e.target.value)} placeholder={stamp(position)} />
          <button type="button" className={key} onClick={() => setStart(stamp(position))}>{zh ? "取当前入点" : "Mark in"}</button>
        </div>
        <div className="grid gap-1">
          <label htmlFor="cv-out">{zh ? "出点" : "Out point"}</label>
          <input id="cv-out" className={s.field} value={end} onChange={(e) => setEnd(e.target.value)} placeholder={Number.isFinite(limit) ? stamp(limit) : "--:--:--"} />
          <button type="button" className={key} onClick={() => setEnd(stamp(position))}>{zh ? "取当前出点" : "Mark out"}</button>
        </div>
      </div>
      {error && <p role="alert" className="text-[#ffadb7]">{zh ? "请填写片段名。出点须晚于入点且不超过带长。" : "Enter a label and valid times. Out must follow In and stay within this tape."}</p>}
      <div className="flex gap-2">
        <button type="submit" className={s.play}>{cue ? (zh ? "保存修改" : "Save changes") : (zh ? "记录定位点" : "Set cue")}</button>
        <button type="button" className={key} onClick={onCancel}>{zh ? "取消" : "Cancel"}</button>
      </div>
    </form>
  );
}
export default function ShowcaseContent() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [transport, setTransport] = useState<Transport>({ index: 0, position: 3227, playing: false });
  const { index, position, playing, review } = transport;
  const [tracking, setTracking] = useState(2);
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState<"shelf" | "cue" | "signal">("shelf");
  const [editing, setEditing] = useState<number | null>(null);
  const [cues, setCues] = useState<Cue[]>([]);
  const [sessionOnly, setSessionOnly] = useState(false);
  const [beforeRemoval, setBeforeRemoval] = useState<Cue[] | null>(null);
  const [notice, setNotice] = useState("");
  const tape = tapes[index];
  const progress = position / tape.length;
  const title = zh ? tape.zh : tape.name;
  const roll = rolls[index];
  const shot = chapter(index, position);
  const frame = roll.shots[shot];
  const cut = review && cues[review.slot];
  const ended = position === (cut?.end ?? tape.length);
  const search = query.trim().toLowerCase();
  const results = search ? tapes.filter((item) =>
    `${item.name} ${item.zh} ${item.stamp}`.toLowerCase().includes(search)
  ) : tapes;
  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (!saved) return;
        const program = JSON.parse(saved);
        if (Array.isArray(program)) setCues(program.filter((item) => item && validCue(item)));
      } catch {
        setSessionOnly(true);
      }
    });
    return () => cancelAnimationFrame(restore);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTransport((current) => advance(current, cues)), 1000);
    return () => window.clearInterval(timer);
  }, [playing, cues, review]);
  function seek(time: number) {
    const next = Math.max(0, Math.min(tape.length, time));
    setTransport({ index, position: next, playing: playing && next < tape.length });
  }
  function stop() {
    setTransport({ index, position: 0, playing: false });
  }
  function togglePlay() {
    if (ended && review) {
      setTransport(atCue(cues, review.sequence ? 0 : review.slot, review.sequence));
      return;
    }
    setTransport({ ...transport, position: ended ? 0 : position, playing: !playing });
  }
  function load(next: number, time: number) {
    setTransport({ index: next, position: time, playing: false });
    setEditing(null);
    setPanel("shelf");
    setQuery("");
    setNotice("");
    goTo("cv-deck");
  }
  function showCue(slot: number | null) {
    const cue = slot !== null ? cues[slot] : null;
    setTransport({ index: cue?.tape ?? index, position: cue?.start ?? position, playing: false });
    setEditing(slot);
    setPanel("cue");
    setNotice("");
    goTo("cv-bin");
  }
  function playCut(slot: number, sequence = false) {
    setEditing(null);
    setPanel("shelf");
    setQuery("");
    setNotice("");
    setTransport(atCue(cues, slot, sequence));
    goTo("cv-deck");
  }
  function updateProgram(next: Cue[], message: string) {
    setCues(next);
    setBeforeRemoval(null);
    setNotice(message);
    if (review || editing !== null || panel === "cue") {
      setTransport({ index, position, playing: false });
      setEditing(null);
      setPanel("shelf");
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSessionOnly(false);
    } catch {
      setSessionOnly(true);
    }
  }
  function saveCue(cue: Cue) {
    const next = cues.slice();
    next[editing ?? next.length] = cue;
    updateProgram(next, (zh ? "已保存：" : "Saved: ") + cue.name);
    setTransport({ index, position: cue.start, playing: false });
    if (editing !== null) goTo("cv-program");
  }
  function addScenes(shots: readonly (typeof frame)[]) {
    const additions = shots.map(([start, en, cn]) => ({ tape: index, start, end: start + 8, name: zh ? cn : en }));
    updateProgram([...cues, ...additions], zh ? "已添加片段：" + additions.length : "Added to program: " + additions.length);
  }
  function move(slot: number, by: number) {
    const next = cues.slice();
    next[slot] = cues[slot + by];
    next[slot + by] = cues[slot];
    updateProgram(next, cues[slot].name + (zh ? " 已移到第 " : " moved to #") + (slot + by + 1));
  }
  const duration = cues.reduce((sum, cue) => sum + cue.end - cue.start, 0);
  let latest = cues.length - 1;
  while (latest >= 0 && cues[latest].tape !== index) latest--;
  const field = s.field;
  return (
    <main lang={zh ? "zh-CN" : "en"} className={s.desk + " min-h-screen bg-[#100f14] font-mono text-sm text-[#efeee6] tabular-nums [&_button]:cursor-pointer [&_button]:touch-manipulation [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#00ffff]"}>
      <header className="border-b border-[#46434d] bg-[#08080b]">
        <div className="mx-auto flex max-w-[1224px] flex-wrap items-center justify-between gap-x-4 px-4 py-3 sm:px-8">
          <h1 className="flex items-center gap-3 text-lg font-black tracking-tight italic sm:text-2xl">
            <span className="flex h-6 w-10 -skew-x-12 gap-0.5" aria-hidden="true">
              {["#ffe565", "#ff8364", "#ff4388", "#52eef6"].map((color) => <i key={color} className="flex-1" style={{ backgroundColor: color }} />)}
            </span>
            {zh ? "海岸录像档案" : "COASTAL VIDEO"}
          </h1>
          <nav className="flex flex-wrap items-center gap-x-5 text-xs uppercase tracking-wider">
            <a href="#cv-deck">{zh ? "甲机" : "Deck A"}</a>
            <a href="#cv-scenes">{zh ? "分镜" : "Scenes"}</a>
            <a href="#cv-catalog">{zh ? "片库" : "Catalog"}</a>
            <a href="#cv-program" className="text-[#ffe465]">{zh ? "节目单" : "Program"} [{cues.length}]</a>
          </nav>
          <Link href="/styles/vhs-aesthetic" className="text-xs text-[#b5f9ff] underline underline-offset-4">{zh ? "风格指南" : "Style guide"}</Link>
        </div>
      </header>
      <div className={s.wrap}>
        <div className={s.rail}>
          <span>{zh ? "甲机 / 模拟回放" : "Deck A / Playback simulator"}</span>
          <span>{zh ? "海岸公路系列" : "Coast Road Series"} &nbsp; 1987–93</span>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.72fr_1fr]">
          <section id="cv-deck" tabIndex={-1} aria-label={zh ? "回放机" : "Playback deck"} className={s.chassis}>
            <div className={s.tube}>
              <div key={index} className={s.expose}>
                <div className={s.camera} style={{ transform: "scale(1.045) translateX(" + (Math.round(180 * Math.sin((position - 3227) / 15)) / 100) + "%)" }}>
                  <Frame tape={index} time={position} />
                </div>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_45px_#050210aa]" />
              <div aria-hidden="true" className="absolute inset-x-0 bg-[repeating-linear-gradient(178deg,#d1fcff55_0_1px,#05091066_1px_2px,transparent_3px_5px)]"
                style={{ top: tracking > 0 ? (98 - tracking) + "%" : "2%", height: Math.abs(tracking) + "%" }} />
              <div className="absolute inset-[6%] flex flex-col justify-between text-[clamp(11px,3cqw,23px)] leading-none font-bold text-white [text-shadow:1px_2px_2px_#000]">
                <div className="flex justify-between">
                  <span className={playing ? "text-[#96ffad]" : ""}>{playing ? "PLAY" : ended ? "END" : "STILL"}</span>
                  <span>{tape.mode} &nbsp; A-0{index + 1}</span>
                </div>
                <h2 aria-live="polite" className={s.burn} data-hidden={playing || !!review || ended}
                  style={{ textShadow: (-1 - Math.abs(tracking) / 2) + "px 0 #00ffff, " + (1 + Math.abs(tracking) / 2) + "px 1px #ff00ff, 2px 4px #180b2e" }}>
                  {title}
                </h2>
                <div className="flex justify-between">
                  <span>{tape.stamp}</span><span className="text-[#fff982]">{stamp(position)}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-[#0b0b0e] px-3 text-xs sm:text-sm">
              <span className="text-[#fff982]">{stamp(position)}</span>
              <div className="relative flex items-center">
                <input type="range" min="0" max={tape.length} value={position} onChange={(e) => seek(+e.currentTarget.value)}
                  aria-label={zh ? "回放位置" : "Tape position"} aria-valuetext={stamp(position)}
                  className="h-11 w-full min-w-0 cursor-pointer accent-[#ffe465]" />
                {cues.map((cue, i) => cue.tape === index && <span aria-hidden="true" className={s.pin} key={i}
                  style={{ left: cue.start / tape.length * 100 + "%", width: (cue.end - cue.start) / tape.length * 100 + "%" }} />)}
              </div>
              <span className="text-[#c9c7d2]">{stamp(tape.length)}</span>
            </div>
            <div className="mt-2 grid grid-cols-[1fr_1.45fr_1fr_1fr] gap-1 bg-black p-1">
              <button type="button" className={key} disabled={position === 0} onClick={() => seek(position - 30)}>
                <svg aria-hidden="true" viewBox="0 0 24 16" className="hidden w-5 fill-current sm:block"><path d="M12 0L0 8l12 8zm12 0L12 8l12 8z" /></svg>
                −30{zh ? "秒" : "s"}
              </button>
              <button type="button" onClick={() => {
                togglePlay();
              }} className={s.play}>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 fill-current"><path d={playing ? "M1 0h5v16H1zm9 0h5v16h-5z" : "M1 0l14 8-14 8z"} /></svg>
                {playing ? (zh ? "暂停" : "PAUSE") : ended ? (zh ? "重播" : "REPLAY") : (zh ? "播放" : "PLAY")}
              </button>
              <button type="button" className={key} disabled={ended} onClick={() => seek(position + 30)}>
                +30{zh ? "秒" : "s"}
                <svg aria-hidden="true" viewBox="0 0 24 16" className="hidden w-5 fill-current sm:block"><path d="M0 0l12 8L0 16zm12 0l12 8-12 8z" /></svg>
              </button>
              <button type="button" className={key} disabled={!playing && position === 0 && !review} onClick={() => stop()}>
                <span aria-hidden="true" className="hidden size-3 bg-current sm:block" />{zh ? "停止" : "STOP"}
              </button>
            </div>
              {review && <a href="#cv-program" className="inline-flex min-h-11 items-center text-xs text-[#ffe465] underline underline-offset-4">
                {zh ? "返回节目单" : "Return to program"} ↓
              </a>}
            <div className={s.readout}>
              <span className="min-w-0 wrap-anywhere">
                <i data-running={playing} />
                {review && cut ? <>{review.sequence ? (zh ? "节目" : "PGM") : (zh ? "预览" : "CUE")} {review.slot + 1} / {cut.name} &nbsp; −{stamp(cut.end - position)}</> :
                  <>0{shot + 1} / {zh ? frame[2] : frame[1]} &nbsp; · &nbsp; {zh ? "磁迹" : "TRK"} {tracking > 0 && "+"}{tracking}</>}
              </span>
              {review ? <button type="button" onClick={() => setTransport({ index, position, playing: false })}>{zh ? "退出预览" : "Exit review"}</button> :
                <button type="button" onClick={() => panel === "cue" ? goTo("cv-bin") : showCue(null)}>+ {zh ? "定位点" : "Cue point"}</button>}
            </div>
          </section>
          <aside className="min-w-0" id="cv-bin" tabIndex={-1}>
            <div key={index} className={s.cassette}>
              <Cassette index={index} progress={progress} position={position} />
            </div>
            <div className="my-3 grid grid-cols-3 border-b border-[#56545c] text-xs tracking-wider uppercase">
              {(["shelf", "cue", "signal"] as const).map((item, i) => (
                <button key={item} type="button" aria-pressed={panel === item} onClick={() => {
                  if (panel === item) return;
                  if (item === "cue") showCue(null);
                  else { setPanel(item); setEditing(null); }
                }} className="min-h-11 border-b-2 border-transparent text-[#c6c4cd] uppercase hover:text-white aria-pressed:border-[#56ebed] aria-pressed:text-[#76ffff]">
                  {(zh ? ["带库", "定位点", "信号"] : ["Tape bin", "Cue point", "Signal"])[i]}
                </button>
              ))}
            </div>
            {panel === "shelf" && (
              <section aria-label={zh ? "带库" : "Tape bin"}>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} mb-3 w-full`}
                  placeholder={zh ? "搜索片名或年份" : "Search title or year"} aria-label={zh ? "搜索片名或年份" : "Search title or year"} />
                {tapes.map((item, i) => results.includes(item) && (
                  <button key={item.name} aria-pressed={index === i} disabled={index === i} type="button" onClick={() => load(i, 0)}
                    className="group grid min-h-12 w-full grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-[#46434d] px-2 text-left text-xs hover:bg-[#27252e] aria-pressed:bg-[#ede5cc] aria-pressed:text-[#100f14]">
                    <span className="border-l-[5px] pl-2" style={{ borderColor: item.stripe }}>A-0{i + 1}</span>
                    <span className="text-sm font-bold uppercase group-hover:underline">{zh ? item.zh : item.name}</span>
                    <span>{index === i ? (zh ? "已装入" : "LOADED") : stamp(item.length)}</span>
                  </button>
                ))}
                {!results.length && <p role="status" className="py-4">{zh ? "未找到录像带。" : "No matching tapes."}</p>}
              </section>
            )}
            {panel === "cue" && <CueEditor key={index + ":" + editing} index={index} position={position} zh={zh}
              cue={editing === null ? undefined : cues[editing]} onSave={saveCue}
              onCancel={() => { setEditing(null); setPanel("shelf"); }} />}
            {panel === "signal" && (
              <section>
                <label className="grid gap-2 py-3 text-[#7bffff]">{zh ? "磁迹校准" : "TRACKING"} / {tracking > 0 ? "+" : ""}{tracking}
                  <input type="range" min="-8" max="8" value={tracking} onChange={(e) => setTracking(+e.target.value)} className="h-11 w-full accent-[#7bffff]" />
                </label>
                <button type="button" className={`${key} w-full`} disabled={!tracking} onClick={() => setTracking(0)}>{zh ? "对齐磁迹" : "ALIGN TRACKING"}</button>
                <p className="mt-5 leading-relaxed text-[#c4c0ca]">{zh ? "负值扰动画面上沿，正值扰动下沿。刻度归零后干扰带消失，扫描线保留。" : "Negative offsets disturb the top edge, positive offsets the bottom. At zero the dropout clears; scanlines remain."}</p>
              </section>
            )}
            {latest >= 0 && !review && <button type="button" className="min-h-11 w-full text-left text-[#ffe465] underline wrap-anywhere" onClick={() => load(index, cues[latest].start)}>
              {zh ? "跳至" : "Go to"} {stamp(cues[latest].start)} / {cues[latest].name}
            </button>}
          </aside>
        </div>
        <div className={s.feedback}>
          <span role="status">{notice || (zh ? "选择分镜或标记入点与出点，编排自己的放映顺序。" : "Pick a scene or mark your own in and out points to build a program.")}</span>
          <a href="#cv-program">{zh ? "查看节目单" : "View program"} [{cues.length}] ↓</a>
        </div>
        <section id="cv-scenes" className={s.section}>
          <div className={s.rail}><span>01 / {zh ? "接触印样" : "Contact prints"}</span><span>A-0{index + 1} &nbsp; {tape.stock} / {tape.mode}</span></div>
          <div className={s.heading}>
            <h2>{zh ? "分镜带" : "Scene strip"}</h2>
            <button type="button" className={key} onClick={() => addScenes(roll.shots)}>{zh ? "添加四段 / 32 秒" : "+ Add all four / 32s"}</button>
          </div>
          <p className={s.hint}>{zh ? "选取画面定位。按下方加号，加入该镜头的前八秒。" : "Select a frame to cue the deck. Use + to keep its first eight seconds."}</p>
          <div className={s.strip}>
            {roll.shots.map((item, i) => {
              const [start, en, cn] = item;
              return <div key={start} className={s.print}>
                <button type="button" aria-current={i === shot} onClick={() => load(index, start)}>
                  <span className="relative block aspect-[8/5] overflow-hidden"><Frame tape={index} time={start} /></span>
                  <span className="flex flex-wrap justify-between gap-1 px-2 py-3"><b>0{i + 1}</b>{stamp(start)}</span>
                  <strong>{zh ? cn : en}</strong>
                </button>
                <button className={s.add} type="button" onClick={() => addScenes([item])}>+ {zh ? "加入 8 秒" : "Add 8s"}</button>
              </div>;
            })}
          </div>
          <div className={s.feedback}>
            <span>{notice}</span><a href="#cv-program">{zh ? "节目单" : "Program"} [{cues.length}] ↓</a>
          </div>
          <article className={s.sheet}>
            <div>
              <div className={s.byline}><span>{zh ? "海岸录像 / 编目卡" : "Coastal Video / Catalog card"}</span><span>A-0{index + 1}</span></div>
              <h3>{title}</h3>
              <p className="font-bold uppercase">{roll.place[zh ? 1 : 0]} &nbsp; / &nbsp; {tape.stamp}</p>
              <p className={s.copy}>{roll.note[zh ? 1 : 0]}</p>
              <div className={s.byline}><span>{tape.stock} · {tape.mode} · {stamp(tape.length)}</span><span>VHS / NTSC</span></div>
            </div>
            <figure className={s.photo}>
              <div className="relative aspect-[8/5]"><Frame tape={index} time={frame[0]} /></div>
              <figcaption><b>0{shot + 1} / {zh ? frame[2] : frame[1]}</b><br />{zh ? frame[4] : frame[3]}</figcaption>
            </figure>
          </article>
        </section>
        <section id="cv-catalog" className={s.section}>
          <div className={s.rail}><span>02 / {zh ? "封套原画" : "Sleeve artwork"}</span><span>{zh ? "选取封套装带" : "Select a sleeve to load"}</span></div>
          <div className={s.heading}><h2>{zh ? "海岸片库" : "The collection"}</h2><span>1987—1993</span></div>
          <div className={s.shelf}>
            {tapes.map((item, i) => {
              const cover = rolls[i].shots[[1, 2, 2, 1, 1, 1][i]];
              return <button key={item.name} type="button" className={s.sleeve} onClick={() => load(i, cover[0])}>
                <span className={s.spine} style={{ backgroundColor: item.stripe }}>COASTAL VIDEO &nbsp; / &nbsp; A-0{i + 1}</span>
                <span className={s.cover}>
                  <span className="flex justify-between"><span>{item.stamp.slice(-4)}</span><span>VHS</span></span>
                  <span className="relative block aspect-[8/5] overflow-hidden"><Frame tape={i} time={cover[0]} /></span>
                  <strong>{zh ? item.zh : item.name}</strong>
                  <span style={{ borderColor: item.stripe }} className="flex flex-wrap justify-between gap-1 border-t-[7px] pt-2">
                    <span>{item.stock} / {item.mode}</span><b>{zh ? "装带" : "Load"} ↗</b>
                  </span>
                </span>
              </button>;
            })}
          </div>
        </section>
        <section id="cv-program" tabIndex={-1} className={s.section}>
          <div className={s.rail}><span>03 / {zh ? "剪辑单" : "Edit decision list"}</span><span>{cues.length} {zh ? "段" : "cuts"} / {stamp(duration)}</span></div>
          <div className={s.heading}>
            <h2>{zh ? "我的节目单" : "My program"}</h2>
            <button type="button" disabled={!cues.length} className={s.play} onClick={() => playCut(0, true)}>{zh ? "播放节目单" : "Play program"}</button>
          </div>
          <p className={s.hint}>{sessionOnly ? (zh ? "浏览器存储不可用。节目单只保留至刷新。" : "Storage unavailable. Cuts last until refresh.") : (zh ? "节目单自动保存在此浏览器中。拖动进度条或跳转 30 秒可返回原带。" : "Saved in this browser. Scrub or skip 30 seconds to leave a review and return to the source tape.")}</p>
          {!cues.length && <div className={s.empty}>
            <div className={s.leader} aria-hidden="true"><span>8</span></div>
            <div><h3>{zh ? "还没有片段" : "No cuts yet"}</h3>
              <p>{zh ? "从分镜带添加八秒，或在甲机上标记任意长度的片段。" : "Keep eight seconds from a scene or mark a longer take on Deck A."}</p>
              <div className="mt-4 flex flex-wrap gap-3"><a href="#cv-scenes" className={key}>{zh ? "选择分镜" : "Browse scenes"}</a>
                <button type="button" className={key} onClick={() => showCue(null)}>{zh ? "标记片段" : "Mark a cut"}</button></div>
            </div>
          </div>}
          <ol>
            {cues.map((cue, slot) => {
              const source = tapes[cue.tape];
              return <li key={slot} className={s.row} aria-current={review?.slot === slot}>
                <button className={s.still} type="button" onClick={() => load(cue.tape, cue.start)}>
                  <Frame tape={cue.tape} time={cue.start} /><span>{zh ? "跳至" : "Go to"} #{slot + 1}</span>
                </button>
                <div className="min-w-0">
                  <span style={{ color: source.stripe }}>A-0{cue.tape + 1} / {zh ? source.zh : source.name}</span>
                  <h3>{cue.name}</h3>
                  <p>{stamp(cue.start)} – {stamp(cue.end)}</p>
                </div>
                <div className={s.actions}>
                  <button type="button" className={s.play} onClick={() => playCut(slot)}>{zh ? "预览" : "Review"}</button>
                  <button type="button" className={key} onClick={() => showCue(slot)}>{zh ? "编辑" : "Edit"}</button>
                  <button type="button" className={key} disabled={!slot} aria-label={(zh ? "上移 " : "Move up ") + cue.name} onClick={() => move(slot, -1)}>↑</button>
                  <button type="button" className={key} disabled={slot === cues.length - 1} aria-label={(zh ? "下移 " : "Move down ") + cue.name} onClick={() => move(slot, 1)}>↓</button>
                  <button type="button" className={key} onClick={() => {
                    updateProgram(cues.filter((_, i) => i !== slot), (zh ? "已移除：" : "Removed: ") + cue.name);
                    setBeforeRemoval(cues);
                  }}>{zh ? "移除" : "Remove"}</button>
                </div>
              </li>;
            })}
          </ol>
          <div className={s.feedback}>
            <span>{notice}</span>
            {beforeRemoval && <button type="button" className={key} onClick={() => updateProgram(beforeRemoval, zh ? "已恢复节目单" : "Program restored")}>
              {zh ? "撤销移除" : "Undo removal"}
            </button>}
            {!!cues.length && <button type="button" className={key} onClick={() => {
              updateProgram([], zh ? "已清空节目单" : "Program cleared");
              setBeforeRemoval(cues);
            }}>{zh ? "清空节目单" : "Clear program"}</button>}
            {!!cues.length && <a href="#cv-scenes">{zh ? "添加分镜" : "Add scenes"} ↑</a>}
          </div>
        </section>
        <details className="mt-8 border-t border-[#49464f] text-[#d7d5dd]">
          <summary className="cursor-pointer py-4 text-xs tracking-[.12em] uppercase">{zh ? "机房笔记 / 字幕与色标" : "Suite notes / Titles & colour bars"}</summary>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2 text-3xl font-bold italic [text-shadow:-2px_0_#00ffff,2px_0_#ff00ff]">{title.toUpperCase()}</p>
              <p>{zh ? "片名用紧排粗斜体。只分离片名的红蓝边缘，日期、计数器与按键保持清晰。" : "Set the title in tight bold italics. Separate colour at the title edges only. Keep the date, counter and keys in register."}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              {[["#ff00ff", "Warm edge", "暖边"], ["#00ffff", "Cool edge", "冷边"], ["#ffe465", "Play", "播放"], ["#ede5cc", "Label", "纸签"]].map(([color, en, cn]) => (
                <div key={color} className="border-l-[10px] pl-3" style={{ borderColor: color }}>
                  <dt>{zh ? cn : en}</dt><dd>{color}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      </div>
      <section className={s.end}>
        <div className={s.horizon} aria-hidden="true"><Frame tape={1} time={5980} /></div>
        <div className={s.wrap}>
          <p>COASTAL VIDEO &nbsp; / &nbsp; {zh ? "片尾" : "END OF TAPE"}</p>
          <h2>{zh ? "看完了，" : "Be kind."}<br />{zh ? "请倒带。" : "Rewind."}</h2>
          <button type="button" className={s.play} onClick={() => load(index, 0)}>
            <svg aria-hidden="true" viewBox="0 0 24 16" className="w-5 fill-current"><path d="M12 0L0 8l12 8zm12 0L12 8l12 8z" /></svg>
            {zh ? "倒带到开头" : "Rewind tape"} A-0{index + 1}
          </button>
        </div>
      </section>
      <div className={s.wrap}>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#49464f] py-4 text-xs text-[#c9c7d2]">
          <div className="flex items-center gap-4">
            <span className="flex h-5" aria-hidden="true">{["#fff", "#ffff00", "#00ffff", "#00ff00", "#ff00ff", "#5050ff", "#ff3030"].map((color) => <i key={color} className="w-3" style={{ backgroundColor: color }} />)}</span>
            {zh ? "静帧模拟 · 无声音" : "ILLUSTRATED STILLS / NO AUDIO"}
          </div>
          <nav className="flex gap-6"><Link href="/styles" className="py-3 underline">{zh ? "风格目录" : "All styles"}</Link><Link href="/" className="py-3 underline">StyleKit</Link></nav>
        </footer>
      </div>
    </main>
  );
}
