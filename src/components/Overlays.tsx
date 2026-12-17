import { useEffect, useRef, useState } from "react";
import { AnimalArt } from "../art/AnimalArt";
import { ANIMALS, ALL_ART, type Animal } from "../data/animals";

/* ----------------------------------------------------------- animal grid */
export function AnimalGrid({ current, onPick, onClose }: { current: number; onPick: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>("[data-active='true']")?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#fff6e5]">
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
        <div className="text-2xl font-extrabold text-amber-900">Pick a friend</div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-[0_6px_0_#be123c] active:translate-y-1 active:shadow-[0_2px_0_#be123c]"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <div ref={ref} className="still no-scrollbar grid flex-1 grid-cols-3 content-start gap-3 overflow-y-auto p-4 pb-10 sm:grid-cols-4 landscape:grid-cols-5 md:grid-cols-5">
        {ANIMALS.map((a, i) => (
          <button
            key={a.id}
            data-active={i === current}
            onClick={() => onPick(i)}
            className={`relative flex flex-col items-center rounded-3xl p-1.5 pb-2 shadow-md transition active:scale-95 ${i === current ? "ring-4 ring-emerald-500" : "ring-2 ring-white"}`}
            style={{ backgroundColor: a.bg }}
          >
            <AnimalArt spec={a.art} anim={a.anim} playing={false} accent={a.accent} label={a.name} className="aspect-square w-full" />
            <span className="-mt-1 text-[15px] font-extrabold leading-tight text-slate-800">{a.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- parent corner */
export function ParentPanel({ onClose }: { onClose: () => void }) {
  const native = typeof window !== "undefined" && !!(window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.();
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div>
          <div className="text-xl font-extrabold text-slate-800">For grown-ups</div>
          <div className="text-sm text-slate-500">Animal Friends · {ANIMALS.length} animals</div>
        </div>
        <button onClick={onClose} className="rounded-full bg-slate-800 px-5 py-3 text-base font-bold text-white active:scale-95">
          Back to play
        </button>
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-4 text-slate-700" style={{ userSelect: "text" }}>
        <ul className="mb-4 list-disc space-y-1 pl-5 text-[15px]">
          <li>Made for toddlers: big buttons, one tap to hear and see an animal.</li>
          <li>Every sound is a genuine field or zoo recording of the real animal. No synthesised or AI-generated audio.</li>
          <li>Works fully offline. No ads, no accounts, no tracking, no in-app purchases.</li>
          <li>Tap the big green play button (or the animal) to hear the sound. Swipe or use the arrows to change animal. “Play all” plays every animal in turn.</li>
        </ul>
        {!native && (
          <a href="./animal-friends.apk" download className="mb-5 block rounded-2xl bg-emerald-600 px-4 py-3 text-center text-base font-bold text-white">
            Download the Android app (APK)
          </a>
        )}
        <h2 className="mb-2 text-lg font-extrabold text-slate-800">Sound credits</h2>
        <p className="mb-3 text-sm text-slate-500">
          Recordings come from Wikimedia Commons and its contributors (including Xeno-canto and the U.S. National Park Service). Clips were trimmed and volume-levelled; nothing else was changed.
        </p>
        <ul className="space-y-2 pb-10">
          {ANIMALS.map((a: Animal) => (
            <li key={a.id} className="rounded-xl bg-slate-50 p-3 text-[13px] leading-snug">
              <span className="font-bold text-slate-800">{a.name}</span> — {a.credit.title}
              <br />
              <span className="text-slate-500">
                {a.credit.author} · {a.credit.license}
              </span>
              <br />
              <span className="break-all text-sky-700">{a.credit.url}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* --------------------------------------- hold-to-open parent button */
export function ParentButton({ onOpen }: { onOpen: () => void }) {
  const [holding, setHolding] = useState(false);
  const t = useRef<number | undefined>(undefined);
  const start = () => {
    setHolding(true);
    t.current = window.setTimeout(() => {
      setHolding(false);
      onOpen();
    }, 1800);
  };
  const cancel = () => {
    setHolding(false);
    window.clearTimeout(t.current);
  };
  return (
    <button
      aria-label="Grown-ups: press and hold"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(e) => e.preventDefault()}
      className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-slate-500 shadow"
    >
      <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
        {holding && <circle cx="28" cy="28" r="20" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="126" style={{ animation: "ring 1.8s linear forwards" }} />}
      </svg>
      <span className="text-lg font-extrabold">i</span>
    </button>
  );
}

/* ----------------------------------------- dev contact sheet (#sheet) */
export function Sheet() {
  return (
    <div className="still h-full overflow-auto bg-white p-2" style={{ overflow: "auto" }}>
      <div className="grid grid-cols-8 gap-1">
        {ALL_ART.map((a) => (
          <div key={a.id} className="rounded-lg p-0.5 text-center" style={{ backgroundColor: a.bg }}>
            <AnimalArt spec={a.art} anim={a.anim} playing={false} accent={a.accent} label={a.id} className="aspect-square w-full" />
            <div className="text-[11px] font-bold leading-none text-slate-800">{a.id}{a.hasSound ? "" : " ✗"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
