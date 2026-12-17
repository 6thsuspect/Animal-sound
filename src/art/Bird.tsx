import { shade } from "./util";
import { Eye } from "./Mammal";

export type BirdSpec = {
  t: "b";
  body: string;
  belly?: string;
  head?: string;
  wing?: string;
  beak?: "cone" | "hook" | "long" | "duck" | "toucan" | "sharp";
  beakC?: string;
  beakC2?: string;
  crest?: "tuft" | "comb" | "fan" | "plume" | "tufts";
  crestC?: string;
  wattle?: string;
  tail?: "fan" | "peacock" | "plume" | "short" | "long" | "turkey";
  tailC?: string;
  tailC2?: string;
  legs?: "short" | "long";
  legC?: string;
  hy?: number;
  by?: number;
  hk?: number;
  neckC?: string;
  curve?: boolean;
  owl?: boolean;
  face?: string;
  eyeC?: string;
  tall?: boolean;
  slim?: number;
  cheek?: string;
  stripe?: string;
  ring?: string;
};

function Fan({ by, angles, len, w, c, c2, spot }: { by: number; angles: number[]; len: number; w: number; c: string; c2?: string; spot?: boolean }) {
  return (
    <g className="tail">
      {angles.map((a, i) => (
        <g key={i} transform={`rotate(${a} 200 ${by})`}>
          <ellipse cx={200} cy={by - 36 - len / 2} rx={w} ry={len / 2} fill={i % 2 ? c : shade(c, 0.12)} />
          {spot && (
            <g>
              <ellipse cx={200} cy={by - 36 - len + 24} rx={w * 0.78} ry={w * 1.0} fill="#2f7fa8" />
              <ellipse cx={200} cy={by - 36 - len + 24} rx={w * 0.5} ry={w * 0.66} fill={c2 ?? "#f2c230"} />
              <ellipse cx={200} cy={by - 36 - len + 24} rx={w * 0.26} ry={w * 0.34} fill="#1d5b7d" />
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

export function Bird({ s }: { s: BirdSpec }) {
  const longLegs = s.legs === "long";
  const by = s.by ?? (longLegs ? 232 : 280);
  const hy = s.hy ?? 150;
  const k = s.hk ?? 1;
  const slim = s.slim ?? 1;
  const head = s.head ?? s.body;
  const belly = s.belly ?? shade(s.body, 0.45);
  const wing = s.wing ?? shade(s.body, -0.15);
  const beakC = s.beakC ?? "#f59e0b";
  const beakC2 = s.beakC2 ?? shade(beakC, -0.25);
  const legC = s.legC ?? "#f59e0b";
  const bw = (s.tall ? 90 : 98) * slim;
  const bh = s.tall ? 118 : 92;
  const hasNeck = hy < 140;
  const neckC = s.neckC ?? head;
  const mouthY = 172;

  const beak = () => {
    switch (s.beak ?? "cone") {
      case "hook":
      case "sharp":
        return (
          <g>
            <g className="mouth-open"><path d="M184 176 Q200 168 216 176 Q216 198 200 206 Q184 198 184 176Z" fill="#5b1f2a" /></g>
            <path className="beak-low" style={{ ["--jaw" as string]: "12px" }} d="M184 176 Q200 214 216 176 Q200 186 184 176Z" fill={beakC2} />
            <path d="M172 152 Q200 130 228 152 Q232 186 200 204 Q168 186 172 152Z" fill={beakC} />
            <path d="M200 140 Q205 168 200 204" stroke={beakC2} strokeWidth={3} fill="none" opacity={0.5} />
            <ellipse cx={188} cy={158} rx={4} ry={6} fill={beakC2} />
            <ellipse cx={212} cy={158} rx={4} ry={6} fill={beakC2} />
          </g>
        );
      case "long":
        return (
          <g>
            <g className="mouth-open"><path d="M190 190 L210 190 L200 220 Z" fill="#5b1f2a" /></g>
            <path className="beak-low" style={{ ["--jaw" as string]: "10px" }} d="M191 188 L209 188 L200 236 Z" fill={beakC2} />
            <path d="M186 152 L214 152 L202 232 L198 232 Z" fill={beakC} />
          </g>
        );
      case "duck":
        return (
          <g>
            <g className="mouth-open"><ellipse cx={200} cy={190} rx={32} ry={16} fill="#5b1f2a" /></g>
            <ellipse className="beak-low" style={{ ["--jaw" as string]: "14px" }} cx={200} cy={190} rx={40} ry={12} fill={beakC2} />
            <path d="M150 160 Q200 138 250 160 Q258 188 200 192 Q142 188 150 160Z" fill={beakC} />
            <ellipse cx={182} cy={166} rx={4} ry={3} fill={beakC2} />
            <ellipse cx={218} cy={166} rx={4} ry={3} fill={beakC2} />
          </g>
        );
      case "toucan":
        return (
          <g>
            <g className="mouth-open"><path d="M176 208 Q200 200 224 208 Q214 240 200 244 Q186 240 176 208Z" fill="#5b1f2a" /></g>
            <path className="beak-low" style={{ ["--jaw" as string]: "12px" }} d="M178 214 Q200 262 222 214 Z" fill={beakC2} />
            <path d="M156 146 Q200 120 244 146 Q256 216 200 250 Q144 216 156 146Z" fill={beakC} />
            <path d="M172 140 Q200 124 228 140 Q234 160 200 168 Q166 160 172 140Z" fill={s.stripe ?? "#f6d33c"} />
            <ellipse cx={200} cy={236} rx={13} ry={11} fill="#2b2323" />
          </g>
        );
      default:
        return (
          <g>
            <g className="mouth-open"><path d="M186 172 Q200 166 214 172 Q214 190 200 194 Q186 190 186 172Z" fill="#5b1f2a" /></g>
            <path className="beak-low" style={{ ["--jaw" as string]: "11px" }} d="M187 172 Q200 200 213 172 Z" fill={beakC2} />
            <path d="M178 152 Q200 138 222 152 L200 190 Z" fill={beakC} strokeLinejoin="round" stroke={beakC} strokeWidth={6} />
          </g>
        );
    }
  };

  const crest = () => {
    const c = s.crestC ?? "#e23d3d";
    switch (s.crest) {
      case "tuft":
        return (
          <g fill={c}>
            <ellipse cx={200} cy={82} rx={9} ry={28} />
            <ellipse cx={180} cy={90} rx={8} ry={24} transform="rotate(-28 180 90)" />
            <ellipse cx={220} cy={90} rx={8} ry={24} transform="rotate(28 220 90)" />
          </g>
        );
      case "comb":
        return (
          <g fill={c}>
            <circle cx={174} cy={90} r={15} />
            <circle cx={200} cy={80} r={18} />
            <circle cx={226} cy={90} r={15} />
          </g>
        );
      case "fan":
        return (
          <g fill={c}>
            {[-56, -28, 0, 28, 56].map((a) => (
              <ellipse key={a} cx={200} cy={62} rx={13} ry={44} transform={`rotate(${a} 200 140)`} />
            ))}
          </g>
        );
      case "plume":
        return (
          <g stroke="#3a5c6b" strokeWidth={4} strokeLinecap="round" fill="none">
            {[-22, 0, 22].map((a) => (
              <g key={a} transform={`rotate(${a} 200 120)`}>
                <path d="M200 100 L200 50" />
                <circle cx={200} cy={46} r={9} fill="#2f7fa8" stroke="none" />
                <circle cx={200} cy={46} r={4} fill="#7fe0c2" stroke="none" />
              </g>
            ))}
          </g>
        );
      case "tufts":
        return (
          <g fill={c} stroke={c} strokeWidth={8} strokeLinejoin="round">
            <path d="M146 112 L142 62 L186 92 Z" />
            <path d="M254 112 L258 62 L214 92 Z" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <g>
      {/* tail */}
      {s.tail === "peacock" && <Fan by={by + 10} angles={[-84, -66, -48, -30, -12, 12, 30, 48, 66, 84]} len={190} w={25} c={s.tailC ?? "#2fa36b"} c2={s.tailC2} spot />}
      {s.tail === "turkey" && <Fan by={by + 10} angles={[-78, -52, -26, 0, 26, 52, 78]} len={170} w={32} c={s.tailC ?? "#a8683a"} />}
      {s.tail === "fan" && <Fan by={by} angles={[-38, -19, 0, 19, 38]} len={118} w={22} c={s.tailC ?? shade(s.body, -0.1)} />}
      {s.tail === "plume" && <Fan by={by} angles={[-62, -40, 40, 62]} len={186} w={20} c={s.tailC ?? "#2b7a6b"} />}
      {s.tail === "long" && <Fan by={by} angles={[-22, 0, 22]} len={160} w={17} c={s.tailC ?? "#d6342b"} />}
      {s.tail === "short" && <ellipse cx={200} cy={by + 74} rx={50} ry={22} fill={s.tailC ?? shade(s.body, -0.2)} />}

      {/* legs */}
      {longLegs ? (
        <g className="legs o-t" stroke={legC} strokeWidth={9} strokeLinecap="round" fill="none">
          <path d={`M172 ${by + 80} L170 386 L148 394`} />
          <path d={`M228 ${by + 80} L230 386 L252 394`} />
        </g>
      ) : (
        <g fill={legC}>
          <rect x={160} y={by + bh - 8} width={12} height={22} rx={5} />
          <rect x={228} y={by + bh - 8} width={12} height={22} rx={5} />
          <ellipse cx={162} cy={by + bh + 14} rx={24} ry={9} />
          <ellipse cx={238} cy={by + bh + 14} rx={24} ry={9} />
        </g>
      )}

      {/* neck */}
      {hasNeck && (
        <path
          d={s.curve ? `M200 ${hy + 20} C ${200 - 78} ${(hy + by) / 2 - 24}, ${200 + 78} ${(hy + by) / 2 + 6}, 200 ${by - 34}` : `M200 ${hy + 20} L200 ${by - 20}`}
          stroke={neckC}
          strokeWidth={s.curve ? 34 : 42 * Math.max(0.7, k)}
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* body */}
      <ellipse cx={200} cy={by} rx={bw} ry={bh} fill={s.body} />
      <ellipse cx={200} cy={by + 16} rx={bw * 0.64} ry={bh * 0.72} fill={belly} />
      {s.stripe && s.beak !== "toucan" && null}

      {/* wings */}
      <g className="wing-l o-tr">
        <ellipse cx={bw > 95 ? 104 : 112} cy={by + 8} rx={s.tall ? 22 : 30} ry={s.tall ? 78 : 66} fill={wing} transform={`rotate(10 104 ${by + 8})`} />
      </g>
      <g className="wing-r o-tl">
        <ellipse cx={bw > 95 ? 296 : 288} cy={by + 8} rx={s.tall ? 22 : 30} ry={s.tall ? 78 : 66} fill={wing} transform={`rotate(-10 296 ${by + 8})`} />
      </g>

      {/* head */}
      <g transform={`translate(200 ${hy}) scale(${k}) translate(-200 -150)`}>
        {crest()}
        <circle cx={200} cy={150} r={66} fill={head} />
        {s.face && <ellipse cx={200} cy={158} rx={s.owl ? 56 : 46} ry={s.owl ? 50 : 42} fill={s.face} />}
        {s.cheek && (
          <g fill={s.cheek}>
            <ellipse cx={146} cy={166} rx={13} ry={11} />
            <ellipse cx={254} cy={166} rx={13} ry={11} />
          </g>
        )}
        {s.ring && (
          <g fill="#fff">
            <circle cx={172} cy={142} r={19} />
            <circle cx={228} cy={142} r={19} />
          </g>
        )}
        {s.owl ? (
          <>
            <Eye x={166} y={142} r={16} kind="big" c={s.eyeC ?? "#f2b632"} />
            <Eye x={234} y={142} r={16} kind="big" c={s.eyeC ?? "#f2b632"} />
          </>
        ) : (
          <>
            <Eye x={170} y={140} r={11} c={s.eyeC} />
            <Eye x={230} y={140} r={11} c={s.eyeC} />
          </>
        )}
        {s.wattle && <ellipse cx={200} cy={mouthY + 34} rx={11} ry={19} fill={s.wattle} />}
        {beak()}
      </g>
    </g>
  );
}
