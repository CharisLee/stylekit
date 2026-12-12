import { useState, useSyncExternalStore } from "react";
import { plates } from "./_journal";
import { Print } from "./_engravings";
import s from "./folio.module.css";

const recordFields = [
  ["latin", "植物学名", "Botanical name"],
  ["date", "采集日期", "Collection date"],
  ["locality", "生境与地点", "Habitat and locality"],
  ["collector", "采集人", "Collector"],
  ["notes", "观察手记", "Field notes"],
] as const;

type Label = Record<(typeof recordFields)[number][0], string> & { index: number };
const shelf = "stylekit.glasshouse.label.v1";
const blank = { latin: "", date: "", locality: "", collector: "", notes: "" };

export function choose(index: number, draft?: Label): Label {
  const plant = plates[index];
  return { ...(draft ?? blank), index, latin: plant.latin + " " + plant.author };
}

function listen(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(shelf, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(shelf, update);
  };
}

function readLabel() {
  try {
    return localStorage.getItem(shelf);
  } catch {
    return null;
  }
}

function parseLabel(value: string | null): Label | null {
  if (!value) return null;
  try {
    const label = JSON.parse(value);
    if (Number.isInteger(label?.index) && plates[label.index] &&
        recordFields.every(([key]) => typeof label[key] === "string")) return label;
  } catch {
    return null;
  }
  return null;
}

export function Register({ zh, draft, setDraft, tab, setTab }: {
  zh: boolean;
  draft: Label;
  setDraft: (label: Label) => void;
  tab: number;
  setTab: (tab: number) => void;
}) {
  const raw = useSyncExternalStore(listen, readLabel, () => null);
  const saved = parseLabel(raw);
  const [error, setError] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const plant = plates[draft.index];
  const tabs = zh ? ["选种", "题签", "登记"] : ["Choose", "Label", "Enter notes"];
  const matching = saved && recordFields.every(([key]) => saved[key] === draft[key]) && saved.index === draft.index;

  function store(label: Label | null) {
    try {
      if (label) localStorage.setItem(shelf, JSON.stringify(label));
      else localStorage.removeItem(shelf);
      window.dispatchEvent(new Event(shelf));
      setError(false);
    } catch {
      setError(true);
    }
    setConfirm(false);
  }

  function open(next: number) {
    setTab(next);
    setConfirm(false);
  }

  return (
    <section id="components" tabIndex={-1} className={s.chapter}>
      <div className={s.omit}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <h2>{zh ? "标本题签" : "The specimen label"}</h2>
          <div role="group" aria-label={zh ? "登记步骤" : "Label sections"} className={s.key}>
            {tabs.map((title, index) => (
              <button key={title} onClick={() => open(index)} aria-pressed={tab === index}>{title}</button>
            ))}
          </div>
        </div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-5 text-base text-[#6b3a3a]" aria-live="polite">
          {saved ? (
            <>
              <span className="[overflow-wrap:anywhere]">{zh ? "本机已存：" : "Kept on this device: "}<i>{saved.latin}</i></span>
              {!matching && <button className={s.line} onClick={() => { setDraft(saved); open(1); }}>{zh ? "载入已存题签" : "Load saved label"}</button>}
            </>
          ) : <span>{zh ? "可在此浏览器中保留一张题签。" : "You can keep one finished label in this browser."}</span>}
          {error && <span role="alert">{zh ? "无法更改本机存档。可先打印题签。" : "Could not change browser storage. You can still print your label."}</span>}
        </div>
      </div>
      <div className="grid items-start gap-9 md:grid-cols-[1fr_1fr] lg:gap-16 print:block">
        <div className={s.omit}>
          {tab === 0 ? (
            <>
              <p className="mb-4 italic">{zh ? "从图录选取学名，保留已写下的手记。" : "Take a name from the index. Your field notes will stay in place."}</p>
              {plates.map((item, index) => (
                <button key={item.number} className="w-full gap-4 border-b border-[#2d4a2d]/20 py-1 text-left" onClick={() => { setDraft(choose(index, draft)); open(2); }}>
                  <span className="w-7 text-sm text-[#6b3a3a]">{item.number}.</span><i>{item.latin}</i>
                </button>
              ))}
            </>
          ) : tab === 2 ? (
            <form className="grid gap-5" onSubmit={event => {
              event.preventDefault();
              open(1);
            }} onReset={() => setDraft({ ...blank, index: draft.index })}>
              {recordFields.map(([key, cn, en]) => (
                <label key={key} className="italic text-[#6b3a3a]">
                  {zh ? cn : en}
                  {key === "notes" ? (
                    <textarea rows={3} className={s.field} value={draft.notes} onChange={event => setDraft({ ...draft, notes: event.target.value })} />
                  ) : (
                    <input className={s.field} value={draft[key]} pattern={key === "latin" ? ".*\\S.*" : undefined} required={key === "latin"} onChange={event => setDraft({ ...draft, [key]: event.target.value })} />
                  )}
                </label>
              ))}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button className={s.action} type="submit">{zh ? "制作题签" : "Set label"}</button>
                <button className={s.line} type="reset">{zh ? "清空" : "Clear fields"}</button>
              </div>
            </form>
          ) : (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {!matching && draft.latin.trim() && <button className={s.action} onClick={() => saved ? setConfirm(true) : store(draft)}>
                {saved ? (zh ? "替换已存题签" : "Replace saved label") : (zh ? "保存题签" : "Save label")}
              </button>}
              <button className={s.line} onClick={() => open(2)}>{zh ? "修改题签" : "Amend label"}</button>
              <button className={s.line} onClick={() => window.print()}>{zh ? "打印题签" : "Print label"}</button>
              {matching && <button className={s.line} onClick={() => setConfirm(true)}>{zh ? "移除存档" : "Remove saved label"}</button>}
              {confirm && saved && (
                <div className="w-full border-t border-[#8b6914]/50 pt-5">
                  <p>{matching ? (zh ? "移除本机存档，保留当前草稿？" : "Remove the saved copy and keep this draft?") : (zh ? "以这张题签替换本机存档？" : "Replace the copy kept on this device?")}</p>
                  <button className={s.line} onClick={() => store(matching ? null : draft)}>{zh ? "确认" : "Confirm"}</button>
                  <button className={s.line + " ml-6"} onClick={() => setConfirm(false)}>{zh ? "取消" : "Cancel"}</button>
                </div>
              )}
            </div>
          )}
        </div>
        <article className={s.paper}>
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#8b6914]/50 pb-4">
            <div className="min-w-0">
              <p className={s.caption}>{plant.family} · {plant.number}</p>
              <h3 className="mt-2 italic">{draft.latin.trim() || (zh ? "未定名" : "Undetermined")}</h3>
            </div>
            <div className="w-1/3 shrink-0"><Print plant={plant} zh={zh} /></div>
          </div>
          <dl className="space-y-4">
            {recordFields.slice(1).map(([key, cn, en]) => (
              <div key={key}>
                <dt className="text-base italic text-[#6b3a3a]">{zh ? cn : en}</dt>
                <dd className="whitespace-pre-wrap">{draft[key] || "—"}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
