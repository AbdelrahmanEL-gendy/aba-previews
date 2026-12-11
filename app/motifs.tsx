// Brand signatures, each drawn from the practice's own identity.
// steps: Next Level ABA's logo is a stack of rainbow bars stepping upward.
// chalk: ABA Therapy Partners' site is a chalkboard of hand-drawn stars, planets and a rocket.

export const STEP_COLORS = ["#5a33c8", "#2747db", "#2fb84d", "#f0b119", "#f7931e", "#e8282b"];

/** The logo's bars, laid out as a rising staircase. Decorative. */
export function StepsBars({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 120 72" className={className} aria-hidden>
      {STEP_COLORS.map((c, i) => {
        const y = 62 - i * 11;
        const x = 4 + i * 6;
        const w = 46 + i * 9;
        return (
          <g key={c} className={animate ? "bar-in" : undefined} style={animate ? { animationDelay: `${0.15 + i * 0.08}s` } : undefined}>
            <rect x={x} y={y} width={w} height={8} rx={1.5} fill={c} />
            <path d={`M${x + w} ${y} l6 4 l-6 4 z`} fill="#26a6d9" />
          </g>
        );
      })}
    </svg>
  );
}

/** A thin stepped rainbow rule, used under the hero highlight. */
export function StepsUnderline() {
  return (
    <span aria-hidden className="absolute -bottom-[0.14em] left-0 flex h-[0.16em] w-full items-end gap-[0.06em]">
      {STEP_COLORS.map((c, i) => (
        <span
          key={c}
          className="bar-in block flex-1 rounded-[2px]"
          style={{ background: c, height: `${40 + i * 12}%`, animationDelay: `${0.4 + i * 0.07}s` }}
        />
      ))}
    </span>
  );
}

/** A single rounded bar in the practice's accent colour, for the neutral "plain" motif. */
export function PlainUnderline({ color = "currentColor" }: { color?: string }) {
  return (
    <span aria-hidden className="bar-in absolute -bottom-[0.12em] left-0 block h-[0.12em] w-full rounded-full" style={{ background: color, animationDelay: "0.4s" }} />
  );
}

/** Rough chalk texture shared by all chalk drawings on the page. */
export function ChalkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="chalk" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feComposite in="d" in2="n" operator="arithmetic" k1="0" k2="1" k3="-0.18" k4="0" />
        </filter>
      </defs>
    </svg>
  );
}

export function ChalkUnderline({ color = "currentColor" }: { color?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 24"
      preserveAspectRatio="none"
      className="absolute -bottom-[0.22em] left-[-2%] h-[0.32em] w-[104%] overflow-visible"
    >
      <path
        className="chalk-draw"
        style={{ ["--len" as string]: 340 }}
        d="M4 15 C 60 6, 120 4, 180 9 S 270 16, 296 7"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#chalk)"
      />
    </svg>
  );
}

export function ChalkStar({ className = "", color = "currentColor", delay = 0 }: { className?: string; color?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        className="chalk-draw"
        style={{ ["--len" as string]: 190, animationDelay: `${0.3 + delay}s` }}
        d="M24 4 L29.5 18.5 L44 19.5 L32.5 29 L36.5 44 L24 35.5 L11.5 44 L15.5 29 L4 19.5 L18.5 18.5 Z"
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinejoin="round"
        filter="url(#chalk)"
      />
    </svg>
  );
}

export function ChalkPlanet({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" filter="url(#chalk)">
        <circle className="chalk-draw" style={{ ["--len" as string]: 160, animationDelay: "0.5s" }} cx="60" cy="40" r="24" />
        <path
          className="chalk-draw"
          style={{ ["--len" as string]: 260, animationDelay: "0.8s" }}
          d="M16 52 C 6 60, 30 62, 60 52 S 118 26, 104 22 C 98 20, 90 22, 84 25"
        />
        <path className="chalk-draw" style={{ ["--len" as string]: 40, animationDelay: "1s" }} d="M48 32 q6 -6 14 -4" />
      </g>
    </svg>
  );
}
