import { useEffect, useState } from "react";
import { PlanDrawing } from "./_woods";
import styles from "./garden.module.css";

export const sites = [
  {
    id: "patterns", ja: "砂紋", en: "The dry garden", zh: "白砂庭", x: 116, y: 327,
    way: "Sit on the veranda. From here, two stones at your feet and one on the far side of the gravel fit in a single glance.",
    wayZh: "坐在廊下，眼前的双石和白砂那头的一块独石，恰好能收进同一眼里。",
    ask: "Which two stones would you leave together?", askZh: "哪两块石头，你舍不得分开？",
    print: "", box: "0 0 900 570",
  },
  {
    id: "path", ja: "飛石", en: "The moss path", zh: "苔间小径", x: 234, y: 251,
    way: "Leave by the east end of the veranda. A line of stepping stones turns into the cedars just before the lantern.",
    wayZh: "从东边走下回廊，沿飞石前行。还没走到石灯笼，小径就拐进了杉林。",
    ask: "Where did your stride shorten?", askZh: "走到哪一步，你放慢了脚步？",
    print: "zg-path-print", box: "0 0 510 610",
  },
  {
    id: "pond", ja: "池畔", en: "The pond crossing", zh: "池畔木桥", x: 541, y: 267,
    way: "Follow the south bank to the foot of the bridge. Here you can compare the marks in the sand with the surface of the pond.",
    wayZh: "沿南岸走到桥脚。眼前的水面，像不像刚才耙过的白砂？",
    ask: "Which line did you follow across the water?", askZh: "你循着哪一道水纹，望到了对岸？",
    print: "zg-pond-print", box: "0 0 1200 484",
  },
  {
    id: "window", ja: "丸窓", en: "The round window", zh: "茶室圆窗", x: 382, y: 84,
    way: "Cross the bridge and turn left into the tea room. The low window is best seen from a seat on the floor.",
    wayZh: "过桥左转，进茶室。圆窗开得低，席地坐下，正好看见远山。",
    ask: "When you looked away, what stayed in the room?", askZh: "目光离开窗外，还有什么留在屋里？",
    print: "zg-window-print", box: "0 0 540 510",
  },
];

export const seasons = [
  {
    id: "spring", ja: "春", en: "Spring", zh: "春日",
    line: "On the low branch, the new leaves are still pale enough to see through.",
    lineZh: "低枝上的新叶还很薄，透得过光。",
  },
  {
    id: "summer", ja: "夏", en: "Summer", zh: "盛夏",
    line: "Look under the maple. Its green is deeper than the moss beneath it.",
    lineZh: "到枫树下看看，叶子的绿已经深过了苔色。",
  },
  {
    id: "autumn", ja: "秋", en: "Autumn", zh: "深秋",
    line: "Two maple leaves have landed on the same stone. One still points back towards the tree.",
    lineZh: "两片枫叶落在同一块石头上，其中一片的叶尖还朝着树。",
  },
  {
    id: "winter", ja: "冬", en: "Winter", zh: "冬日",
    line: "The maple has let go of its leaves. A little snow catches on the cap of the stone lantern.",
    lineZh: "枫叶落尽，石灯笼的笠上，积了一点雪。",
  },
];

export function PlaceTitle({ site, zh }: { site: number; zh: boolean }) {
  const place = sites[site];
  return (
    <h2 className={styles.place}>
      <span className={styles.inscription}><span lang="ja">{place.ja}</span> <span>0{site + 1}</span></span>
      {zh ? place.zh : place.en}
    </h2>
  );
}

export function GardenPlan({ zh, pattern, season, setSeason, stop, setStop }: {
  zh: boolean;
  pattern: string;
  season: number;
  setSeason: (value: number) => void;
  stop: number;
  setStop: (value: number) => void;
}) {
  const place = sites[stop];
  return (
    <section id="plan" className={styles.plan}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2 className={styles.place}>{zh ? "回游庭园图" : "Garden plan"}</h2>
          <p className="mt-3 leading-loose">{zh ? "选一个时节，再点图上的数字探路。" : "Choose a season, then select a number to look ahead."}</p>
        </div>
        <div className={styles.seasons} role="group" aria-label={zh ? "时节" : "Season"}>
          {seasons.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={season === i} onClick={() => setSeason(i)}>
              <span aria-hidden="true" lang="ja">{s.ja}</span>{zh ? s.zh : s.en}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid items-center gap-x-[7%] gap-y-7 md:grid-cols-[1.65fr_1fr]">
        <div className="relative" role="group" aria-label={zh ? "庭园四景" : "Four garden views"}>
          <PlanDrawing pattern={pattern} />
          {sites.map((site, i) => (
            <button
              key={site.id}
              type="button"
              className={styles.pin}
              aria-pressed={stop === i}
              aria-controls="directions"
              aria-label={`0${i + 1} ${zh ? site.zh : site.en}`}
              style={{ left: `${site.x / 660 * 100}%`, top: `${site.y / 490 * 100}%` }}
              onClick={() => setStop(i)}
            >
              <span>0{i + 1}</span>
            </button>
          ))}
        </div>
        <div id="directions" className="max-w-sm">
          <div aria-live="polite" aria-atomic="true">
            <h3 className="text-2xl"><span className="mr-4 text-base tracking-widest">0{stop + 1}</span>{zh ? place.zh : place.en}</h3>
            <p className="mt-4 leading-[1.9] md:min-h-[8em]">{zh ? place.wayZh : place.way}</p>
          </div>
          <a className={styles.action} href={`#${place.id}`}>{zh ? "前往此处" : "Walk here"}<span aria-hidden="true">{stop === 0 ? "↑" : "↓"}</span></a>
        </div>
      </div>
    </section>
  );
}

const durations = [30, 60, 120];

export function WindowSeat({ zh, pattern }: { zh: boolean; pattern: number }) {
  const [duration, setDuration] = useState(60);
  const [left, setLeft] = useState(60000);
  const [end, setEnd] = useState<number | null>(null);
  const running = end !== null;
  const fresh = !running && left === duration * 1000;
  const finished = left === 0;
  const seconds = Math.ceil(left / 1000);

  useEffect(() => {
    if (end === null) return;
    // A deadline keeps the cues aligned even after the tab has been in the background.
    let timeout: number;
    function tick(deadline: number) {
      const ms = Math.max(0, deadline - performance.now());
      setLeft(ms);
      if (ms === 0) setEnd(null);
      else timeout = window.setTimeout(() => tick(deadline), ms % 1000 || 1000);
    }
    timeout = window.setTimeout(() => tick(end), 0);
    return () => window.clearTimeout(timeout);
  }, [end]);

  function reset(length: number) {
    setEnd(null);
    setDuration(length);
    setLeft(length * 1000);
  }

  function toggle() {
    if (end !== null) {
      setLeft(Math.max(0, end - performance.now()));
      setEnd(null);
    } else {
      const ms = finished ? duration * 1000 : left;
      setLeft(ms);
      setEnd(performance.now() + ms);
    }
  }

  const middle = zh
    ? ["沿着窗的圆边，慢慢绕回起点。", "从左到右，顺着两道木格看过去。", "循着山脊的起伏，看到屋檐为止。"]
    : ["Trace the rim of the window until you come back to where you began.", "Follow the two wooden rails from the left edge to the right.", "Ride the curve of the hills down towards the roof."];
  const cues = zh
    ? ["让肩膀放松，把目光停在最近的一丛草上。", middle[pattern], "放开视线，同时看看远山和近处的窗框。"]
    : ["Let your shoulders drop. Rest your eyes on the nearest blades of grass.", middle[pattern], "Soften your gaze. Take in the far ridge and the near frame together."];
  const cue = Math.floor((1 - left / (duration * 1000)) * 3);
  const start = zh ? "开始静坐" : "Begin sitting";
  const pause = zh ? "暂停" : "Pause";
  const resume = zh ? "继续" : "Resume";
  const repeat = zh ? "再坐一次" : "Sit again";

  return (
    <div className="mt-6">
      <p aria-live="polite" className={`${styles.prose} min-h-[5.7em]`}>
        {fresh ? (zh ? "席地坐下。选一段时间，跟着三句提示，从窗边看到远山。" : "Take a seat. Three quiet prompts will guide your eyes from the sill to the hills beyond.")
          : finished ? (zh ? "时间到了。闭一闭眼，试着想起窗外的一处细节。" : "Your sitting is over. Close your eyes for a moment. What can you still see?")
          : cues[cue]}
      </p>
      <div role="group" aria-label={zh ? "静坐时长" : "Sitting length"} className="flex flex-wrap gap-x-6">
        {durations.map((n) => (
          <button type="button" key={n} disabled={running} aria-pressed={duration === n} className={styles.choice} onClick={() => reset(n)}>
            {n === 30 ? (zh ? "30 秒" : "30 sec") : `${n / 60} ${zh ? "分钟" : "min"}`}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span role="timer" className="text-3xl tabular-nums tracking-wide">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
        <button type="button" className={styles.action} onClick={toggle}>{running ? pause : finished ? repeat : fresh ? start : resume}</button>
        <button type="button" className={styles.action} onClick={() => reset(duration)} disabled={fresh}>{zh ? "重置" : "Reset"}</button>
      </div>
    </div>
  );
}
