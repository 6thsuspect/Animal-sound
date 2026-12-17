import { Mammal, type MammalSpec } from "./Mammal";
import { Bird, type BirdSpec } from "./Bird";
import { Croc, Frog, Insect, Sea, Snake, type CrocSpec, type FrogSpec, type InsectSpec, type SeaSpec, type SnakeSpec } from "./Critters";

export type ArtSpec = MammalSpec | BirdSpec | FrogSpec | InsectSpec | SnakeSpec | CrocSpec | SeaSpec;

export type AnimStyle = "hop" | "roar" | "howl" | "sway" | "shake" | "nod" | "flap" | "swim" | "wiggle" | "buzz" | "puff" | "bob";

type Props = {
  spec: ArtSpec;
  anim: AnimStyle;
  playing: boolean;
  accent: string;
  label: string;
  className?: string;
};

export function AnimalArt({ spec, anim, playing, accent, label, className }: Props) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={label}
      className={`${className ?? ""} ${playing ? "playing" : ""} anim-${anim}`}
      style={{ overflow: "visible" }}
    >
      <g className="a-breathe">
        <g className="a-act">
          {spec.t === "m" && <Mammal s={spec} />}
          {spec.t === "b" && <Bird s={spec} />}
          {spec.t === "f" && <Frog s={spec} />}
          {spec.t === "i" && <Insect s={spec} />}
          {spec.t === "s" && <Snake s={spec} />}
          {spec.t === "c" && <Croc s={spec} />}
          {spec.t === "w" && <Sea s={spec} />}
        </g>
      </g>
      <g fill="none" stroke={accent} strokeWidth={10} strokeLinecap="round">
        {[1, 2, 3].map((i) => (
          <g key={i} className={`wave w${i}`}>
            <path d="M372 186 Q402 235 372 284" />
            <path d="M28 186 Q-2 235 28 284" />
          </g>
        ))}
      </g>
    </svg>
  );
}
