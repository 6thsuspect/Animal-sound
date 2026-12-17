import { useId } from "react";
import { EYE_DARK, shade } from "./util";
import { Eye } from "./Mammal";

/* ------------------------------------------------------------------ FROG */
export type FrogSpec = { t: "f"; body: string; belly?: string; spots?: string; toad?: boolean; eyeC?: string; throat?: string };

export function Frog({ s }: { s: FrogSpec }) {
  const belly = s.belly ?? shade(s.body, 0.5);
  const dark = shade(s.body, -0.15);
  return (
    <g>
      <ellipse cx={80} cy={332} rx={48} ry={32} fill={dark} />
      <ellipse cx={320} cy={332} rx={48} ry={32} fill={dark} />
      <ellipse cx={200} cy={272} rx={130} ry={102} fill={s.body} />
      <ellipse cx={200} cy={304} rx={86} ry={66} fill={belly} />
      {s.spots && (
        <g fill={s.spots} opacity={0.85}>
          {[[110, 250, 13], [150, 214, 9], [250, 214, 10], [292, 252, 14], [122, 300, 8], [282, 304, 9], [200, 205, 8]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      )}
      <g className="throat">
        <ellipse cx={200} cy={290} rx={44} ry={32} fill={s.throat ?? shade(s.body, 0.35)} stroke={shade(s.body, -0.1)} strokeWidth={3} />
      </g>
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <circle cx={200 + sd * 68} cy={170} r={46} fill={s.body} />
          <g className="eye o-c">
            <circle cx={200 + sd * 68} cy={168} r={33} fill="#fff" />
            <circle cx={200 + sd * 68} cy={170} r={19} fill={s.eyeC ?? EYE_DARK} />
            {s.toad && <circle cx={200 + sd * 68} cy={170} r={19} fill="none" stroke="#c9a227" strokeWidth={5} />}
            <circle cx={200 + sd * 68 + 6} cy={162} r={6} fill="#fff" />
          </g>
        </g>
      ))}
      <path className="mouth-shut" d="M92 262 Q200 336 308 262" stroke="#2f4a2a" strokeWidth={6} strokeLinecap="round" fill="none" />
      <g className="mouth-open">
        <path d="M96 260 Q200 250 304 260 Q292 336 200 338 Q108 336 96 260Z" fill="#5b1f2a" />
        <ellipse cx={200} cy={318} rx={46} ry={16} fill="#ff7e8f" />
      </g>
      <ellipse cx={186} cy={226} rx={4} ry={3} fill="#2f4a2a" />
      <ellipse cx={214} cy={226} rx={4} ry={3} fill="#2f4a2a" />
      <g fill={dark}>
        <ellipse cx={116} cy={376} rx={34} ry={15} />
        <ellipse cx={284} cy={376} rx={34} ry={15} />
      </g>
      <g fill="#ff8aa0" opacity={0.4}>
        <circle cx={104} cy={250} r={13} />
        <circle cx={296} cy={250} r={13} />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- INSECT */
export type InsectSpec = {
  t: "i";
  kind: "bee" | "fly" | "cricket" | "mosq" | "cicada" | "hopper";
  body: string;
  stripe?: string;
  wing?: string;
  eye?: string;
  head?: string;
  ant?: string;
};

export function Insect({ s }: { s: InsectSpec }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dark = "#3b2d24";
  const kind = s.kind;
  const bodyRx = kind === "cricket" || kind === "hopper" ? 70 : kind === "mosq" ? 56 : 84;
  const bodyRy = kind === "cricket" || kind === "hopper" ? 104 : kind === "mosq" ? 96 : 90;
  const bodyCy = 290;
  const head = s.head ?? s.body;
  const compound = kind === "fly" || kind === "mosq" || kind === "cicada";
  const wingBig = kind === "cicada" ? 1.35 : kind === "mosq" ? 0.9 : 1;
  const wingC = s.wing ?? "#e8f6ff";
  const longAnt = kind === "cricket" || kind === "hopper" || kind === "mosq";
  return (
    <g>
      <defs>
        <clipPath id={`bc${id}`}>
          <ellipse cx={200} cy={bodyCy} rx={bodyRx} ry={bodyRy} />
        </clipPath>
      </defs>

      {/* wings */}
      {[-1, 1].map((sd) => (
        <g key={sd} className={sd < 0 ? "wing-l o-tr" : "wing-r o-tl"}>
          <ellipse
            cx={200 + sd * 104}
            cy={228}
            rx={70 * wingBig}
            ry={34 * wingBig}
            fill={wingC}
            fillOpacity={0.75}
            stroke={shade(wingC, -0.25)}
            strokeWidth={3}
            transform={`rotate(${sd * -32} ${200 + sd * 104} 228)`}
          />
        </g>
      ))}

      {/* legs */}
      <g className="legs o-t" stroke={dark} strokeWidth={kind === "mosq" ? 5 : 8} strokeLinecap="round" fill="none">
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M${200 + sd * bodyRx * 0.8} 262 Q${200 + sd * (bodyRx + 40)} 250 ${200 + sd * (bodyRx + 56)} ${kind === "mosq" ? 330 : 296}`} />
            <path d={`M${200 + sd * bodyRx * 0.9} 306 Q${200 + sd * (bodyRx + 50)} 306 ${200 + sd * (bodyRx + 64)} ${kind === "mosq" ? 372 : 350}`} />
            <path
              d={
                kind === "cricket" || kind === "hopper"
                  ? `M${200 + sd * bodyRx * 0.8} 340 Q${200 + sd * (bodyRx + 70)} 250 ${200 + sd * (bodyRx + 74)} 372`
                  : `M${200 + sd * bodyRx * 0.8} 346 Q${200 + sd * (bodyRx + 40)} 360 ${200 + sd * (bodyRx + 44)} 388`
              }
              strokeWidth={kind === "cricket" || kind === "hopper" ? 12 : undefined}
            />
          </g>
        ))}
      </g>

      {/* body */}
      <ellipse cx={200} cy={bodyCy} rx={bodyRx} ry={bodyRy} fill={s.body} />
      {s.stripe && (
        <g clipPath={`url(#bc${id})`} fill={s.stripe}>
          <rect x={100} y={250} width={200} height={24} />
          <rect x={100} y={296} width={200} height={24} />
          <rect x={100} y={342} width={200} height={26} />
        </g>
      )}
      {kind === "bee" && <path d="M188 378 L200 404 L212 378 Z" fill={dark} />}
      <ellipse cx={176} cy={250} rx={16} ry={9} fill="#fff" opacity={0.18} />

      {/* antennae */}
      <g stroke={s.ant ?? dark} strokeWidth={5} strokeLinecap="round" fill="none">
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={longAnt ? `M${200 + sd * 22} 112 Q${200 + sd * 40} 40 ${200 + sd * 120} 24` : `M${200 + sd * 22} 112 Q${200 + sd * 30} 70 ${200 + sd * 52} 54`} />
            <circle cx={longAnt ? 200 + sd * 120 : 200 + sd * 52} cy={longAnt ? 24 : 54} r={longAnt ? 0.1 : 8} fill={s.ant ?? dark} />
          </g>
        ))}
      </g>

      {/* head */}
      <circle cx={200} cy={170} r={66} fill={head} />
      {compound ? (
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd} className="eye o-c">
              <ellipse cx={200 + sd * 40} cy={156} rx={30} ry={38} fill={s.eye ?? "#c0392b"} transform={`rotate(${sd * 14} ${200 + sd * 40} 156)`} />
              <ellipse cx={200 + sd * 40 - 7} cy={142} rx={9} ry={13} fill="#fff" opacity={0.6} />
            </g>
          ))}
        </g>
      ) : (
        <>
          <Eye x={170} y={156} r={13} kind="big" />
          <Eye x={230} y={156} r={13} kind="big" />
        </>
      )}
      {kind === "mosq" && <path d="M200 190 L200 262" stroke={dark} strokeWidth={7} strokeLinecap="round" />}
      <g fill="#ff8aa0" opacity={0.4}>
        <circle cx={150} cy={192} r={11} />
        <circle cx={250} cy={192} r={11} />
      </g>
      <path className="mouth-shut" d="M178 200 Q200 220 222 200" stroke={dark} strokeWidth={5} strokeLinecap="round" fill="none" />
      <g className="mouth-open">
        <path d="M176 198 Q200 192 224 198 Q222 232 200 232 Q178 232 176 198Z" fill="#5b1f2a" />
        <ellipse cx={200} cy={224} rx={12} ry={6} fill="#ff7e8f" />
      </g>
    </g>
  );
}

/* ----------------------------------------------------------------- SNAKE */
export type SnakeSpec = { t: "s"; body: string; belly?: string; pat?: string; rattle?: boolean };

export function Snake({ s }: { s: SnakeSpec }) {
  const d = "M318 372 C 332 308, 84 348, 84 280 C 84 222, 200 254, 200 196";
  const belly = s.belly ?? shade(s.body, 0.5);
  return (
    <g>
      {s.rattle && (
        <g fill="#d9c28f" stroke="#a88f55" strokeWidth={3}>
          <ellipse cx={322} cy={374} rx={16} ry={11} />
          <ellipse cx={338} cy={386} rx={12} ry={9} />
          <ellipse cx={350} cy={394} rx={9} ry={7} />
        </g>
      )}
      <path d={d} stroke={shade(s.body, -0.2)} strokeWidth={64} strokeLinecap="round" fill="none" />
      <path d={d} stroke={s.body} strokeWidth={56} strokeLinecap="round" fill="none" />
      <path d={d} stroke={belly} strokeWidth={14} strokeLinecap="round" strokeDasharray="1 0" fill="none" opacity={0.0} />
      {s.pat && <path d={d} stroke={s.pat} strokeWidth={26} strokeLinecap="round" strokeDasharray="1 44" fill="none" />}
      <ellipse cx={200} cy={150} rx={64} ry={54} fill={s.body} />
      <ellipse cx={200} cy={176} rx={42} ry={24} fill={belly} />
      {s.pat && (
        <g fill={s.pat} opacity={0.9}>
          <circle cx={200} cy={106} r={9} />
          <circle cx={176} cy={118} r={6} />
          <circle cx={224} cy={118} r={6} />
        </g>
      )}
      <Eye x={170} y={140} r={12} kind="cat" c="#f0d23a" />
      <Eye x={230} y={140} r={12} kind="cat" c="#f0d23a" />
      <circle cx={190} cy={164} r={3} fill="#33292a" />
      <circle cx={210} cy={164} r={3} fill="#33292a" />
      <g fill="#ff8aa0" opacity={0.35}>
        <circle cx={146} cy={164} r={11} />
        <circle cx={254} cy={164} r={11} />
      </g>
      <path className="mouth-shut" d="M166 178 Q200 198 234 178" stroke="#3a2a2a" strokeWidth={5} strokeLinecap="round" fill="none" />
      <g className="mouth-open">
        <path d="M164 176 Q200 170 236 176 Q230 214 200 214 Q170 214 164 176Z" fill="#5b1f2a" />
        <g fill="#fff">
          <path d="M176 176 l8 0 l-4 14z" />
          <path d="M216 176 l8 0 l-4 14z" />
        </g>
      </g>
      <g className="tongue">
        <path d="M200 196 V232 M200 232 l-12 14 M200 232 l12 14" stroke="#e53950" strokeWidth={6} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------- CROCODILE */
export type CrocSpec = { t: "c"; body: string; belly?: string; wide?: boolean };

export function Croc({ s }: { s: CrocSpec }) {
  const belly = s.belly ?? "#efe9b4";
  const snout = shade(s.body, 0.18);
  const l = s.wide ? 80 : 104;
  const r = 400 - l;
  return (
    <g>
      <ellipse cx={200} cy={372} rx={150} ry={74} fill={shade(s.body, -0.1)} />
      <ellipse cx={200} cy={206} rx={132} ry={98} fill={s.body} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <circle cx={200 + sd * 74} cy={124} r={38} fill={s.body} />
          <Eye x={200 + sd * 74} y={126} r={17} kind="cat" c="#f2d03c" />
          <circle cx={200 + sd * 112} cy={196} r={6} fill={shade(s.body, -0.25)} />
          <circle cx={200 + sd * 124} cy={226} r={5} fill={shade(s.body, -0.25)} />
        </g>
      ))}
      {/* mouth interior + jaw */}
      <g className="mouth-open">
        <path d={`M${l + 6} 298 L${r - 6} 298 L${r - 14} 350 Q200 366 ${l + 14} 350 Z`} fill="#5b1f2a" />
        <ellipse cx={200} cy={342} rx={50} ry={14} fill="#ff7e8f" />
      </g>
      <g className="jaw" style={{ ["--jaw" as string]: "34px" }}>
        <path d={`M${l + 2} 292 Q${l + 2} 346 200 346 Q${r - 2} 346 ${r - 2} 292 Z`} fill={belly} />
        <g fill="#fff">
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M${l + 24 + i * ((r - l - 48) / 4) - 7} 294 l14 0 l-7 -15 z`} />
          ))}
        </g>
      </g>
      {/* snout */}
      <path d={`M${l} 212 Q${l} 158 200 158 Q${r} 158 ${r} 212 L${r} 288 Q${r} 306 200 306 Q${l} 306 ${l} 288 Z`} fill={snout} />
      <g fill="#fff">
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M${l + 14 + i * ((r - l - 28) / 5) - 8} 300 l16 0 l-8 18 z`} />
        ))}
      </g>
      <ellipse cx={170} cy={188} rx={9} ry={6} fill={shade(s.body, -0.45)} />
      <ellipse cx={230} cy={188} rx={9} ry={6} fill={shade(s.body, -0.45)} />
      <path className="mouth-shut" d={`M${l + 6} 300 Q200 318 ${r - 6} 300`} stroke={shade(s.body, -0.5)} strokeWidth={4} fill="none" strokeLinecap="round" />
      <g fill="#ff8aa0" opacity={0.35}>
        <circle cx={l + 22} cy={252} r={13} />
        <circle cx={r - 22} cy={252} r={13} />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------ SEA MAMMAL */
export type SeaSpec = { t: "w"; kind: "whale" | "dolphin" | "orca" | "beluga"; body: string; belly?: string };

export function Sea({ s }: { s: SeaSpec }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const k = s.kind;
  const ry = k === "dolphin" ? 74 : k === "orca" ? 88 : 96;
  const rx = k === "dolphin" ? 136 : 148;
  const cx = 196;
  const cy = 246;
  const belly = s.belly ?? shade(s.body, 0.55);
  const dark = shade(s.body, -0.2);
  return (
    <g>
      <defs>
        <clipPath id={`sc${id}`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        </clipPath>
      </defs>
      {/* spout */}
      <g className="spout">
        <g stroke="#bfe6ff" strokeWidth={9} strokeLinecap="round" fill="none">
          <path d="M146 152 Q146 96 112 74" />
          <path d="M146 152 Q146 88 146 52" />
          <path d="M146 152 Q146 96 180 74" />
        </g>
        <g fill="#d9f0ff">
          <circle cx={108} cy={66} r={7} />
          <circle cx={146} cy={44} r={8} />
          <circle cx={184} cy={66} r={7} />
        </g>
      </g>
      {/* tail */}
      <path d="M318 250 Q372 240 354 168" stroke={dark} strokeWidth={46} strokeLinecap="round" fill="none" />
      <path d="M318 250 Q372 240 354 168" stroke={s.body} strokeWidth={38} strokeLinecap="round" fill="none" />
      <ellipse cx={322} cy={150} rx={48} ry={17} fill={s.body} transform="rotate(-34 322 150)" />
      <ellipse cx={384} cy={150} rx={44} ry={17} fill={s.body} transform="rotate(34 384 150)" />
      {/* dorsal fin */}
      {(k === "dolphin" || k === "orca") && (
        <path d={k === "orca" ? "M196 160 Q214 78 250 52 Q250 120 270 168 Z" : "M200 176 Q214 120 252 106 Q246 150 262 182 Z"} fill={s.body} />
      )}
      {/* body */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={s.body} />
      {k === "dolphin" && <ellipse cx={60} cy={262} rx={52} ry={22} fill={s.body} />}
      {k === "beluga" && <circle cx={96} cy={206} r={52} fill={s.body} />}
      <g clipPath={`url(#sc${id})`}>
        <ellipse cx={cx - 10} cy={cy + ry * 0.62} rx={rx + 6} ry={ry * 0.7} fill={belly} />
        {k === "orca" && (
          <g>
            <ellipse cx={250} cy={cy - 66} rx={44} ry={20} fill="#9aa5b1" transform="rotate(12 250 180)" />
          </g>
        )}
      </g>
      {k === "dolphin" && <ellipse cx={58} cy={272} rx={48} ry={12} fill={belly} />}
      {k === "orca" && <ellipse cx={116} cy={206} rx={26} ry={13} fill="#fff" transform="rotate(-18 116 206)" />}
      {/* flipper */}
      <ellipse cx={196} cy={318} rx={58} ry={18} fill={dark} transform="rotate(28 196 318)" />
      {/* face */}
      <path className="mouth-shut" d={k === "dolphin" ? "M20 270 Q70 292 140 266" : "M52 264 Q104 298 156 270"} stroke="#2a3340" strokeWidth={5} strokeLinecap="round" fill="none" />
      <g className="mouth-open">
        <path d={k === "dolphin" ? "M18 268 Q80 262 142 266 Q90 322 18 268Z" : "M50 262 Q104 266 156 268 Q104 330 50 262Z"} fill="#5b1f2a" />
      </g>
      <Eye x={k === "dolphin" ? 112 : 104} y={k === "orca" ? 214 : 224} r={11} />
      <ellipse cx={142} cy={254} rx={12} ry={9} fill="#ff8aa0" opacity={0.4} />
      {/* water */}
      <path d="M-10 350 q26 -20 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 V410 H-10 Z" fill="#3d9be0" opacity={0.88} />
      <path d="M-10 372 q26 -16 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 V410 H-10 Z" fill="#2c84cc" opacity={0.9} />
    </g>
  );
}
