import styles from "./garden.module.css";

// The plan, the long views and the small print in the notebook share one set of woodcuts.
const stone = "/styles/zen-garden.svg#shelf";
const moss = "/styles/zen-garden.svg#moss";

export function Woodcuts() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <linearGradient id="zg-mist" x2="0" y2="1">
          <stop stopColor="var(--hill)" />
          <stop offset="1" stopColor="#f5f3ee" stopOpacity=".08" />
        </linearGradient>
        <linearGradient id="zg-water" x2="0" y2="1">
          <stop stopColor="#799d91" stopOpacity=".42" />
          <stop offset=".72" stopColor="#799d91" stopOpacity=".08" />
          <stop offset="1" stopColor="#f5f3ee" stopOpacity="0" />
        </linearGradient>
        <pattern id="zg-speckle" width="53" height="31" patternUnits="userSpaceOnUse">
          <path d="M1 4l3-2m7 21 4-1m3-8 2-1m11 8 3-2m2 7h2m-1-21 2 1m6 8 5-1" fill="none" stroke="#566048" strokeWidth="1.5" opacity=".36" />
        </pattern>
        <g id="zg-grass" fill="#58684c">
          <path d="M0 0Q-5-27-28-34-7-32 2 0M4 0Q-1-38 9-54 2-20 7 0M9 0Q17-25 29-25 15-15 12 0M-4 0Q-14-18-31-12-11-13-8 0M5 0Q-9-39-15-41 0-28 5 0" />
          <path stroke="#8a906a" fill="none" d="M-3-1Q-12-28-20-40M11-1Q29-16 35-10M9 0Q10-36 26-47" />
        </g>
        <g id="zg-cedar">
          <path fill="currentColor" d="M0-97l3 17 6 13-5-2 9 17-6-2 9 14-9-1 14 16-7-1 9 12-7-2 5 8-18-5L1 0h-2l-1-15-19 6 7-9-10 3 14-16-8 3 12-17-8 4 10-18-6 3 7-17-4 2z" />
          <path stroke="#f5f3ee" opacity=".32" fill="none" d="M0-77v56m-11-21 10-9m-17 34L-3-27m5-11 10 6" />
        </g>
        <g id="zg-grove" fill="currentColor">
          <use href="#zg-cedar" transform="translate(12) scale(.82 .56)" />
          <use href="#zg-cedar" transform="translate(40) scale(1 1.03)" />
          <use href="#zg-cedar" transform="translate(62 6) scale(.91 .74)" />
          <use href="#zg-cedar" transform="translate(79 -2) scale(.85 .94)" />
          <use href="#zg-cedar" transform="translate(103 5) scale(1 .59)" />
        </g>
        <g id="zg-needles">
          <path fill="#425543" d="M-69 3q-3-10 10-12l-6-3 14-3q2-9 19-8l-4-4 10 1q8-12 24-7l-2-4 14 6q12-6 22 4l4-4 2 6q17 0 17 11l8-1-2 5q18 5 9 12l6 2-24 1-4 4-15-1Q17 14-4 8l-14 4-9-5-20 1-4-3-21 2z" />
          <path fill="#74835d" d="M-69 1q3-10 14-9l-3-4 10-1q9-12 22-7 0-12 25-12l14 6q13-4 19 3 14-1 19 11l-15-3-19 6-9-3-10 5-8-5-20 8-9-4-13 6z" />
          <path stroke="#a8ab7c" strokeWidth="2" strokeDasharray="4 3 2 5" fill="none" d="M-52-9l19-7 6 4m0-7 17-8 19 6m9 4 10-3 15 3m-33 14 12 1 21-6" />
          <path stroke="#354838" fill="none" d="M-50 5l23-10 19 9 17-9 17 5m-87 3 12-6 5 3 6-4m54-4 7-4 10 3m8 3 12 1" />
          <path className={styles.snow} fill="#fcfaf5" d="M-65-9q8-9 20-8 10-12 18-9 15-16 35-5 19-4 32 8l13 8-23-3-12 4-14-6-28 4-3-3-16 8z" />
        </g>
        <g id="zg-pine">
          <path fill="#403e34" d="M-25 1q24-13 9-52l-33-28 6-20 34-16 6-26 24-17-16 16-6 33-35 15-2 13 35 24 14 39L27 3 3-4z" />
          <path fill="#817860" d="M-15-8q12-20 1-45l-30-28 5-14 33-17-34 22 1 9 31 26q14 28-7 47" />
          <path stroke="#414534" strokeWidth="5" fill="none" d="M-12-51L25-75l32 3 31-22M-40-91l-39-19-26-2m95 6 58-16 18-9M-1-127l-27-14" />
          <path stroke="#414534" strokeWidth="2" fill="none" d="M36-73l-3-21m43 6 28-3M-78-107l26-21M15-114l20-29m-75 55-25 24-32 4" />
          <use href="#zg-needles" transform="translate(-92 -111) scale(.94 .85)" />
          <use href="#zg-needles" transform="translate(60 -126) scale(.89 .93)" />
          <use href="#zg-needles" transform="translate(5 -151) scale(.86)" />
          <use href="#zg-needles" transform="translate(-98 -63) scale(.68 .6)" />
          <use href="#zg-needles" transform="translate(78 -87) scale(.85 .73)" />
          <use href="#zg-needles" transform="translate(18 -88) scale(.52 .49)" />
        </g>
        <path id="zg-leaf" d="M0 0l-11-1 3-2-9-9 12 4-2-9 5 3 4-13 3 13 6-5-2 12 12-6-7 10 3 2L4 1 2 8z" />
        <g id="zg-spray">
          <path fill="none" stroke="#70674f" strokeWidth="1.5" d="M0 0l25 19 58 7m-48-6 10 21m7-19 12-13m4 16 15 18m-59-25-12 18" />
          <g fill="var(--leaf)" className={styles.foliage}>
            <use href="#zg-leaf" transform="translate(42 35) rotate(168) scale(.88)" />
            <use href="#zg-leaf" transform="translate(60 14) rotate(47) scale(.76)" />
            <use href="#zg-leaf" transform="translate(80 40) rotate(129)" />
            <use href="#zg-leaf" transform="translate(78 26) rotate(60) scale(.8)" />
            <use href="#zg-leaf" transform="translate(14 36) rotate(205) scale(.78)" />
            <use href="#zg-leaf" fill="var(--bud)" transform="translate(32 23) rotate(80) scale(.58)" />
          </g>
          <path className={styles.snow} stroke="#fff" strokeWidth="4" d="M19 12l8 5 37 5" />
        </g>
        <g id="zg-bough">
          <path fill="#494737" d="M-5-6q66 52 139 47l94-46-79 47 85 6 71-22-66 26-93-3-58 8L-9 14z" />
          <path stroke="#534f3f" strokeWidth="3" d="M87 52l81 43 43 1M19 23l61 79 43 13m69-69 61 40 45 6m-20-54 56 13" fill="none" />
          <use href="#zg-spray" transform="translate(208 46) rotate(-9)" />
          <use href="#zg-spray" transform="translate(154 36) rotate(-58) scale(.82)" />
          <use href="#zg-spray" transform="translate(109 54) rotate(19) scale(.97)" />
          <use href="#zg-spray" transform="translate(160 91) rotate(-7)" />
          <use href="#zg-spray" transform="translate(246 81) rotate(8) scale(.88)" />
          <use href="#zg-spray" transform="translate(280 39) rotate(-16) scale(.8)" />
          <use href="#zg-spray" transform="translate(57 38) scale(1.26)" />
          <use href="#zg-spray" transform="translate(72 95) rotate(18) scale(.94)" />
          <use href="#zg-spray" transform="translate(42 54) rotate(60) scale(1.2)" />
        </g>
        <g id="zg-lantern">
          <path fill="#666b5b" d="M-52 0l8-16 18-3 5-9 7-3 2-66-19-3-6-13 12-4-2-51-35 1 34-15 19-23-4-9 3-10 10-10 10 11 3 10-3 8 20 24 34 15-38-1-2 50 14 5-6 12-18 4 3 66 12 5 2 6 16 4 6 15z" />
          <path fill="#aca68f" d="M-52 0l9-15 27-3 6-10 1-68 11-1 1 84-17 10zM-38-112l13-5 39 1-4 8-39 2zM-25-161h34l-1 41h-31zM-62-167l36-17 17-19h12l-5 19-13 13zM-12-212l1-9 11-12-4 18 3 5z" />
          <path fill="#303d35" d="M-26-168h52v8h-52zM-17-154h19v27h-19zM15-151l7-3v25l-7 2zM-24-120h47l10 8h-60zM-30-103l60-2-17 8-26 2z" />
          <path fill="#ddcca6" d="M-14-151h14v22h-14z" />
          <path stroke="#525442" fill="none" d="M-7-153v25m-10-14H0m-6 94 3-6-4-9 3-5m18-117 22 10m-72 158 16-4m-15 11 7-1" />
          <use href={moss} transform="translate(-57 -173) scale(.69 .59)" />
          <path className={styles.snow} fill="#fffdf8" d="M-58-171l33-20 15-13h9l30 17 34 18-36-7-57 1z" />
        </g>
        <g id="zg-house">
          <path fill="#eee6d4" stroke="#625e4d" strokeWidth="4" d="M-65 0v-49H61V0z" />
          <path fill="#807860" d="M-69-52H66v9H-69zM-29-43h33V0h-33zM31-45h31V0H31zM-76 0H76v7H-76z" />
          <path stroke="#605746" strokeWidth="2" d="M-55-44V0m13-44V0m56-44V0m10-44V0M-66-31H30m-96 11H30m-96 9H30" />
          <path fill="#414c42" d="M-98-51q38-3 61-43h75q25 36 62 43l-7 6H-92z" />
          <path stroke="#9b9981" fill="none" strokeWidth="2" d="M-73-55l40-31m-25 31 31-31m-13 31 22-31M-21-55l10-31M0-55v-31m17 31-9-31m32 31L16-86m46 31L25-86m52 31L34-86" />
        </g>
      </defs>
    </svg>
  );
}

export function MossPath({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 510 610" className="w-full">
      <defs>
        <g id="zg-trunk">
          <path fill="currentColor" d="M-15 0Q-6-347-11-664H8L13-20 29 0 4-5-24 5z" />
          <path fill="none" stroke="#f5f3ee" opacity=".35" d="M-6-14l4-129-2-127 2-50m4 79-1 92 4 69M-4-348l3-108" />
        </g>
        <g id="zg-step">
          <path fill="#6d715f" d="M-82-4l14-11 28-10 43 2 41-2 34 15 5 17-39 13-88-3-33-7z" />
          <path fill="#c1baa5" d="M-82-4l14-11 28-10 43 2 41-2 34 15-11 13-42 9-71-4z" />
          <path d="M-67-5l29-8 34 1m14 13 29-4 16-5m-77 3 17 3" stroke="#878678" fill="none" />
        </g>
      </defs>
      <g id="zg-path-print">
        <path fill="url(#zg-mist)" d="M0 0h510v410H0z" />
        <g color="#abb2a0" opacity=".55">
          <use href="#zg-trunk" transform="translate(125 326) scale(.28 1)" />
          <use href="#zg-trunk" transform="translate(180 306) scale(.72 1)" />
          <use href="#zg-trunk" transform="translate(201 319) scale(.35 1)" />
          <use href="#zg-trunk" transform="translate(225 313) scale(.24 1)" />
          <use href="#zg-trunk" transform="translate(262 319) scale(.33 1)" />
          <use href="#zg-trunk" transform="translate(313 326) scale(.42 1)" />
          <use href="#zg-trunk" transform="translate(389 344) scale(.64 1)" />
        </g>
        <path fill="var(--bank)" d="M0 262q127-24 248 49 131-57 262-44v343H0z" />
        <g color="#6a7662">
          <use href="#zg-trunk" transform="translate(32 363) scale(1.8)" />
          <use href="#zg-trunk" transform="translate(96 338) scale(.89)" />
          <use href="#zg-trunk" transform="translate(159 328) scale(.74)" />
          <use href="#zg-trunk" transform="translate(322 338) rotate(5) scale(.91)" />
          <use href="#zg-trunk" transform="translate(469 339) scale(1.24)" />
        </g>
        <path fill="var(--turf)" d="M0 374q125-69 303-18t207-22v276H0z" />
        <path fill="url(#zg-speckle)" d="M0 320q121-7 225 60t285-32v262H0z" />
        <use href="#zg-bough" transform="translate(510 92) scale(-.66 .82)" />
        <use href="#zg-trunk" color="#454d40" transform="translate(406 393) scale(1.8)" />
        <use href="#zg-trunk" color="#3e473a" transform="translate(72 498) rotate(3) scale(2.76)" />
        <use href="#zg-bough" transform="translate(0 15) scale(1.13 1.2)" />
        <use href="#zg-bough" transform="translate(30 101) scale(.56 .57)" />
        <use href="#zg-step" transform="translate(226 312) scale(.28 .19)" />
        <use href="#zg-step" transform="translate(262 325) scale(.42 .21)" />
        <use href="#zg-step" transform="translate(284 344) scale(.55 .31)" />
        <use href="#zg-step" transform="translate(253 371) scale(.66 .49)" />
        <use href="#zg-step" transform="translate(196 410) scale(-.83 .78)" />
        <use href="#zg-step" transform="translate(225 461) scale(1.09 1.03)" />
        <use href="#zg-step" transform="translate(300 532) scale(-1.39 1.49)" />
        <use href="#zg-step" transform="translate(252 620) scale(1.74 1.86)" />
        <use href="#zg-lantern" transform="translate(373 422) scale(.94)" />
        <use href={stone} transform="translate(456 426) scale(.66 .79)" />
        <use href={moss} transform="translate(340 436) scale(1.23)" />
        <use href={moss} transform="translate(-23 503) scale(1.4 1.7)" />
        <use href="#zg-grass" transform="translate(114 403) scale(.7)" />
        <use href="#zg-grass" transform="translate(433 455) scale(-.94 1.31)" />
        <use href="#zg-grass" transform="translate(477 488) scale(1.52 1.67)" />
        <use href={stone} transform="translate(14 605) scale(-1.07 1.22)" />
        <use href="#zg-grass" transform="translate(59 573) scale(1.55)" />
        <use href="#zg-grass" transform="translate(97 582) scale(-1.02 1.3)" />
        <g className={styles.foliage} fill="var(--leaf)">
          <use href="#zg-leaf" transform="translate(273 533) scale(1 .62) rotate(58)" />
          <use href="#zg-leaf" transform="translate(295 520) scale(.63 .48) rotate(129)" />
          <use href="#zg-leaf" transform="translate(151 415) scale(.43 .32) rotate(-51)" />
        </g>
      </g>
    </svg>
  );
}

export function Pond({ label, pattern }: { label: string; pattern: number }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 1200 484" className="w-full">
      <defs>
        <g id="zg-bridge">
          <path d="M0 0Q146-96 316-6l-5 11Q146-75 5 10z" fill="#625946" />
          <path fill="none" stroke="#85775f" strokeWidth="4" d="M-3-23Q146-122 319-30M2-14Q146-111 318-21" />
          <path fill="none" stroke="#4f4b3f" strokeWidth="6" d="M12-39V3M46-56v41M89-69v43M135-77v41M184-76v41M227-68v42M267-55v39M305-41V1M89-34v35m142-35V2" />
        </g>
      </defs>
      <g id="zg-pond-print">
        <circle cx="695" cy="82" r="45" fill="var(--bud)" opacity=".46" />
        <path fill="url(#zg-mist)" d="M0 123l113-9 50-42 116-40 65 24 48 28 28 6 49 34 131-57 35 6 98 44 100-55 35-2 69-33 263 38v211H0z" />
        <path fill="url(#zg-mist)" d="M0 157l232-57 46 16 51-7 83-33 36 7 75 40 87 25 80-11 87 6 180-59 67 8 176-41v195H0z" />
        <g color="#8a9a85">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <use key={i} href="#zg-grove" transform={`translate(${i * 109} 229) scale(1.08 ${[1.41, 1.05, .79, 1.08, .88, .63, .49, .76, 1.26, 1.42, 1.58][i]})`} />
          ))}
        </g>
        <path fill="var(--bank)" d="M0 162q248-19 338 37t236 10q94-31 228-5t398-60v111H0z" />
        <use href="#zg-house" transform="translate(372 223) scale(.78)" />
        <use href="#zg-pine" transform="translate(284 239) scale(.62)" />
        <use href="#zg-pine" transform="translate(479 236) scale(-.42 .46)" />
        <path fill="url(#zg-water)" d="M0 247h1200v237H0z" />
        <use href="#zg-bridge" transform="translate(518 259) scale(1 -.7)" opacity=".18" />
        <use href="#zg-pine" transform="translate(923 258) scale(1 -.58)" opacity=".16" />
        <use href="#zg-bridge" transform="translate(518 254)" />
        <path fill="var(--turf)" d="M1200 237v130l-185-43-41-28-113-14-67-20 94-48 103-12zM0 180q148-7 241 45t242 8l75 28-164 14-72 22-322-5z" />
        <use href="#zg-pine" transform="translate(923 249) scale(1.01 1.04)" />
        <use href={stone} transform="translate(488 267) scale(.56 .37)" />
        <use href={moss} transform="translate(392 270) scale(.83 .94)" />
        <use href={stone} transform="translate(854 272) scale(-.65 .49)" />
        <use href={moss} transform="translate(888 281) scale(.88)" />
        <g stroke="#799d91" fill="none" opacity=".84">
          <path d="M297 317h110m-53-6h161m61-29h135m67 10h128m-79 8h67m95 37h117M321 410h207m166 19h242m-147 6h179M446 291h126m-18 5h36m8 17h62" />
          <g className={styles.lines} opacity={pattern === 0 ? 1 : 0}>
            {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx="586" cy="361" rx={44 + i * 30} ry={7 + i * 6} />)}
          </g>
          <g className={styles.lines} opacity={pattern === 1 ? 1 : 0}>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${369 + i * 12} ${333 + 11 * i}h420`} />)}
          </g>
          <g className={styles.lines} opacity={pattern === 2 ? 1 : 0}>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M355 ${369 + i * 8}c133-95 280 20 507-63`} />)}
          </g>
        </g>
        <use href="#zg-leaf" className={styles.foliage} fill="var(--leaf)" transform="translate(586 361) scale(1.1 .47) rotate(57)" />
        <use href="#zg-bough" transform="translate(1200 9) scale(-1.06 1.03)" />
        <use href="#zg-pine" transform="translate(85 346) scale(-1.58 1.56)" />
        <path fill="#667454" d="M0 310q172-10 240 27l90 19-77 19-59 23L0 442zM1200 341l-106 41-14 22-68 13-86 67h274z" />
        <use href={stone} transform="translate(236 358) scale(-1.13 .91)" />
        <use href={moss} transform="translate(114 379) scale(1.49 1.23)" />
        <use href="#zg-grass" transform="translate(135 363) scale(1.35)" />
        <use href="#zg-grass" transform="translate(94 377) scale(-1.68 1.29)" />
        <use href={stone} transform="translate(1107 436) scale(1.17 1.06)" />
        <use href="#zg-grass" transform="translate(1074 455) scale(-1.08 1.87)" />
        <use href="#zg-grass" transform="translate(1141 436) scale(2.09 2.75)" />
      </g>
    </svg>
  );
}

export function RoundWindow({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 540 510" className="w-full">
      <defs>
        <clipPath id="zg-opening"><circle cx="270" cy="249" r="216" /></clipPath>
      </defs>
      <g id="zg-window-print">
        <g clipPath="url(#zg-opening)">
          <path d="M0 0h540v510H0z" fill="url(#zg-mist)" />
          <circle cx="334" cy="157" r="58" fill="#fffdf6" />
          <path fill="url(#zg-mist)" d="M0 161l65 3 61-24 68 22 58 49 70-15 64-45 28 5 60-34 66 30v184H0z" />
          <use href="#zg-grove" transform="translate(189 311) scale(1.38 .78)" color="#a5ae97" />
          <use href="#zg-grove" transform="translate(342 312) scale(1.6 1.62)" color="#828f7d" />
          <use href="#zg-house" transform="translate(312 333) scale(.71)" />
          <use href="#zg-pine" transform="translate(90 350) scale(1.19 1.22)" />
          <path fill="var(--turf)" d="M0 298Q122 294 230 329T540 276v240H0z" />
          <path fill="url(#zg-speckle)" d="M50 309q64 12 142 43t301-15l-34 117H95z" />
          <use href="#zg-bough" transform="translate(510 87) scale(-.58 .75)" />
          <use href={stone} transform="translate(374 392) scale(-.83 .89)" />
          <use href={moss} transform="translate(279 402) scale(.95)" />
          <use href="#zg-grass" transform="translate(171 428) scale(1.71 2.18)" />
          <use href="#zg-grass" transform="translate(241 465) scale(-1.53 1.25)" />
        </g>
        <circle cx="270" cy="249" r="218" fill="none" stroke="#4a4839" strokeWidth="10" />
        <circle cx="270" cy="249" r="225" fill="none" stroke="#95856b" strokeWidth="3" />
        <path stroke="#56503e" strokeWidth="9" d="M19 352H521M19 383H521M90 351v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31m36-31v31" />
        <path stroke="#a79574" strokeWidth="2" d="M19 348h502M19 379h502" />
      </g>
    </svg>
  );
}

export function PlanDrawing({ pattern }: { pattern: string }) {
  return (
    <svg viewBox="0 0 660 490" className="w-full" aria-hidden="true">
      <path fill="#8a9a7b" opacity=".13" d="M40 254Q4 182 74 125 126 66 237 81 356 14 452 45 546 27 602 114 667 201 598 247 648 349 550 395 499 448 358 426 257 477 156 441 53 448 31 383 11 322 40 254" />
      <g fill="none" stroke="#a3aa8a" opacity=".75">
        <path d="M40 241Q15 153 128 106 224 68 348 95T541 63M46 241Q32 150 132 116T342 107M57 241Q53 166 126 130T304 116M124 80Q194 23 281 43T426 21M163 71Q196 43 270 53T410 40M399 393Q550 435 593 316M439 403Q563 435 605 328M487 409Q586 433 614 342" />
        <path d="M37 325Q3 390 87 424T302 425M22 341Q2 417 92 437T272 438M62 414Q153 469 244 453M570 57Q634 99 628 171M594 65Q640 93 639 153" />
      </g>
      <path fill="#b5c8ba" stroke="#799d91" d="M386 154q-8-31 40-36 33-1 45 15 19 21 42 8 66-29 82 20 17 39-25 56-35 13-18 47 11 39-43 44-47 14-63-28-3-28-42-26-71-3-72-37t35-41q29-2 19-22" />
      <path stroke="#f5f3ee" fill="none" d="M345 217q2-29 36-34t15-28M434 136q29 18 47 20m57-5q53-20 48 22t-61 38M464 263q2 57 65 27M391 232h47m-32 6h53m77-60h35m-27 7h39" />
      <path fill="#9ba684" d="M435 209q38-43 70-20 22 25-5 48l-51-3zM67 174q30-49 110-7l33 74q-78 35-147 3zM304 308l80-31 54 57-82 48-51-31z" />
      <path fill="url(#zg-speckle)" d="M42 160l174-27 88 101-57 62-201-9zM314 294l107-46 49 111-161 42z" />
      <g color="#84936f">
        <use href="#zg-grove" transform="translate(95 238) scale(.74 .7)" />
        <use href="#zg-grove" transform="translate(73 184) scale(.63)" />
        <use href="#zg-grove" transform="translate(266 155) scale(.7)" />
        <use href="#zg-grove" transform="translate(498 127) scale(.57)" />
        <use href="#zg-grove" transform="translate(352 365) scale(.66)" />
      </g>
      <use href="#zg-pine" transform="translate(476 216) scale(.27)" />
      <use href="#zg-house" transform="translate(431 86) scale(.56)" />
      <use href="#zg-lantern" transform="translate(196 201) scale(.28)" />
      <use href="#zg-spray" transform="translate(134 233) scale(.83)" />
      <use href="#zg-spray" transform="translate(549 120) scale(.73)" />
      <path fill="#f5f3ee" stroke="#998e74" strokeWidth="2" d="M72 305h197v112H72z" />
      <g transform="translate(95 312) scale(.172)">
        <use href={"/styles/zen-garden.svg#" + pattern} />
        <use href="/styles/zen-garden.svg#islands" />
      </g>
      <path d="M79 417h184v14H79zM97 431h145" stroke="#78705c" fill="#bdb39f" />
      <path d="M200 419C272 463 348 416 290 347S226 302 243 236Q259 164 356 211T505 328Q581 327 542 209T425 89" stroke="#f5f3ee" strokeWidth="16" fill="none" />
      <path d="M200 419C272 463 348 416 290 347S226 302 243 236Q259 164 356 211T505 328Q581 327 542 209T425 89" fill="none" stroke="#726f5c" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="2 9" />
      <g transform="translate(532 180) rotate(-20)">
        <path fill="#ccbda1" stroke="#685b47" strokeWidth="3" d="M-10-37h20v74h-20z" />
        <path stroke="#85755e" d="M-10-30h20m-20 8h20m-20 8h20m-20 8h20m-20 8h20m-20 8h20m-20 8h20m-20 8h20" />
      </g>
    </svg>
  );
}
