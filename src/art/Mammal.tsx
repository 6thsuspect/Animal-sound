import { useId } from "react";
import { EYE_DARK, isLight, shade, shrink, triPath, type Pt } from "./util";

export type MammalSpec = {
  t: "m";
  fur: string;
  head?: "round" | "wide" | "long" | "oval" | "small";
  face?: string;
  faceType?: "muzzle" | "mask";
  ear?: "round" | "point" | "floppy" | "long" | "big" | "tall" | "bat" | "none";
  earC?: string;
  earIn?: string;
  es?: number;
  nose?: "dot" | "tri" | "dog" | "bear" | "pig" | "horse" | "none";
  noseC?: string;
  eye?: "dark" | "cat" | "big";
  eyeC?: string;
  fangs?: boolean;
  buck?: boolean;
  neck?: boolean;
  /** extras: mane spikes wings tiger zebra spots rosettes cowpatch blaze mask panda
   *  horns goat buffalo rhino antlers moose tusks walrus boar trunk whiskers beard
   *  tuft nocheek eyering */
  x?: string[];
  xC?: string;
  xC2?: string;
  mw?: number;
  body?: string;
};

const HD = {
  round: { rx: 116, ry: 104, cy: 222 },
  wide: { rx: 134, ry: 98, cy: 228 },
  long: { rx: 80, ry: 128, cy: 208 },
  oval: { rx: 102, ry: 114, cy: 214 },
  small: { rx: 98, ry: 90, cy: 232 },
} as const;

const SPOTS: [number, number, number][] = [
  [-70, -70, 9], [-30, -88, 8], [20, -80, 10], [68, -66, 9], [-92, -20, 9], [92, -24, 8],
  [-60, 10, 8], [62, 14, 9], [0, -50, 7], [-100, 40, 8], [100, 42, 8], [-40, -40, 6],
  [44, -38, 6], [-80, 70, 7], [82, 72, 7], [-10, -105, 7],
];

export function Eye({ x, y, r = 14, kind = "dark", c }: { x: number; y: number; r?: number; kind?: string; c?: string }) {
  return (
    <g className="eye o-c">
      {kind === "cat" ? (
        <>
          <ellipse cx={x} cy={y} rx={r * 1.15} ry={r * 1.2} fill={c ?? "#f2c230"} />
          <ellipse cx={x} cy={y} rx={r * 0.34} ry={r * 1.0} fill={EYE_DARK} />
        </>
      ) : kind === "big" ? (
        <>
          <circle cx={x} cy={y} r={r * 1.45} fill="#fff" />
          <circle cx={x} cy={y} r={r * 0.95} fill={c ?? EYE_DARK} />
          <circle cx={x} cy={y} r={r * 0.55} fill={EYE_DARK} />
        </>
      ) : (
        <circle cx={x} cy={y} r={r} fill={c ?? EYE_DARK} />
      )}
      <circle cx={x + r * 0.32} cy={y - r * 0.36} r={r * 0.32} fill="#fff" />
      <circle cx={x - r * 0.36} cy={y + r * 0.3} r={r * 0.14} fill="#fff" opacity={0.85} />
    </g>
  );
}

export function Mammal({ s }: { s: MammalSpec }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const hk = s.head ?? "round";
  const { rx, ry, cy } = HD[hk];
  const isLong = hk === "long";
  const x = s.x ?? [];
  const has = (k: string) => x.includes(k);
  const fur = s.fur;
  const furD = shade(fur, -0.22);
  const face = s.face ?? shade(fur, 0.55);
  const earC = s.earC ?? fur;
  const earIn = s.earIn ?? "#f7a8b8";
  const es = s.es ?? 1;
  const xC = s.xC ?? "#3a2a1e";
  const xC2 = s.xC2 ?? shade(xC, 0.28);
  const ex = isLong ? rx * 0.68 : rx * 0.4;
  const ey = isLong ? cy - ry * 0.3 : cy - ry * 0.13;
  const mrx = (isLong ? rx * 0.8 : rx * 0.5) * (s.mw ?? 1);
  const mry = isLong ? ry * 0.27 : ry * 0.34;
  const mcy = isLong ? cy + ry * 0.62 : cy + ry * 0.44;
  const ny = mcy - mry * 0.45;
  const nose = s.nose ?? "dot";
  const noseC = s.noseC ?? "#2b2323";
  const whisk = isLight(fur) ? "#5a4646" : "#ffffff";
  const clip = `url(#hc${id})`;
  const mask = s.faceType === "mask";
  const hasTrunk = has("trunk");
  const dark = "#3a2a2a";

  /* ---------- ears ---------- */
  const ear = (sd: -1 | 1) => {
    const cls = `${sd < 0 ? "ear-l o-br" : "ear-r o-bl"}`;
    const k = s.ear ?? "round";
    if (k === "round") {
      const r = 34 * es;
      const cx = 200 + sd * rx * 0.74;
      const cyy = cy - ry * 0.74;
      return (
        <g className={cls}>
          <circle cx={cx} cy={cyy} r={r} fill={earC} />
          <circle cx={cx} cy={cyy} r={r * 0.58} fill={earIn} />
        </g>
      );
    }
    if (k === "point" || k === "bat") {
      const bat = k === "bat";
      const p: [Pt, Pt, Pt] = bat
        ? [[200 + sd * rx * 0.15, cy - ry * 0.72], [200 + sd * rx * 0.9, cy - ry * 0.5], [200 + sd * rx * 0.72, cy - ry - 88 * es]]
        : [[200 + sd * rx * 0.94, cy - ry * 0.2], [200 + sd * rx * 0.16, cy - ry * 0.9], [200 + sd * rx * 0.8, cy - ry * (0.95 + 0.52 * es)]];
      return (
        <g className={cls}>
          <path d={triPath(p)} fill={earC} stroke={earC} strokeWidth={14} strokeLinejoin="round" />
          <path d={triPath(shrink(p, 0.55))} fill={earIn} stroke={earIn} strokeWidth={6} strokeLinejoin="round" />
        </g>
      );
    }
    if (k === "long") {
      const cx = 200 + sd * rx * 0.42;
      const cyy = cy - ry - 56 * es;
      return (
        <g className={cls}>
          <ellipse cx={cx} cy={cyy} rx={28} ry={88 * es} fill={earC} transform={`rotate(${sd * 8} ${cx} ${cyy})`} />
          <ellipse cx={cx} cy={cyy + 6} rx={14} ry={68 * es} fill={earIn} transform={`rotate(${sd * 8} ${cx} ${cyy})`} />
        </g>
      );
    }
    if (k === "big") {
      const cx = 200 + sd * (rx + 36);
      return (
        <g className={cls}>
          <ellipse cx={cx} cy={cy - 6} rx={76 * es} ry={92 * es} fill={earC} />
          <ellipse cx={cx - sd * 8} cy={cy - 4} rx={52 * es} ry={68 * es} fill={earIn} />
        </g>
      );
    }
    if (k === "tall") {
      const cx = 200 + sd * rx * 0.5;
      const cyy = cy - ry * 0.95 - 38 * es;
      return (
        <g className={cls}>
          <ellipse cx={cx} cy={cyy} rx={22} ry={58 * es} fill={earC} transform={`rotate(${sd * 16} ${cx} ${cyy})`} />
          <ellipse cx={cx} cy={cyy + 4} rx={11} ry={40 * es} fill={earIn} transform={`rotate(${sd * 16} ${cx} ${cyy})`} />
        </g>
      );
    }
    return null;
  };
  const floppy = (sd: -1 | 1) => {
    if (s.ear !== "floppy") return null;
    const cx = 200 + sd * (rx + 2);
    return (
      <g className={`${sd < 0 ? "ear-l" : "ear-r"} o-t`}>
        <ellipse cx={cx} cy={cy + 14} rx={34 * es} ry={76 * es} fill={s.earC ?? furD} transform={`rotate(${sd * 12} ${cx} ${cy + 14})`} />
      </g>
    );
  };

  /* ---------- horns & antlers ---------- */
  const horn = (sd: -1 | 1) => {
    const hc = s.xC2 ?? "#f3e6c4";
    if (has("horns")) {
      return <path d={`M${200 + sd * rx * 0.55} ${cy - ry * 0.8} Q${200 + sd * (rx * 0.95 + 24)} ${cy - ry - 2} ${200 + sd * (rx * 0.9 + 14)} ${cy - ry - 52}`} stroke={hc} strokeWidth={24} strokeLinecap="round" fill="none" />;
    }
    if (has("goat")) {
      return <path d={`M${200 + sd * rx * 0.3} ${cy - ry * 0.9} Q${200 + sd * rx * 0.42} ${cy - ry - 80} ${200 + sd * rx * 0.85} ${cy - ry - 62}`} stroke={hc} strokeWidth={20} strokeLinecap="round" fill="none" />;
    }
    if (has("buffalo")) {
      return <path d={`M${200 + sd * rx * 0.65} ${cy - ry * 0.7} Q${200 + sd * (rx + 70)} ${cy - ry * 0.5} ${200 + sd * (rx + 52)} ${cy - ry - 40}`} stroke={hc} strokeWidth={26} strokeLinecap="round" fill="none" />;
    }
    return null;
  };
  const antlers = (sd: -1 | 1) => {
    if (!has("antlers")) return null;
    const c = xC;
    const bx = 200 + sd * rx * 0.4;
    const by = cy - ry * 0.85;
    return (
      <g stroke={c} strokeWidth={10} strokeLinecap="round" fill="none">
        <path d={`M${bx} ${by} Q${bx + sd * 40} ${by - 40} ${bx + sd * 34} ${by - 110}`} />
        <path d={`M${bx + sd * 22} ${by - 36} L${bx + sd * 78} ${by - 62}`} />
        <path d={`M${bx + sd * 30} ${by - 74} L${bx + sd * 74} ${by - 108}`} />
        <path d={`M${bx + sd * 34} ${by - 110} L${bx + sd * 22} ${by - 146}`} />
        <path d={`M${bx + sd * 34} ${by - 110} L${bx + sd * 56} ${by - 138}`} />
      </g>
    );
  };
  const moose = (sd: -1 | 1) => {
    if (!has("moose")) return null;
    const cx = 200 + sd * (rx + 46);
    const cyy = cy - ry * 0.62;
    return (
      <g fill={xC}>
        <rect x={200 + sd * rx * 0.3 - (sd < 0 ? 70 : 0)} y={cy - ry * 0.85} width={70} height={12} rx={6} transform={`rotate(${sd * -14} ${200 + sd * rx * 0.4} ${cy - ry * 0.85})`} />
        <ellipse cx={cx} cy={cyy} rx={52} ry={40} transform={`rotate(${sd * 22} ${cx} ${cyy})`} />
        {[-3, -1, 1, 3].map((i) => (
          <circle key={i} cx={cx + i * 13 + sd * 6} cy={cyy - 40 + Math.abs(i) * 2} r={9} />
        ))}
      </g>
    );
  };

  /* ---------- mane / spikes / wings ---------- */
  const mane = has("mane") && (
    <g>
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return <circle key={i} cx={200 + Math.cos(a) * (rx + 22)} cy={cy + Math.sin(a) * (ry + 20)} r={36} fill={i % 2 ? xC : xC2} />;
      })}
      <ellipse cx={200} cy={cy} rx={rx + 30} ry={ry + 26} fill={xC} />
    </g>
  );
  const spikes = (() => {
    if (!has("spikes")) return null;
    const pts: string[] = [];
    const n = 22;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * (1.02 + (i / n) * 0.96);
      const r1 = i % 2 === 0 ? 1.4 : 1.1;
      const rr = i % 2 === 0 ? 1 : 0;
      void rr;
      pts.push(`${(200 + Math.cos(a) * (rx + 4) * r1).toFixed(1)} ${(cy + 20 + Math.sin(a) * (ry + 10) * r1).toFixed(1)}`);
    }
    return <path d={`M${pts.join(" L")} Z`} fill={xC} stroke={xC} strokeWidth={8} strokeLinejoin="round" />;
  })();
  const wing = (sd: -1 | 1) => {
    if (!has("wings")) return null;
    const m = (px: number) => 200 + sd * px;
    return (
      <g className={`${sd < 0 ? "wing-l o-tr" : "wing-r o-tl"}`}>
        <path
          d={`M${m(90)} ${cy + 10} L${m(205)} ${cy - 90} Q${m(215)} ${cy - 20} ${m(190)} ${cy + 20} Q${m(180)} ${cy + 36} ${m(160)} ${cy + 40} Q${m(150)} ${cy + 66} ${m(125)} ${cy + 66} Q${m(115)} ${cy + 88} ${m(90)} ${cy + 80} Z`}
          fill={xC}
          stroke={shade(xC, 0.2)}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      </g>
    );
  };

  /* ---------- clipped patterns ---------- */
  const pattern = (
    <g clipPath={clip}>
      {has("tiger") && (
        <g fill={xC}>
          <ellipse cx={200} cy={cy - ry + 26} rx={7} ry={28} />
          <ellipse cx={166} cy={cy - ry + 30} rx={6} ry={22} transform={`rotate(20 166 ${cy - ry + 30})`} />
          <ellipse cx={234} cy={cy - ry + 30} rx={6} ry={22} transform={`rotate(-20 234 ${cy - ry + 30})`} />
          {[-1, 1].map((sd) =>
            [0, 1, 2].map((i) => (
              <ellipse key={`${sd}${i}`} cx={200 + sd * (rx - 14)} cy={cy - 20 + i * 30} rx={34} ry={7} transform={`rotate(${sd * (10 - i * 8)} ${200 + sd * (rx - 14)} ${cy - 20 + i * 30})`} />
            )),
          )}
        </g>
      )}
      {has("zebra") && (
        <g fill={xC}>
          {Array.from({ length: 11 }).map((_, i) => {
            const px = 200 + (i - 5) * 26;
            return <rect key={i} x={px - 7} y={cy - ry - 10} width={14} height={ry * 2.2} transform={`rotate(${(i - 5) * 4} ${px} ${cy})`} />;
          })}
        </g>
      )}
      {(has("spots") || has("rosettes")) &&
        SPOTS.map(([dx, dy, r], i) =>
          has("rosettes") ? (
            <g key={i}>
              <circle cx={200 + dx} cy={cy + dy} r={r + 4} fill="none" stroke={xC} strokeWidth={4} />
              <circle cx={200 + dx} cy={cy + dy} r={r - 4} fill={xC} />
            </g>
          ) : (
            <circle key={i} cx={200 + dx} cy={cy + dy} r={r} fill={xC} />
          ),
        )}
      {has("patches") &&
        [[-70, -52, 32, 26, -20], [66, -28, 30, 36, 18], [-96, 36, 22, 24, 0], [8, -96, 22, 14, 0]].map(([dx, dy, rxx, ryy, rot], i) => (
          <ellipse key={i} cx={200 + dx} cy={cy + dy} rx={rxx} ry={ryy} fill={xC} transform={`rotate(${rot} ${200 + dx} ${cy + dy})`} />
        ))}
      {has("blaze") && <ellipse cx={200} cy={cy - ry * 0.25} rx={15} ry={ry * 0.62} fill={xC2 ?? "#fff"} />}
      {has("stripe") && <ellipse cx={200} cy={cy - ry * 0.55} rx={18} ry={ry * 0.9} fill={xC} />}
      <ellipse cx={200 - rx * 0.28} cy={cy - ry * 0.55} rx={rx * 0.3} ry={ry * 0.16} fill="#fff" opacity={0.13} transform={`rotate(-18 ${200 - rx * 0.28} ${cy - ry * 0.55})`} />
    </g>
  );

  /* ---------- nose, mouth ---------- */
  const noseEl = () => {
    if (hasTrunk) return null;
    switch (nose) {
      case "tri":
        return <path d={`M186 ${ny - 5} Q200 ${ny - 11} 214 ${ny - 5} Q208 ${ny + 8} 200 ${ny + 11} Q192 ${ny + 8} 186 ${ny - 5}Z`} fill={noseC} stroke={noseC} strokeWidth={3} strokeLinejoin="round" />;
      case "dog":
        return (
          <g>
            <ellipse cx={200} cy={ny} rx={20} ry={14} fill={noseC} />
            <ellipse cx={193} cy={ny - 5} rx={6} ry={3.5} fill="#fff" opacity={0.55} />
          </g>
        );
      case "bear":
        return <ellipse cx={200} cy={ny} rx={17} ry={12} fill={noseC} />;
      case "pig":
        return (
          <g>
            <ellipse cx={200} cy={mcy - 2} rx={46} ry={34} fill={noseC} />
            <ellipse cx={200} cy={mcy - 2} rx={46} ry={34} fill="none" stroke={shade(noseC, -0.15)} strokeWidth={5} />
            <ellipse cx={183} cy={mcy - 4} rx={7} ry={11} fill="#a8506a" />
            <ellipse cx={217} cy={mcy - 4} rx={7} ry={11} fill="#a8506a" />
          </g>
        );
      case "horse":
        return (
          <g fill={s.noseC ?? shade(fur, -0.45)}>
            <ellipse cx={176} cy={ny + 6} rx={8} ry={14} transform={`rotate(-20 176 ${ny + 6})`} />
            <ellipse cx={224} cy={ny + 6} rx={8} ry={14} transform={`rotate(20 224 ${ny + 6})`} />
          </g>
        );
      case "none":
        return null;
      default:
        return <ellipse cx={200} cy={ny} rx={12} ry={8.5} fill={noseC} />;
    }
  };

  const my = nose === "pig" ? mcy + 28 : ny + 14;
  const mw = nose === "pig" ? 34 : Math.min(mrx * 0.66, 48);
  const mh = isLong ? 34 : 40;
  const smile = nose === "pig"
    ? `M170 ${mcy + 34} Q200 ${mcy + 52} 230 ${mcy + 34}`
    : `M200 ${ny + 8} V${ny + 18} M200 ${ny + 18} q-15 15 -30 3 M200 ${ny + 18} q15 15 30 3`;

  return (
    <g>
      <defs>
        <clipPath id={`hc${id}`}>
          <ellipse cx={200} cy={cy} rx={rx} ry={ry} />
        </clipPath>
      </defs>

      {/* back layer */}
      {mane}
      {spikes}
      {wing(-1)}
      {wing(1)}
      {antlers(-1)}
      {antlers(1)}
      {moose(-1)}
      {moose(1)}
      {horn(-1)}
      {horn(1)}
      {ear(-1)}
      {ear(1)}

      {/* neck + shoulders */}
      {(s.neck ?? isLong) && (
        <path d={`M${200 - rx * 0.62} ${cy + ry * 0.3} L${200 - rx * 1.0} 402 L${200 + rx * 1.0} 402 L${200 + rx * 0.62} ${cy + ry * 0.3} Z`} fill={fur} />
      )}
      <ellipse cx={200} cy={396} rx={isLong ? rx * 1.25 : rx * 1.1} ry={70} fill={s.body ?? fur} />
      {hasTrunk && null}

      {/* head */}
      <ellipse cx={200} cy={cy} rx={rx} ry={ry} fill={fur} />
      {pattern}

      {/* face patch */}
      {mask ? (
        <g fill={face}>
          <ellipse cx={200} cy={cy + ry * 0.22} rx={rx * 0.72} ry={ry * 0.68} />
          <circle cx={200 - ex} cy={ey} r={rx * 0.34} />
          <circle cx={200 + ex} cy={ey} r={rx * 0.34} />
        </g>
      ) : null}
      {nose !== "pig" && !hasTrunk && (
        <ellipse cx={200} cy={mcy} rx={mrx} ry={mry} fill={mask ? shade(face, 0.18) : face} />
      )}
      {hasTrunk && null}

      {/* eye masks */}
      {has("mask") && (
        <g fill="#34303a">
          <rect x={200 - ex - 34} y={ey - 22} width={ex * 2 + 68} height={44} rx={22} />
        </g>
      )}
      {has("panda") && (
        <g fill="#2a2630">
          <ellipse cx={200 - ex} cy={ey + 3} rx={26} ry={32} transform={`rotate(24 ${200 - ex} ${ey})`} />
          <ellipse cx={200 + ex} cy={ey + 3} rx={26} ry={32} transform={`rotate(-24 ${200 + ex} ${ey})`} />
        </g>
      )}
      {(has("eyering") || has("mask")) && (
        <g fill="#fff">
          <circle cx={200 - ex} cy={ey} r={19} />
          <circle cx={200 + ex} cy={ey} r={19} />
        </g>
      )}

      {/* cheeks & eyes */}
      {!has("nocheek") && !isLong && (
        <g fill="#ff8aa0" opacity={0.42}>
          <circle cx={200 - ex - 26} cy={ey + 40} r={15} />
          <circle cx={200 + ex + 26} cy={ey + 40} r={15} />
        </g>
      )}
      <Eye x={200 - ex} y={ey} r={isLong ? 12 : 14} kind={s.eye} c={s.eyeC} />
      <Eye x={200 + ex} y={ey} r={isLong ? 12 : 14} kind={s.eye} c={s.eyeC} />

      {/* trunk */}
      {hasTrunk && (
        <g className="trunk o-t">
          <path
            d={`M${200 - 34} ${cy - 18} Q${200 - 40} ${cy + 70} ${200 - 30} ${cy + 118} Q${200 - 24} ${cy + 152} ${200 + 8} ${cy + 148} Q${200 + 34} ${cy + 142} ${200 + 24} ${cy + 112} Q${200 + 16} ${cy + 80} ${200 + 34} ${cy - 18} Z`}
            fill={fur}
            stroke={furD}
            strokeWidth={4}
          />
          <g stroke={furD} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.7}>
            <path d={`M${200 - 30} ${cy + 20} q30 12 58 0`} />
            <path d={`M${200 - 31} ${cy + 46} q30 12 58 0`} />
            <path d={`M${200 - 30} ${cy + 72} q28 12 54 0`} />
            <path d={`M${200 - 28} ${cy + 98} q26 12 50 0`} />
          </g>
        </g>
      )}

      {/* nose + mouth */}
      {noseEl()}
      {!hasTrunk && (
        <g>
          <path className="mouth-shut" d={smile} stroke={dark} strokeWidth={5} strokeLinecap="round" fill="none" />
          <g className="mouth-open">
            <path d={`M${200 - mw} ${my} Q200 ${my - 6} ${200 + mw} ${my} Q${200 + mw * 0.92} ${my + mh} 200 ${my + mh} Q${200 - mw * 0.92} ${my + mh} ${200 - mw} ${my} Z`} fill="#5b1f2a" />
            <ellipse cx={200} cy={my + mh - 9} rx={mw * 0.58} ry={12} fill="#ff7e8f" />
            {s.fangs && (
              <g fill="#fff">
                <path d={`M${200 - mw * 0.72} ${my} l12 0 l-6 20 z`} />
                <path d={`M${200 + mw * 0.72 - 12} ${my} l12 0 l-6 20 z`} />
              </g>
            )}
            {s.buck && (
              <g fill="#fff" stroke="#e6dccb" strokeWidth={1.5}>
                <rect x={191} y={my} width={9} height={17} rx={2.5} />
                <rect x={200} y={my} width={9} height={17} rx={2.5} />
              </g>
            )}
          </g>
          {s.buck && (
            <g className="mouth-shut" fill="#fff" stroke="#d9cdb8" strokeWidth={1.5}>
              <rect x={191} y={ny + 18} width={9} height={15} rx={2.5} />
              <rect x={200} y={ny + 18} width={9} height={15} rx={2.5} />
            </g>
          )}
        </g>
      )}

      {/* whiskers */}
      {has("whiskers") && (
        <g stroke={whisk} strokeWidth={3} strokeLinecap="round" opacity={0.85}>
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M${200 + sd * 40} ${ny + 4} L${200 + sd * 112} ${ny - 14}`} />
              <path d={`M${200 + sd * 42} ${ny + 14} L${200 + sd * 118} ${ny + 14}`} />
              <path d={`M${200 + sd * 40} ${ny + 24} L${200 + sd * 112} ${ny + 42}`} />
            </g>
          ))}
        </g>
      )}

      {/* tusks, beard, tuft */}
      {has("tusks") && (
        <g stroke="#fffaf0" strokeWidth={17} strokeLinecap="round" fill="none">
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M${200 + sd * 52} ${mcy + 8} Q${200 + sd * 96} ${mcy + 56} ${200 + sd * 108} ${mcy + 8}`} />
          ))}
        </g>
      )}
      {has("walrus") && (
        <g>
          <g fill="#e9d8c0" stroke="#c9b595" strokeWidth={2}>
            <circle cx={176} cy={mcy - 2} r={18} />
            <circle cx={224} cy={mcy - 2} r={18} />
          </g>
          <g stroke="#fffaf0" strokeWidth={16} strokeLinecap="round" fill="none">
            <path d={`M${200 - 26} ${mcy + 14} Q${200 - 30} ${mcy + 56} ${200 - 24} ${mcy + 92}`} />
            <path d={`M${200 + 26} ${mcy + 14} Q${200 + 30} ${mcy + 56} ${200 + 24} ${mcy + 92}`} />
          </g>
        </g>
      )}
      {has("boar") && (
        <g stroke="#fffaf0" strokeWidth={11} strokeLinecap="round" fill="none">
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M${200 + sd * 40} ${mcy + 18} Q${200 + sd * 62} ${mcy + 26} ${200 + sd * 62} ${mcy - 14}`} />
          ))}
        </g>
      )}
      {has("beard") && <path d={`M${200 - 20} ${mcy + 34} Q200 ${mcy + 120} ${200 + 20} ${mcy + 34} Z`} fill={s.xC ?? furD} stroke={furD} strokeWidth={4} strokeLinejoin="round" />}
      {has("tuft") && (
        <g fill={xC}>
          <path d={`M${200 - 26} ${cy - ry + 12} Q${200 - 20} ${cy - ry - 36} ${200 - 2} ${cy - ry + 4} Q${200 + 8} ${cy - ry - 44} ${200 + 28} ${cy - ry + 12} Z`} />
        </g>
      )}
      {has("rhino") && (
        <g>
          <path d={`M${200 - 26} ${ny - 6} Q${200 - 12} ${ny - 90} ${200 + 8} ${ny - 98} Q${200 + 20} ${ny - 50} ${200 + 26} ${ny - 6} Z`} fill={s.xC2 ?? "#d8d2c4"} stroke="#a89f8c" strokeWidth={4} strokeLinejoin="round" />
          <circle cx={200 - 40} cy={ny + 6} r={4.5} fill="#33302a" />
          <circle cx={200 + 40} cy={ny + 6} r={4.5} fill="#33302a" />
        </g>
      )}

      {/* front layer */}
      {floppy(-1)}
      {floppy(1)}
    </g>
  );
}
