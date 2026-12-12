import { useId } from "react";
import s from "./station.module.css";

type Props = {
  color: string;
  platform: number;
  code: string;
  destination: string;
  lift: boolean;
  stage: number;
  zh: boolean;
};

// All signs use the same fixed landmarks, even when the chosen service changes.
export function PlatformCutaway({ color, platform, code, destination, lift, stage, zh }: Props) {
  const id = useId();
  return (
    <svg className={s.platform} viewBox="0 0 780 562" aria-hidden="true" fill="#101d32">
      <defs>
        <pattern id={id} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)">
          <path d="M0 0V13" stroke="#101d32" strokeWidth="4" />
        </pattern>
        <clipPath id={`${id}-track`}><path d="M0 320H780V519H0Z" /></clipPath>
        <g id={`${id}-door`}>
          <path d="M0 0h88v124H0Z" fill="#c3d4de" stroke="#101d32" strokeWidth="5" />
          <rect x="7" y="10" width="28" height="56" rx="6" />
          <rect x="53" y="10" width="28" height="56" rx="6" />
          <path d="M44 0v124" stroke="#101d32" strokeWidth="4" />
          <path d="M8 104h27m18 0h27" stroke="#101d32" strokeWidth="8" />
        </g>
      </defs>
      <path d="M0 0H780V562H0Z" fill="#c3d4de" />
      <path d="M0 123h51V76h48v36h40V31h73v62h45V50h54v75h68v-22h43V39h80v73h24V79h22V60h68v60h66V27h77v95h21v62H0Z" fill="#95afc1" />
      <path d="M0 124H780V160H0Z" fill={`url(#${id})`} />
      <path d="M0 156H552L405 302H780V157H650L509 292H0Z" fill="#f8f7ee" />
      <path d="M0 146H588v18H0Zm0 138H780v54H0Z" />
      <g transform="translate(53 33)">
        <path d="M20 0H253Q277 0 277 22V98H0V20Q0 0 20 0" fill="#101d32" />
        <path d="M122 22h129v14H122Zm0 29h85v10h-85Z" fill="#f8f7ee" />
        <path d="M16 48h61L54 26l10-10 39 39-39 39-10-10 23-22H16Z" fill="#ffda39" />
        <rect x="22" y="95" width="10" height="19" />
        <rect x="247" y="95" width="10" height="19" />
      </g>
      <g stroke="#101d32" strokeWidth="6" fill="none">
        <path d="M351 165v15h19v15h19v15h19v15h19v15h19v15h19v15h19v15M388 122l183 148" />
        <path d="M25 165v118m12-118v118m530-119v120m-12-120v120" />
      </g>
      <path d="M587 40H739V288H587Z" />
      <path d="M602 53h122v93H602ZM602 171h122v96H602Z" fill="#f8f7ee" />
      <path d="M663 53V267M616 88l16-16 16 16M632 75v53m46-19 16 16 16-16m-16 14V70" stroke="#101d32" strokeWidth="6" fill="none" />
      <path d="M616 184h94v83h-94Z" fill="#95afc1" />
      <path d="M663 184v83" stroke="#101d32" strokeWidth="5" />
      <g transform="translate(85 187)">
        <rect width="230" height="74" />
        <rect width="68" height="74" fill={color} />
        <text x="34" y="56" fontSize="54" textAnchor="middle" fontWeight="bold" fill="white">{code}</text>
        <text x="85" y="46" fontSize="26" textLength={zh ? undefined : 125} lengthAdjust="spacingAndGlyphs" fontWeight="bold" fill="#f8f7ee">{destination}</text>
      </g>
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={lift ? "M337 123H663V278H369" : "M337 123L532 278H369"} stroke="#101d32" strokeWidth="26" />
        <path d={lift ? "M337 123H663V278H369" : "M337 123L532 278H369"} stroke="#ffda39" strokeWidth="14" />
        <circle cx="337" cy="123" r="14" fill="#ffda39" stroke="#101d32" strokeWidth="6" />
      </g>
      <path d="M394 256l-31 22 31 22z" fill="#ffda39" />
      <g clipPath={`url(#${id}-track)`}>
        <g className={s.car} data-arrived={stage === 2}>
          <path d="M-56 335H615q58 0 76 62l28 86H-56Z" fill="#f8f7ee" stroke="#101d32" strokeWidth="6" />
          <path d="M-56 435h752l15 37H-56Z" fill={color} />
          <path d="M-56 343H641L665 358H-56Z" fill={color} />
          {[50, 322].map((x) => (
            <g transform={`translate(${x} 355)`} key={x}>
              <use href={`#${id}-door`} />
              <rect x="108" y="12" width="146" height="62" rx="8" />
              <path d="M136 64 178 18m-24 46 42-46" stroke="#40516a" strokeWidth="7" />
            </g>
          ))}
          <path d="M609 363h51q15 0 29 62h-80Z" />
          <circle cx="681" cy="452" r="11" fill="#ffda39" stroke="#101d32" strokeWidth="5" />
          {[32, 225, 302, 445, 593, 654].map((x) => <circle key={x} cx={x} cy="484" r="19" />)}
        </g>
      </g>
      <path d="M0 506H780V562H0Z" />
      <path d="M0 520H780" stroke="#ffda39" strokeWidth="9" strokeDasharray="28 9" />
      <rect x="0" y="280" width="100" height="100" fill="#ffda39" />
      <text x="50" y="358" fontSize="83" textAnchor="middle" fontWeight="bold">{platform}</text>
    </svg>
  );
}

const exits = [
  { id: "01", x: 130, y: 231, mode: ["Steps", "台阶"], name: ["River path", "滨河步道"], distance: 80, instruction: ["Turn left after the ticket office. The path starts at the bottom of the riverside steps.", "过售票处左转，沿台阶下到河边步道。"] },
  { id: "02", x: 430, y: 68, mode: ["Ramp", "坡道"], name: ["Town square", "城镇广场"], distance: 110, instruction: ["Pass the clock and continue straight up the ramp. The square is across the crossing.", "经过大钟，沿正前方的坡道向上走。通过人行横道即到广场。"] },
  { id: "03", x: 714, y: 231, mode: ["Lift", "电梯"], name: ["Bus stands", "公交站"], distance: 60, instruction: ["Turn right beside the bakery. Take the lift to street level for stands 1 to 4.", "在面包店旁右转，乘电梯至街面，前往 1 至 4 号公交站。"] },
] as const;

export function ExitPlan({ zh, active, choose }: { zh: boolean; active: number; choose: (index: number) => void }) {
  const lng = zh ? 1 : 0;
  const exit = exits[active];
  return (
    <div className={s.exitPlan}>
      <figure>
        <svg viewBox="0 0 860 440" fill="#c3d4de" aria-hidden="true">
          <rect width="860" height="440" fill="#e1e7e5" />
          <path d="M-5-1h138L45 454H-5Z" fill="#155cca" />
          {[0,1,2,3].map((n) => <path key={n} d={`M40 ${60+n*85}q6-8 12 0t12 0t12 0`} stroke="white" fill="none" strokeWidth="3" />)}
          <path d="M174 0h147v124H149ZM154 153H314V184H148ZM131 278H252V440H99ZM288 354H415V440H288ZM464 354H609V440H464ZM647 287H860V440H647ZM555 0H685V151H555ZM750 0H860V150H750Z" />
          <rect x="363" y="6" width="133" height="71" fill="#007555" />
          <g stroke="#101d32" strokeWidth="5">
            <path d="M272 188H376V133H484V188H585V324H272Z" fill="#f8f7ee" />
            <path d="M327 216H533V250H327Z" fill="#101d32" />
            <path d="M697 287h73m-73 22h73m-73 22h73m-73 22h73" />
          </g>
          <path d="M385 98H475" stroke="#101d32" strokeWidth="21" strokeDasharray="6 8" />
          <path key={exit.id} className={s.path} d={`M430 297V231H${exit.x}V${exit.y}`} stroke="#101d32" strokeWidth="25" fill="none" />
          <path d={`M430 297V231H${exit.x}V${exit.y}`} stroke="#ffda39" strokeWidth="11" fill="none" />
          <circle cx="430" cy="297" r="17" fill="#ffda39" stroke="#101d32" strokeWidth="7" />
          {exits.map(({ id, x, y }) => <g key={id} transform={`translate(${x} ${y})`}>
            <rect x="-38" y="-34" width="76" height="68" fill={exit.id === id ? "#ffda39" : "#f8f7ee"} stroke="#101d32" strokeWidth="5" />
            <text textAnchor="middle" y="14" fill="#101d32" fontSize="39" fontWeight="bold">{id}</text>
          </g>)}
          <text x="430" y="393" fontWeight="bold" textAnchor="middle" fill="#101d32" fontSize="35">{zh ? "潮汇站" : "Tidecross"}</text>
        </svg>
        <figcaption role="status" className="p-5 text-lg font-bold leading-snug">{exit.id} · {exit.instruction[lng]}</figcaption>
      </figure>
      <div role="group" aria-label={zh ? "选择出口" : "Choose exit"}>
        {exits.map(({ id, name, mode, distance }, i) => (
          <button type="button" key={id} aria-pressed={i === active} onClick={() => choose(i)}>
            <b>{id}</b>
            <span><strong>{name[lng]}</strong>{mode[lng]} · {distance} {zh ? "米" : "m"}</span>
            <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden fill="currentColor" style={{ transform: `rotate(${(i - 2) * 90}deg)` }}><path d="M3 20h28L20 9l6-6 20 21-20 21-6-6 11-11H3Z" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
