import { useCallback, useEffect, useRef, useState } from "react";
import { App as NativeApp } from "@capacitor/app";
import { Capacitor, type PluginListenerHandle } from "@capacitor/core";
import { AnimalArt } from "./art/AnimalArt";
import { ANIMALS } from "./data/animals";
import { AnimalGrid, ParentButton, ParentPanel, Sheet } from "./components/Overlays";

const MIN_PLAY_MS = 1900;
const NOTES = ["♪", "★", "♫", "♥", "♪", "★"];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      {dir === "left" ? <path d="M15 4l-8 8 8 8" /> : <path d="M9 4l8 8-8 8" />}
    </svg>
  );
}

function Player() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [auto, setAuto] = useState(false);
  const [panel, setPanel] = useState<null | "grid" | "parent">(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const autoRef = useRef(false);
  const panelRef = useRef<null | "grid" | "parent">(panel);
  const swipe = useRef<{ x: number; t: number } | null>(null);
  autoRef.current = auto;
  panelRef.current = panel;

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    const a = audioRef.current;
    if (a) {
      a.onended = null;
      a.onerror = null;
      a.pause();
    }
    audioRef.current = null;
    setPlaying(false);
  }, []);

  const playAt = useCallback(
    (i: number) => {
      stop();
      setIdx(i);
      const an = ANIMALS[i];
      const a = new Audio(an.sound);
      a.preload = "auto";
      audioRef.current = a;
      const startedAt = Date.now();
      const finish = () => {
        const wait = Math.max(0, MIN_PLAY_MS - (Date.now() - startedAt));
        timer.current = window.setTimeout(() => {
          setPlaying(false);
          audioRef.current = null;
          if (autoRef.current) {
            timer.current = window.setTimeout(() => {
              if (autoRef.current) playAt((i + 1) % ANIMALS.length);
            }, 700);
          }
        }, wait);
      };
      a.onended = finish;
      a.onerror = finish;
      setPlaying(true);
      const p = a.play();
      if (p) p.catch(finish);
    },
    [stop],
  );

  const go = useCallback(
    (dir: 1 | -1) => {
      const n = (idx + dir + ANIMALS.length) % ANIMALS.length;
      if (autoRef.current) playAt(n);
      else {
        stop();
        setIdx(n);
      }
    },
    [idx, playAt, stop],
  );

  const toggleAuto = () => {
    if (auto) {
      setAuto(false);
      autoRef.current = false;
      stop();
    } else {
      setAuto(true);
      autoRef.current = true;
      playAt(idx);
    }
  };

  useEffect(() => {
    const onHide = () => {
      if (document.hidden) {
        setAuto(false);
        autoRef.current = false;
        stop();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " " || e.key === "Enter") playAt(idx);
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("keydown", onKey);
      stop();
    };
  }, [go, idx, playAt, stop]);

  // Android's system Back button first dismisses an open panel, then exits the app.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let active = true;
    let backButtonListener: PluginListenerHandle | undefined;
    void NativeApp.addListener("backButton", () => {
      if (panelRef.current) {
        setPanel(null);
        return;
      }
      setAuto(false);
      autoRef.current = false;
      stop();
      void NativeApp.exitApp();
    })
      .then((listener) => {
        if (!active) {
          void listener.remove();
          return;
        }
        backButtonListener = listener;
      })
      .catch((error: unknown) => console.warn("Could not register Android Back handling.", error));

    return () => {
      active = false;
      void backButtonListener?.remove();
    };
  }, [stop]);

  const animal = ANIMALS[idx];

  const onDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, t: Date.now() };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    else playAt(idx);
  };

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden transition-colors duration-500 landscape:flex-row"
      style={{ backgroundColor: animal.bg }}
    >
      {/* decoration */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/10 to-white/30" />
      <div className="drift pointer-events-none absolute -left-10 top-24 h-40 w-40 rounded-full bg-white/40" />
      <div className="drift pointer-events-none absolute -right-8 bottom-52 h-52 w-52 rounded-full bg-white/30" style={{ animationDelay: "-3s" }} />
      <div className="drift pointer-events-none absolute right-10 top-10 h-16 w-16 rounded-full bg-yellow-200/70" style={{ animationDelay: "-5s" }} />

      {/* top bar */}
      <header className="relative z-10 flex items-center justify-between gap-2 px-3 pt-3 landscape:absolute landscape:inset-x-0 landscape:top-0 landscape:pt-2">
        <button
          onClick={() => {
            stop();
            setAuto(false);
            setPanel("grid");
          }}
          aria-label="All animals"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-sky-600 shadow-[0_5px_0_#bae6fd] active:translate-y-1 active:shadow-none"
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
            {[4, 10, 16].flatMap((x) => [4, 10, 16].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="4.5" height="4.5" rx="1.2" />))}
          </svg>
        </button>
        <button
          onClick={toggleAuto}
          aria-pressed={auto}
          className={`flex h-14 items-center gap-2 rounded-full px-5 text-lg font-extrabold shadow-[0_5px_0_rgba(0,0,0,0.15)] active:translate-y-1 active:shadow-none ${
            auto ? "bg-orange-500 text-white" : "bg-white text-orange-600"
          }`}
        >
          {auto ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <rect x="5" y="4" width="5" height="16" rx="1.5" />
              <rect x="14" y="4" width="5" height="16" rx="1.5" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 4l9 8-9 8zM12 4l9 8-9 8z" />
            </svg>
          )}
          {auto ? "Stop" : "Play all"}
        </button>
        <ParentButton onOpen={() => { stop(); setAuto(false); setPanel("parent"); }} />
      </header>

      {/* stage */}
      <main className="relative z-10 flex min-h-0 min-w-0 flex-1 items-center justify-center px-3 pb-5 pt-2 landscape:pt-16">
        <div
          key={animal.id}
          className="pop-in relative aspect-square w-[min(92vw,calc(100vh-345px))] touch-pan-y landscape:w-[min(calc(100vh-130px),48vw)]"
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (swipe.current = null)}
        >
          <div
            className="absolute inset-0 rounded-[2.75rem] shadow-[0_14px_0_rgba(0,0,0,0.10)] ring-[6px] ring-white"
            style={{ background: `radial-gradient(circle at 50% 38%, #ffffff 0%, ${animal.bg} 85%)` }}
          />
          <AnimalArt spec={animal.art} anim={animal.anim} playing={playing} accent={animal.accent} label={animal.name} className="absolute inset-0 h-full w-full p-3" />
          {playing &&
            NOTES.map((n, i) => (
              <span
                key={i}
                className="float-note text-4xl font-extrabold"
                style={{ left: `${10 + i * 15}%`, animationDelay: `${i * 0.35}s`, color: animal.accent, ["--r" as string]: `${(i % 2 ? 1 : -1) * 25}deg` }}
              >
                {n}
              </span>
            ))}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-7 py-1 text-[2.1rem] font-extrabold leading-tight shadow-[0_6px_0_rgba(0,0,0,0.12)]" style={{ color: animal.accent }}>
            {animal.name}
          </div>
        </div>
      </main>

      {/* controls */}
      <footer className="relative z-10 flex items-center justify-center gap-5 px-4 pb-7 pt-3 landscape:w-[34%] landscape:flex-col landscape:gap-6 landscape:pb-4 landscape:pt-14">
        <button
          onClick={() => go(-1)}
          aria-label="Previous animal"
          className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white text-sky-600 shadow-[0_7px_0_#bae6fd] active:translate-y-1 active:shadow-[0_2px_0_#bae6fd] landscape:order-2"
        >
          <Arrow dir="left" />
        </button>
        <button
          onClick={() => playAt(idx)}
          aria-label={`Play ${animal.name} sound`}
          className={`order-none flex h-[132px] w-[132px] items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-b from-emerald-400 to-green-600 text-white shadow-[0_10px_0_#15803d,0_18px_28px_rgba(21,128,61,0.4)] active:translate-y-2 active:shadow-[0_2px_0_#15803d] landscape:order-1 ${
            playing ? "" : "play-pulse"
          }`}
        >
          {playing ? (
            <div className="flex h-14 items-end gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="w-3 origin-bottom rounded-full bg-white" style={{ height: "100%", animation: `talk ${0.4 + i * 0.07}s ease-in-out infinite`, animationDelay: `${i * 0.06}s` }} />
              ))}
            </div>
          ) : (
            <svg width="66" height="66" viewBox="0 0 24 24" fill="currentColor" className="ml-1.5 drop-shadow">
              <path d="M7 3.8c0-1.2 1.3-1.9 2.3-1.3l11 7.2c.9.6.9 1.9 0 2.5l-11 7.2c-1 .6-2.3-.1-2.3-1.3z" />
            </svg>
          )}
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next animal"
          className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white text-sky-600 shadow-[0_7px_0_#bae6fd] active:translate-y-1 active:shadow-[0_2px_0_#bae6fd] landscape:order-3"
        >
          <Arrow dir="right" />
        </button>
      </footer>

      {panel === "grid" && (
        <AnimalGrid
          current={idx}
          onPick={(i) => {
            setIdx(i);
            setPanel(null);
          }}
          onClose={() => setPanel(null)}
        />
      )}
      {panel === "parent" && <ParentPanel onClose={() => setPanel(null)} />}
    </div>
  );
}

export default function App() {
  return window.location.hash === "#sheet" ? <Sheet /> : <Player />;
}
