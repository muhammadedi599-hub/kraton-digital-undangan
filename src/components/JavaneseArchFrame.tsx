import type { ReactNode } from "react";

interface JavaneseArchFrameProps {
  children: ReactNode;
  className?: string;
  glintPaused?: boolean;
}

// Stepped royal Javanese Kraton arch with metallic pradha gold double list
// and a central Gunungan/lung-lungan crest. Left & right paths use pathLength=1
// so GSAP draws the double list symmetrically from top center downward.
export function JavaneseArchFrame({
  children,
  className = "",
  glintPaused = false,
}: JavaneseArchFrameProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[268px] ${className}`}>
      <svg
        viewBox="0 0 340 460"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_12px_24px_rgba(36,22,14,0.14)]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="kratonGoldOuter"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#8A631A" />
            <stop offset="28%" stopColor="#F0D282" />
            <stop offset="52%" stopColor="#B68428" />
            <stop offset="78%" stopColor="#F4DC96" />
            <stop offset="100%" stopColor="#7D5714" />
          </linearGradient>

          <linearGradient
            id="kratonGoldInner"
            x1="100%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#E9C76E" />
            <stop offset="50%" stopColor="#9C7120" />
            <stop offset="100%" stopColor="#E6C265" />
          </linearGradient>

          <radialGradient
            id="kratonSilkVeil"
            cx="50%"
            cy="48%"
            r="62%"
            fx="50%"
            fy="48%"
          >
            <stop offset="0%" stopColor="#FAF4E8" stopOpacity="0.78" />
            <stop offset="58%" stopColor="#FAF4E8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FAF4E8" stopOpacity="0.34" />
          </radialGradient>

          <clipPath id="archFillRevealClip">
            <rect
              className="arch-fill-clip-rect"
              x="0"
              y="0"
              width="340"
              height="460"
            />
          </clipPath>
        </defs>

        {/* Translucent warm Kelir silk-veil fill so Mount Merapi shows softly behind */}
        <path
          className="arch-card-fill"
          clipPath="url(#archFillRevealClip)"
          d="M 170 22 C 138 22 122 38 118 52 L 94 52 C 74 52 62 66 60 86 L 44 96 C 24 108 14 134 14 166 L 14 396 C 14 426 36 446 66 446 L 274 446 C 304 446 326 426 326 396 L 326 166 C 326 134 316 108 296 96 L 280 86 C 278 66 266 52 246 52 L 222 52 C 218 38 202 22 170 22 Z"
          fill="url(#kratonSilkVeil)"
        />

        {/* Outer metallic gold list: Left & Right paths drawing from top center downward */}
        <path
          className="arch-stroke-outer"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          d="M 170 22 C 138 22 122 38 118 52 L 94 52 C 74 52 62 66 60 86 L 44 96 C 24 108 14 134 14 166 L 14 396 C 14 426 36 446 66 446 L 170 446"
          stroke="url(#kratonGoldOuter)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="arch-stroke-outer"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          d="M 170 22 C 202 22 218 38 222 52 L 246 52 C 266 52 278 66 280 86 L 296 96 C 316 108 326 134 326 166 L 326 396 C 326 426 304 446 274 446 L 170 446"
          stroke="url(#kratonGoldOuter)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner delicate gold list: Left & Right paths drawing right behind outer list */}
        <path
          className="arch-stroke-inner"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          d="M 170 32 C 144 32 130 46 126 60 L 100 60 C 82 60 71 72 69 92 L 53 102 C 35 113 24 136 24 166 L 24 394 C 24 418 42 436 66 436 L 170 436"
          stroke="url(#kratonGoldInner)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="arch-stroke-inner"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          d="M 170 32 C 196 32 210 46 214 60 L 240 60 C 258 60 269 72 271 92 L 287 102 C 305 113 316 136 316 166 L 316 394 C 316 418 298 436 274 436 L 170 436"
          stroke="url(#kratonGoldInner)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Traveling bright gold glint (lightweight GPU-friendly double stroke, no SVG blur filter) */}
        <path
          className={`arch-glint-travel ${glintPaused ? "motion-paused opacity-0" : ""}`}
          pathLength={1}
          strokeDasharray="0.11 1.4"
          strokeDashoffset="0.14"
          d="M 170 22 C 138 22 122 38 118 52 L 94 52 C 74 52 62 66 60 86 L 44 96 C 24 108 14 134 14 166 L 14 396 C 14 426 36 446 66 446 L 170 446"
          stroke="#F6DE98"
          strokeOpacity="0.55"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className={`arch-glint-travel ${glintPaused ? "motion-paused opacity-0" : ""}`}
          pathLength={1}
          strokeDasharray="0.11 1.4"
          strokeDashoffset="0.14"
          d="M 170 22 C 202 22 218 38 222 52 L 246 52 C 266 52 278 66 280 86 L 296 96 C 316 108 326 134 326 166 L 326 396 C 326 426 304 446 274 446 L 170 446"
          stroke="#F6DE98"
          strokeOpacity="0.55"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className={`arch-glint-travel ${glintPaused ? "motion-paused opacity-0" : ""}`}
          pathLength={1}
          strokeDasharray="0.09 1.42"
          strokeDashoffset="0.14"
          d="M 170 22 C 138 22 122 38 118 52 L 94 52 C 74 52 62 66 60 86 L 44 96 C 24 108 14 134 14 166 L 14 396 C 14 426 36 446 66 446 L 170 446"
          stroke="#FFFDF2"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className={`arch-glint-travel ${glintPaused ? "motion-paused opacity-0" : ""}`}
          pathLength={1}
          strokeDasharray="0.09 1.42"
          strokeDashoffset="0.14"
          d="M 170 22 C 202 22 218 38 222 52 L 246 52 C 266 52 278 66 280 86 L 296 96 C 316 108 326 134 326 166 L 326 396 C 326 426 304 446 274 446 L 170 446"
          stroke="#FFFDF2"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Javanese Gunungan bud & lung-lungan crest at the top crown + shoulder accents */}
        <g className="arch-crest" style={{ transformOrigin: "170px 22px" }}>
          <path
            d="M 170 4 C 175 11 180 16 180 22 C 180 27 175 30 170 31 C 165 30 160 27 160 22 C 160 16 165 11 170 4 Z"
            fill="url(#kratonGoldOuter)"
          />
          <path
            d="M 157 22 C 149 18 144 21 140 26 C 147 26 152 25 157 22 Z"
            fill="url(#kratonGoldOuter)"
          />
          <path
            d="M 183 22 C 191 18 196 21 200 26 C 193 26 188 25 183 22 Z"
            fill="url(#kratonGoldOuter)"
          />
          <circle cx="170" cy="21" r="2.2" fill="#FAF4E8" />
          {/* Subtle Javanese diamond accents on stepped shoulders */}
          <path d="M 94 48 L 98 52 L 94 56 L 90 52 Z" fill="url(#kratonGoldOuter)" />
          <path d="M 246 48 L 250 52 L 246 56 L 242 52 Z" fill="url(#kratonGoldOuter)" />
        </g>
      </svg>

      <div className="relative z-10 flex min-h-[346px] flex-col items-center justify-center px-6 pt-12 pb-10 text-center">
        {children}
      </div>
    </div>
  );
}
