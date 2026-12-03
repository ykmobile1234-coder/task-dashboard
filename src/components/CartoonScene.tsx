import type { FunnyTheme, UrgencyStage } from '../types';

interface CartoonSceneProps {
  theme: FunnyTheme;
  stage: UrgencyStage;
  progressPercent: number; // 0 to 100
}

export function CartoonScene({ theme, stage, progressPercent }: CartoonSceneProps) {
  const effectiveStage = stage === 'completed' ? 'calm' : stage;
  const pct = Math.min(100, Math.max(0, progressPercent));

  if (theme === 'bomb') return <BombScene stage={effectiveStage} pct={pct} />;
  if (theme === 'water') return <WaterTankScene stage={effectiveStage} pct={pct} />;
  if (theme === 'volcano') return <VolcanoScene stage={effectiveStage} pct={pct} />;
  if (theme === 'concert') return <ConcertScene stage={effectiveStage} pct={pct} />;
  if (theme === 'dragon') return <DragonScene stage={effectiveStage} pct={pct} />;
  if (theme === 'skate') return <SkateScene stage={effectiveStage} pct={pct} />;
  if (theme === 'rocket') return <RocketScene stage={effectiveStage} pct={pct} />;
  if (theme === 'levelup') return <LevelUpScene stage={effectiveStage} pct={pct} />;
  return <DinoScene stage={effectiveStage} pct={pct} />;
}

/* ============================================================================
   1. COOL COMIC FUSE BOMB (8–10yo Graphic Novel Style)
   Consistent character, sneakers, brass collar & backdrop across all 4 stages
   ============================================================================ */
function BombScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isCalm = stage === 'calm';
  const isAnxious = stage === 'warning';
  const isPanic = stage === 'critical';
  const isBoom = stage === 'overdue';

  // Fuse tip smoothly burns closer to the cap as pct climbs from 38 -> 100
  const fuseProgress = isCalm ? 0 : isBoom ? 1 : Math.min(1, Math.max(0, (pct - 30) / 70));
  const sparkX = 438 - fuseProgress * 88;
  const sparkY = 92 + fuseProgress * 58;

  const animClass = isCalm
    ? 'svg-calm'
    : isAnxious
    ? 'svg-anxious'
    : isPanic
    ? 'svg-panic'
    : 'svg-boom';

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Fuse bomb ${stage}`}>
      <defs>
        <radialGradient id="bombBg" cx="50%" cy="46%" r="60%">
          <stop offset="0%" stopColor={isPanic || isBoom ? '#FFE0C2' : '#FFF4E4'} />
          <stop offset="100%" stopColor={isPanic || isBoom ? '#FFC49E' : '#FFE4C7'} />
        </radialGradient>
        <pattern id="halftoneWarm" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.2" fill="#E89A63" opacity="0.16" />
        </pattern>
        <radialGradient id="bombBody" cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#4B485C" />
          <stop offset="55%" stopColor="#2A2736" />
          <stop offset="100%" stopColor="#17151F" />
        </radialGradient>
      </defs>

      {/* Consistent Comic Backdrop */}
      <rect width="640" height="480" fill="url(#bombBg)" />
      <rect width="640" height="480" fill="url(#halftoneWarm)" />

      {/* Ground Shadow */}
      <ellipse cx="320" cy="420" rx={isBoom ? 155 : 126} ry="22" fill="#C97F52" opacity="0.28" />

      {/* Boom Comic Starburst Behind Character */}
      {isBoom && (
        <g className="svg-burst">
          <polygon
            points="320,30 358,118 446,66 426,158 532,150 462,226 558,274 458,306 502,394 402,366 382,448 320,382 258,448 238,366 138,394 182,306 82,274 178,226 108,150 214,158 194,66 282,118"
            fill="#FFD166"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <polygon
            points="320,76 350,148 416,112 400,186 480,182 426,240 496,276 422,298 450,362 378,342 362,402 320,354 278,402 262,342 190,362 218,298 144,276 214,240 160,182 240,186 224,112 290,148"
            fill="#FF6B4A"
            stroke="#1E1B24"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Main Character Group */}
      <g className={animClass} style={{ transformOrigin: '320px 300px' }}>
        {/* Chunky Red High-Top Sneakers (Consistent in all 4 stages) */}
        <g stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
          {/* Left leg + sneaker */}
          <path d="M266 368 L260 398" strokeLinecap="round" strokeWidth="11" />
          <path d="M214 404 C214 388 232 380 264 380 L282 380 L282 414 L214 414 Z" fill="#FF4D4F" />
          <rect x="212" y="408" width="74" height="12" rx="5" fill="#FFFFFF" />
          <line x1="242" y1="388" x2="256" y2="394" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

          {/* Right leg + sneaker */}
          <path d="M374 368 L380 398" strokeLinecap="round" strokeWidth="11" />
          <path d="M426 404 C426 388 408 380 376 380 L358 380 L358 414 L426 414 Z" fill="#FF4D4F" />
          <rect x="354" y="408" width="74" height="12" rx="5" fill="#FFFFFF" />
          <line x1="398" y1="388" x2="384" y2="394" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Brass Fuse Cap */}
        <g>
          <path
            d="M284 166 L290 132 C292 124 348 124 350 132 L356 166 Z"
            fill="#F4A236"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <rect x="282" y="152" width="76" height="16" rx="6" fill="#FFD166" stroke="#1E1B24" strokeWidth="6" />
        </g>

        {/* Rope Fuse (Calm = long coiled, Anxious = medium lit, Panic = short frantic, Boom = giant smoke afro!) */}
        {!isBoom ? (
          <g>
            {isCalm && (
              <path
                d="M320 128 C320 82 372 62 414 82 C448 98 446 138 416 142 C394 145 388 122 406 112"
                fill="none"
                stroke="#1E1B24"
                strokeWidth="16"
                strokeLinecap="round"
              />
            )}
            {isCalm && (
              <path
                d="M320 128 C320 82 372 62 414 82 C448 98 446 138 416 142 C394 145 388 122 406 112"
                fill="none"
                stroke="#D9A875"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="10 6"
              />
            )}
            {(isAnxious || isPanic) && (
              <>
                <path
                  d={`M320 128 Q${(320 + sparkX) / 2} ${sparkY - 30} ${sparkX} ${sparkY}`}
                  fill="none"
                  stroke="#1E1B24"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d={`M320 128 Q${(320 + sparkX) / 2} ${sparkY - 30} ${sparkX} ${sparkY}`}
                  fill="none"
                  stroke="#D9A875"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="9 6"
                />
                {/* Animated Crackling Spark */}
                <g transform={`translate(${sparkX}, ${sparkY})`} className="svg-spark">
                  <polygon
                    points="0,-32 8,-10 30,-14 13,2 28,22 5,12 -6,30 -10,9 -32,12 -14,-4 -26,-22 -5,-12"
                    fill="#FF595E"
                    stroke="#1E1B24"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="0,-19 5,-6 18,-8 8,2 16,13 3,7 -4,18 -6,5 -18,7 -8,-3 -15,-13 -3,-7"
                    fill="#FFE66D"
                  />
                </g>
              </>
            )}
          </g>
        ) : (
          /* Comical Fluffy Smoke Cloud Hair after POOF! */
          <g stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
            <path
              d="M210 184 C180 156 196 106 238 106 C248 64 304 46 340 74 C378 52 432 76 426 122 C464 132 466 184 422 198 C402 214 234 214 210 184 Z"
              fill="#DCE1E9"
            />
            <path d="M250 124 C264 106 292 106 302 122" fill="none" stroke="#9BA4B5" strokeWidth="6" strokeLinecap="round" />
            <path d="M342 106 C362 96 388 108 390 128" fill="none" stroke="#9BA4B5" strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {/* Spherical Iron Body */}
        <circle cx="320" cy="278" r="118" fill="url(#bombBody)" stroke="#1E1B24" strokeWidth="8" />
        {/* Crisp Comic Rim Highlight */}
        <path
          d="M238 228 C252 196 282 178 314 176"
          fill="none"
          stroke="#7A7691"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.7"
        />
        {isPanic && (
          <circle
            cx="320"
            cy="278"
            r="112"
            fill="none"
            stroke="#FF6B4A"
            strokeWidth="8"
            opacity="0.55"
          />
        )}

        {/* Soot smudges when Boom */}
        {isBoom && (
          <g fill="#12101A" opacity="0.55">
            <ellipse cx="242" cy="312" rx="18" ry="10" transform="rotate(-22 242 312)" />
            <ellipse cx="394" cy="318" rx="20" ry="11" transform="rotate(18 394 318)" />
            <ellipse cx="318" cy="198" rx="24" ry="9" />
          </g>
        )}

        {/* Expressive Comic Face (Same eyes & anchor position, escalating emotion!) */}
        {isCalm && (
          <g>
            {/* Cool Half-Lidded Eyes */}
            <circle cx="278" cy="272" r="24" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="362" cy="272" r="24" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="283" cy="274" r="10" fill="#1E1B24" />
            <circle cx="367" cy="274" r="10" fill="#1E1B24" />
            <circle cx="286" cy="270" r="3.5" fill="#FFFFFF" />
            <circle cx="370" cy="270" r="3.5" fill="#FFFFFF" />
            {/* Cool relaxed eyelids */}
            <path d="M250 264 L306 268" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            <path d="M334 268 L390 264" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            {/* Confident smirk */}
            <path d="M286 324 Q324 342 360 318" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}

        {isAnxious && (
          <g>
            {/* Wide Worried Eyes Looking Up at the Lit Fuse */}
            <circle cx="278" cy="274" r="27" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="362" cy="274" r="27" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="288" cy="260" r="10" fill="#1E1B24" />
            <circle cx="372" cy="260" r="10" fill="#1E1B24" />
            <circle cx="291" cy="256" r="3.5" fill="#FFFFFF" />
            <circle cx="375" cy="256" r="3.5" fill="#FFFFFF" />
            {/* Worried angled comic eyebrows */}
            <path d="M250 242 L296 228" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            <path d="M390 242 L344 228" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            {/* Wavy nervous mouth */}
            <path
              d="M284 330 Q298 318 312 330 T340 330 T358 326"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Single Animated Sweat Drop */}
            <g className="sweat-a">
              <path
                d="M412 224 C412 224 398 246 398 256 C398 264 404 270 412 270 C420 270 426 264 426 256 C426 246 412 224 412 224 Z"
                fill="#7BDFF2"
                stroke="#1E1B24"
                strokeWidth="5"
              />
            </g>
          </g>
        )}

        {isPanic && (
          <g>
            {/* Giant Bulging Panicked Eyes */}
            <circle cx="276" cy="272" r="32" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="364" cy="272" r="32" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="276" cy="272" r="7" fill="#1E1B24" />
            <circle cx="364" cy="272" r="7" fill="#1E1B24" />
            {/* Steep panicked eyebrows */}
            <path d="M244 234 L296 220" stroke="#FFD166" strokeWidth="9" strokeLinecap="round" />
            <path d="M396 234 L344 220" stroke="#FFD166" strokeWidth="9" strokeLinecap="round" />
            {/* Gritted Comic Teeth */}
            <rect x="274" y="316" width="92" height="34" rx="14" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <line x1="274" y1="333" x2="366" y2="333" stroke="#1E1B24" strokeWidth="4" />
            <line x1="298" y1="316" x2="298" y2="350" stroke="#1E1B24" strokeWidth="4" />
            <line x1="320" y1="316" x2="320" y2="350" stroke="#1E1B24" strokeWidth="4" />
            <line x1="342" y1="316" x2="342" y2="350" stroke="#1E1B24" strokeWidth="4" />
            {/* Flying Sweat Drops & Shake Lines */}
            <g className="sweat-a">
              <path d="M188 220 C188 220 174 238 174 246 C174 253 180 258 188 258 C196 258 202 253 202 246 C202 238 188 220 188 220 Z" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="5" />
            </g>
            <g className="sweat-b">
              <path d="M452 214 C452 214 438 232 438 240 C438 247 444 252 452 252 C460 252 466 247 466 240 C466 232 452 214 452 214 Z" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="5" />
            </g>
            <path d="M174 276 Q162 294 176 314" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
            <path d="M466 276 Q478 294 464 314" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {isBoom && (
          <g>
            {/* Dizzy Spiral Comic Eyes */}
            <circle cx="276" cy="274" r="29" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="364" cy="274" r="29" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <path
              d="M276 274 m-15 0 a15 15 0 1 0 30 0 a11 11 0 1 0 -22 0 a6 6 0 1 0 12 0"
              fill="none"
              stroke="#1E1B24"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M364 274 m-15 0 a15 15 0 1 0 30 0 a11 11 0 1 0 -22 0 a6 6 0 1 0 12 0"
              fill="none"
              stroke="#1E1B24"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Goofy stunned open smile */}
            <path d="M286 326 Q320 356 354 326 Q320 318 286 326 Z" fill="#FF6B6B" stroke="#1E1B24" strokeWidth="5" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   2. OVERPRESSURIZED AQUA TANK (8–10yo Sci-Fi Comic Style)
   Same glass tank, steel frame, pressure gauge & goggled Turbo Fish in all 4 stages
   ============================================================================ */
function WaterTankScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isCalm = stage === 'calm';
  const isAnxious = stage === 'warning';
  const isPanic = stage === 'critical';
  const isBoom = stage === 'overdue';

  // Water rises smoothly inside the tank from y=250 (calm) up to y=132 (brimming!)
  const waterTopY = isCalm
    ? 250 - (pct / 38) * 35
    : isAnxious
    ? 215 - ((pct - 38) / 34) * 52
    : isPanic
    ? 163 - ((pct - 72) / 28) * 31
    : 138;

  // Pressure gauge needle rotates smoothly from -75deg (green) to +75deg (red)
  const needleAngle = -75 + (pct / 100) * 150;
  const fishY = isBoom ? 96 : Math.max(198, waterTopY + 58);

  const animClass = isCalm
    ? 'svg-calm'
    : isAnxious
    ? 'svg-anxious'
    : isPanic
    ? 'svg-panic'
    : 'svg-boom';

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Aqua tank ${stage}`}>
      <defs>
        <radialGradient id="aquaBg" cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#EFFAFF" />
          <stop offset="100%" stopColor="#CBEBFF" />
        </radialGradient>
        <pattern id="halftoneAqua" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.2" fill="#2A9DF4" opacity="0.13" />
        </pattern>
        <clipPath id="tankGlassClip">
          <rect x="190" y="128" width="244" height="254" rx="22" />
        </clipPath>
      </defs>

      <rect width="640" height="480" fill="url(#aquaBg)" />
      <rect width="640" height="480" fill="url(#halftoneAqua)" />
      <ellipse cx="312" cy="422" rx="165" ry="20" fill="#4A90C2" opacity="0.22" />

      {/* Side Pressure Pipe + Live Analog Gauge (Consistent across all 4 stages) */}
      <g stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round">
        <path d="M434 260 L492 260 L492 214" fill="none" strokeWidth="18" strokeLinecap="round" />
        <path d="M434 260 L492 260 L492 214" fill="none" stroke="#8C99AD" strokeWidth="8" strokeLinecap="round" />
        <circle cx="492" cy="186" r="42" fill="#FFFFFF" />
        {/* Green / Yellow / Red gauge arc */}
        <path d="M462 198 A32 32 0 0 1 482 156" fill="none" stroke="#2EC4B6" strokeWidth="10" />
        <path d="M482 156 A32 32 0 0 1 508 158" fill="none" stroke="#FFB703" strokeWidth="10" />
        <path d="M508 158 A32 32 0 0 1 522 198" fill="none" stroke="#FF595E" strokeWidth="10" />
        {/* Live Rotating Needle */}
        <g transform={`translate(492, 190) rotate(${needleAngle})`}>
          <line x1="0" y1="6" x2="0" y2="-28" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="6" fill="#FF595E" stroke="#1E1B24" strokeWidth="4" />
        </g>
      </g>

      {/* Main Tank Assembly */}
      <g className={animClass} style={{ transformOrigin: '312px 270px' }}>
        {/* Giant Overflow Geyser & Tidal Splash when Boom! */}
        {isBoom && (
          <g stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round">
            <path
              d="M210 132 C170 50 110 86 96 154 C144 134 170 156 188 184 L436 184 C454 156 480 134 528 154 C514 86 454 50 414 132 C384 36 240 36 210 132 Z"
              fill="#38B6FF"
            />
            <path d="M238 128 C258 70 366 70 386 128" fill="none" stroke="#B8EAFF" strokeWidth="10" strokeLinecap="round" />
            {/* Splash droplets */}
            <circle cx="118" cy="96" r="11" fill="#38B6FF" />
            <circle cx="516" cy="94" r="12" fill="#38B6FF" />
            <circle cx="148" cy="212" r="9" fill="#38B6FF" />
            <circle cx="484" cy="218" r="9" fill="#38B6FF" />
          </g>
        )}

        {/* Tank Glass Container */}
        <rect x="190" y="128" width="244" height="254" rx="22" fill="#E3F5FF" stroke="#1E1B24" strokeWidth="7" />

        {/* Rising Water & Turbo Fish inside Tank */}
        <g clipPath="url(#tankGlassClip)">
          <path
            d={`M180 ${waterTopY} Q250 ${waterTopY - (isPanic ? 14 : 6)} 312 ${waterTopY} T444 ${waterTopY} L444 400 L180 400 Z`}
            fill={isPanic || isBoom ? '#1D9BF0' : '#38B6FF'}
          />
          <path
            d={`M180 ${waterTopY} Q250 ${waterTopY - (isPanic ? 14 : 6)} 312 ${waterTopY} T444 ${waterTopY}`}
            fill="none"
            stroke="#B8EAFF"
            strokeWidth="7"
          />

          {/* Bubbles */}
          <circle cx="236" cy={waterTopY + 34} r="8" fill="#FFFFFF" opacity="0.7" />
          <circle cx="386" cy={waterTopY + 52} r="10" fill="#FFFFFF" opacity="0.65" />
          {(isAnxious || isPanic || isBoom) && (
            <>
              <circle cx="268" cy={waterTopY + 72} r="6" fill="#FFFFFF" opacity="0.75" />
              <circle cx="352" cy={waterTopY + 26} r="7" fill="#FFFFFF" opacity="0.8" />
            </>
          )}

          {/* Turbo Fish Mascot (when still inside tank) */}
          {!isBoom && <TurboFish x={312} y={fishY} stage={stage} />}
        </g>

        {/* Glass Specular Streak */}
        <path d="M214 154 L214 352" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.55" />

        {/* Glass Cracks & Pressurized Water Jets */}
        {isAnxious && (
          <path d="M190 212 L222 224 L214 244 L236 254" fill="none" stroke="#1E1B24" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {isPanic && (
          <g>
            <path d="M190 198 L228 214 L216 238 L244 252" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
            <path d="M434 186 L396 204 L412 226 L386 240" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
            {/* Pressurized side water jets! */}
            <path d="M190 202 Q132 184 96 218" fill="none" stroke="#38B6FF" strokeWidth="14" strokeLinecap="round" />
            <path d="M190 202 Q132 184 96 218" fill="none" stroke="#1E1B24" strokeWidth="4" strokeDasharray="16 10" strokeLinecap="round" />
            <path d="M434 190 Q494 170 536 208" fill="none" stroke="#38B6FF" strokeWidth="14" strokeLinecap="round" />
            <path d="M434 190 Q494 170 536 208" fill="none" stroke="#1E1B24" strokeWidth="4" strokeDasharray="16 10" strokeLinecap="round" />
          </g>
        )}

        {/* Heavy Steel Base */}
        <rect x="170" y="374" width="284" height="42" rx="14" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" />
        <circle cx="198" cy="395" r="6" fill="#C4CEDE" stroke="#1E1B24" strokeWidth="3.5" />
        <circle cx="312" cy="395" r="6" fill="#C4CEDE" stroke="#1E1B24" strokeWidth="3.5" />
        <circle cx="426" cy="395" r="6" fill="#C4CEDE" stroke="#1E1B24" strokeWidth="3.5" />

        {/* Heavy Steel Top Hatch (Blasts sideways in Boom stage!) */}
        <g transform={isBoom ? 'translate(54, -44) rotate(24 312 118)' : ''}>
          <rect x="172" y="102" width="280" height="32" rx="12" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" />
          <rect x="274" y="84" width="76" height="22" rx="8" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" />
        </g>

        {/* Turbo Fish Surfing the Geyser when Boom! */}
        {isBoom && <TurboFish x={312} y={108} stage="overdue" />}
      </g>
    </svg>
  );
}

function TurboFish({
  x,
  y,
  stage,
}: {
  x: number;
  y: number;
  stage: Exclude<UrgencyStage, 'completed'>;
}) {
  const isCalm = stage === 'calm';
  const isPanic = stage === 'critical' || stage === 'overdue';
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tail fin */}
      <polygon points="-58,0 -88,-24 -80,0 -88,24" fill="#FF7A00" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
      {/* Spiky dorsal fin */}
      <polygon points="-24,-34 0,-56 16,-36 32,-50 38,-28" fill="#FF7A00" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
      {/* Body */}
      <ellipse cx="0" cy="0" rx="64" ry="44" fill="#FF9F1C" stroke="#1E1B24" strokeWidth="6" />
      <ellipse cx="14" cy="14" rx="34" ry="18" fill="#FFD166" opacity="0.85" />
      {/* Aviator Goggles */}
      <rect x="-2" y="-26" width="52" height="28" rx="12" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="5" />
      <circle cx="14" cy="-12" r="11" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
      <circle cx="38" cy="-12" r="11" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
      <circle cx={isCalm ? 16 : 14} cy="-12" r={isPanic ? 3.5 : 5.5} fill="#1E1B24" />
      <circle cx={isCalm ? 40 : 38} cy="-12" r={isPanic ? 3.5 : 5.5} fill="#1E1B24" />
      {/* Mouth */}
      {isCalm ? (
        <path d="M22 14 Q36 24 48 12" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
      ) : isPanic ? (
        <ellipse cx="34" cy="16" rx="12" ry="10" fill="#1E1B24" />
      ) : (
        <path d="M20 18 Q32 10 46 18" fill="none" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
      )}
    </g>
  );
}

/* ============================================================================
   3. MAGMA VOLCANO (8–10yo Graphic Novel Style)
   Consistent jagged peak, rock face & sky backdrop across all 4 stages
   ============================================================================ */
function VolcanoScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isCalm = stage === 'calm';
  const isAnxious = stage === 'warning';
  const isPanic = stage === 'critical';
  const isBoom = stage === 'overdue';

  const animClass = isCalm
    ? 'svg-calm'
    : isAnxious
    ? 'svg-anxious'
    : isPanic
    ? 'svg-panic'
    : 'svg-boom';

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Volcano ${stage}`}>
      <defs>
        <linearGradient id="volcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isPanic || isBoom ? '#FFCF99' : '#FFF1D6'} />
          <stop offset="100%" stopColor={isPanic || isBoom ? '#FFA76B' : '#FFE0B5'} />
        </linearGradient>
        <pattern id="halftoneVolc" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.2" fill="#D96B27" opacity="0.14" />
        </pattern>
      </defs>

      <rect width="640" height="480" fill="url(#volcSky)" />
      <rect width="640" height="480" fill="url(#halftoneVolc)" />

      {/* Ground Island Base */}
      <ellipse cx="320" cy="412" rx="250" ry="36" fill="#4CAF50" stroke="#1E1B24" strokeWidth="7" />

      {/* Smoke / Lava Eruption Behind Rim */}
      {isCalm && (
        <g opacity="0.85">
          <circle cx="328" cy="126" r="20" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="350" cy="116" r="15" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="312" cy="118" r="14" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
          <rect x="308" y="114" width="44" height="22" fill="#FFFFFF" />
        </g>
      )}

      {isAnxious && (
        <g>
          <path d="M294 176 Q320 120 346 176" fill="#FF9F1C" opacity="0.55" />
          <circle cx="294" cy="118" r="24" fill="#C9CFD9" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="334" cy="96" r="30" fill="#B8C0CC" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="366" cy="116" r="22" fill="#C9CFD9" stroke="#1E1B24" strokeWidth="5" />
        </g>
      )}

      {isPanic && (
        <g>
          <circle cx="268" cy="108" r="28" fill="#9AA3B2" stroke="#1E1B24" strokeWidth="6" />
          <circle cx="322" cy="78" r="36" fill="#828C9E" stroke="#1E1B24" strokeWidth="6" />
          <circle cx="376" cy="106" r="28" fill="#9AA3B2" stroke="#1E1B24" strokeWidth="6" />
          {/* Flying Embers */}
          <circle cx="242" cy="138" r="7" fill="#FF595E" stroke="#1E1B24" strokeWidth="3.5" />
          <circle cx="398" cy="132" r="8" fill="#FFD166" stroke="#1E1B24" strokeWidth="3.5" />
          <circle cx="320" cy="134" r="7" fill="#FF9F1C" stroke="#1E1B24" strokeWidth="3.5" />
        </g>
      )}

      {isBoom && (
        <g className="svg-burst" style={{ transformOrigin: '320px 180px' }}>
          <path
            d="M276 184 C252 104 176 94 148 134 C194 64 252 28 320 30 C388 28 446 64 492 134 C464 94 388 104 364 184 Z"
            fill="#FF595E"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            d="M292 184 C278 122 232 96 206 112 C238 66 282 54 320 56 C358 54 402 66 434 112 C408 96 362 122 348 184 Z"
            fill="#FFD166"
          />
          {/* Smoke Ring */}
          <ellipse cx="320" cy="146" rx="76" ry="18" fill="#DCE1E9" stroke="#1E1B24" strokeWidth="6" />
          {/* Flying comic boulders */}
          <polygon points="158,166 178,156 186,178 164,186" fill="#6E473B" stroke="#1E1B24" strokeWidth="5" />
          <polygon points="468,154 492,162 482,184 460,174" fill="#6E473B" stroke="#1E1B24" strokeWidth="5" />
        </g>
      )}

      {/* Consistent Volcano Peak & Character */}
      <g className={animClass} style={{ transformOrigin: '320px 340px' }}>
        <path
          d="M126 410 L248 178 L392 178 L514 410 Z"
          fill="#7A4E3B"
          stroke="#1E1B24"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Shaded Right Slope */}
        <path d="M352 182 L390 182 L506 406 L402 406 Z" fill="#5D3A2B" opacity="0.6" />
        {/* Crater Rim */}
        <ellipse cx="320" cy="178" rx="72" ry="18" fill="#3B231A" stroke="#1E1B24" strokeWidth="7" />

        {/* Glowing Lava Rim & Veins (grow with pct!) */}
        {(isAnxious || isPanic || isBoom) && (
          <g>
            <ellipse
              cx="320"
              cy="178"
              rx={isAnxious ? 48 : 66}
              ry={isAnxious ? 11 : 15}
              fill={isAnxious ? '#FF9F1C' : '#FF595E'}
            />
            <path
              d="M254 182 Q266 220 282 198 Q296 238 318 206 Q342 246 358 202 Q374 226 386 182"
              fill={isPanic || isBoom ? '#FF7A00' : 'none'}
              stroke="#FF9F1C"
              strokeWidth={isPanic || isBoom ? 8 : 5}
              strokeLinecap="round"
              opacity={pct > 45 ? 1 : 0.7}
            />
          </g>
        )}

        {/* Expressive Comic Face Carved on Volcano */}
        {isCalm && (
          <g>
            <rect x="254" y="274" width="44" height="36" rx="14" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <rect x="342" y="274" width="44" height="36" rx="14" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="278" cy="294" r="9" fill="#1E1B24" />
            <circle cx="366" cy="294" r="9" fill="#1E1B24" />
            <line x1="248" y1="278" x2="304" y2="282" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            <line x1="336" y1="282" x2="392" y2="278" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            <path d="M294 344 Q320 358 348 342" fill="none" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}

        {isAnxious && (
          <g>
            <circle cx="276" cy="292" r="24" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="364" cy="292" r="24" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="276" cy="282" r="9" fill="#1E1B24" />
            <circle cx="364" cy="282" r="9" fill="#1E1B24" />
            <path d="M248 262 L296 250" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <path d="M392 262 L344 250" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <path d="M290 348 Q305 338 320 348 T350 348" fill="none" stroke="#1E1B24" strokeWidth="7" strokeLinecap="round" />
            <g className="sweat-a">
              <path d="M408 260 C408 260 396 278 396 286 C396 293 401 298 408 298 C415 298 420 293 420 286 C420 278 408 260 408 260 Z" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="5" />
            </g>
          </g>
        )}

        {isPanic && (
          <g>
            <circle cx="276" cy="288" r="28" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="364" cy="288" r="28" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="284" cy="288" r="7" fill="#1E1B24" />
            <circle cx="356" cy="288" r="7" fill="#1E1B24" />
            <path d="M246 256 L298 268" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            <path d="M394 256 L342 268" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            {/* Puffed Red-Hot Cheeks */}
            <circle cx="240" cy="340" r="24" fill="#FF595E" stroke="#1E1B24" strokeWidth="5" />
            <circle cx="400" cy="340" r="24" fill="#FF595E" stroke="#1E1B24" strokeWidth="5" />
            <rect x="278" y="330" width="84" height="28" rx="12" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
            <line x1="278" y1="344" x2="362" y2="344" stroke="#1E1B24" strokeWidth="4" />
          </g>
        )}

        {isBoom && (
          <g>
            {/* Squeezed-Shut Sneeze Eyes */}
            <path d="M254 274 L292 292 L254 310" fill="none" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M386 274 L348 292 L386 310" fill="none" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            {/* Giant Open Roaring Mouth */}
            <ellipse cx="320" cy="348" rx="44" ry="34" fill="#3B1219" stroke="#1E1B24" strokeWidth="7" />
            <ellipse cx="320" cy="368" rx="26" ry="12" fill="#FF6B6B" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   4. MEGA COMIC T-REX (8–10yo Cartoon Network Style — No Baby Nightcap!)
   Consistent angular green T-Rex + ringing desk alarm clock across all 4 stages
   ============================================================================ */
function DinoScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isCalm = stage === 'calm';
  const isAnxious = stage === 'warning';
  const isPanic = stage === 'critical';
  const isBoom = stage === 'overdue';

  const animClass = isCalm
    ? 'svg-calm'
    : isAnxious
    ? 'svg-anxious'
    : isPanic
    ? 'svg-panic'
    : 'svg-boom';

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Mega T-Rex ${stage}`}>
      <defs>
        <radialGradient id="dinoBg" cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#ECFFF2" />
          <stop offset="100%" stopColor="#C3F2D4" />
        </radialGradient>
        <pattern id="halftoneDino" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.2" fill="#2E9E5B" opacity="0.14" />
        </pattern>
      </defs>

      <rect width="640" height="480" fill="url(#dinoBg)" />
      <rect width="640" height="480" fill="url(#halftoneDino)" />
      <ellipse cx="306" cy="422" rx="185" ry="22" fill="#2E9E5B" opacity="0.22" />

      {/* Concentric Comic Sonic Roar Rings when Boom! */}
      {isBoom && (
        <g fill="none" stroke="#FF595E" strokeLinecap="round" className="svg-burst" style={{ transformOrigin: '380px 210px' }}>
          <path d="M442 152 A92 92 0 0 1 442 268" strokeWidth="9" />
          <path d="M480 120 A135 135 0 0 1 480 300" strokeWidth="8" opacity="0.8" />
          <path d="M518 88 A176 176 0 0 1 518 332" strokeWidth="7" opacity="0.55" />
        </g>
      )}

      {/* Consistent Mega T-Rex Character */}
      <g className={animClass} style={{ transformOrigin: '295px 310px' }}>
        {/* Dorsal Yellow Spikes */}
        <g fill="#FFD166" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round">
          <polygon points="224,132 196,118 214,158" />
          <polygon points="204,174 172,166 198,202" />
          <polygon points="196,222 164,224 196,252" />
          <polygon points="184,274 152,286 188,304" />
        </g>

        {/* Tail */}
        <path
          d="M214 338 C154 344 126 308 118 274 C146 292 178 294 218 286 Z"
          fill="#38B86A"
          stroke="#1E1B24"
          strokeWidth="7"
          strokeLinejoin="round"
        />

        {/* Chunky Body */}
        <path
          d="M204 260 C196 336 226 392 296 392 C366 392 384 342 376 276 L354 218 L226 218 Z"
          fill="#38B86A"
          stroke="#1E1B24"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Lighter Belly Plate */}
        <path
          d="M286 276 C348 276 364 330 340 374 C312 388 268 380 264 342 C260 304 266 276 286 276 Z"
          fill="#B7F272"
          stroke="#1E1B24"
          strokeWidth="5"
        />

        {/* Sturdy Dino Legs */}
        <g fill="#38B86A" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
          <path d="M236 374 L232 414 L278 414 C278 398 268 392 258 390 L262 374 Z" />
          <path d="M320 374 L320 414 L368 414 C368 398 356 392 346 390 L348 374 Z" />
        </g>

        {/* Tiny Cool T-Rex Arms */}
        <path
          d={isPanic || isBoom ? 'M354 280 L394 252 L404 266' : 'M352 288 L388 298 L384 314'}
          fill="none"
          stroke="#1E1B24"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={isPanic || isBoom ? 'M354 280 L394 252 L404 266' : 'M352 288 L388 298 L384 314'}
          fill="none"
          stroke="#38B86A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bold Angular T-Rex Head */}
        <g transform={isPanic ? 'rotate(-5 290 190)' : isBoom ? 'rotate(-10 290 190)' : ''}>
          {/* Upper Head + Snout */}
          <path
            d="M214 176 C214 114 274 96 344 104 L416 116 C434 120 440 144 432 164 L412 192 L226 196 Z"
            fill="#38B86A"
            stroke="#1E1B24"
            strokeWidth="8"
            strokeLinejoin="round"
          />

          {/* Nostril */}
          <circle cx="404" cy="134" r="6" fill="#1E1B24" />

          {/* Lower Jaw (opens wider as Dino gets anxious -> panic -> ROAR!) */}
          {isCalm ? (
            <path d="M266 194 L408 188 C402 214 366 226 300 222 Z" fill="#38B86A" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          ) : (
            <g>
              {/* Open Mouth Interior */}
              <path
                d={
                  isBoom
                    ? 'M296 186 L422 174 L404 256 L290 236 Z'
                    : isPanic
                    ? 'M296 188 L416 182 L400 238 L294 226 Z'
                    : 'M304 190 L410 186 L396 218 L302 214 Z'
                }
                fill="#4A1525"
                stroke="#1E1B24"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              {/* Sharp Comic Teeth */}
              <polygon points="326,188 338,208 350,187" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
              <polygon points="362,185 374,205 386,184" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
              <polygon points="392,182 404,200 414,180" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
              {/* Tongue */}
              {(isPanic || isBoom) && <ellipse cx="352" cy={isBoom ? 236 : 222} rx="28" ry="12" fill="#FF6B6B" />}
            </g>
          )}

          {/* Expressive Dino Eye */}
          {isCalm ? (
            <g>
              <path d="M276 146 Q298 164 322 146" fill="none" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
              {/* Cool Blocky Zzz */}
              <text x="358" y="88" fontFamily="ui-rounded, sans-serif" fontWeight="900" fontSize="28" fill="#1E1B24" opacity="0.7">Z</text>
              <text x="392" y="66" fontFamily="ui-rounded, sans-serif" fontWeight="900" fontSize="22" fill="#1E1B24" opacity="0.5">z</text>
            </g>
          ) : isAnxious ? (
            <g>
              <circle cx="300" cy="146" r="22" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
              <circle cx="306" cy="148" r="8" fill="#1E1B24" />
              <path d="M274 126 L326 134" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
              <g className="sweat-a">
                <path d="M254 126 C254 126 244 142 244 150 C244 156 248 160 254 160 C260 160 264 156 264 150 C264 142 254 126 254 126 Z" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="4.5" />
              </g>
            </g>
          ) : (
            <g>
              <circle cx="300" cy="144" r="26" fill="#FFE66D" stroke="#1E1B24" strokeWidth="6" />
              <circle cx="308" cy="144" r="7" fill="#1E1B24" />
              <path d="M270 118 L330 132" stroke="#1E1B24" strokeWidth="9" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>

      {/* Twin-Bell Alarm Clock Prop (quiet -> buzzing -> ringing wildly -> blasted in the air!) */}
      <g
        transform={
          isBoom
            ? 'translate(515, 310) rotate(28)'
            : isPanic
            ? 'translate(500, 368) rotate(-8)'
            : 'translate(500, 376)'
        }
        className={isPanic ? 'svg-panic' : ''}
      >
        {/* Bells */}
        <circle cx="-24" cy="-32" r="14" fill="#FF595E" stroke="#1E1B24" strokeWidth="5" />
        <circle cx="24" cy="-32" r="14" fill="#FF595E" stroke="#1E1B24" strokeWidth="5" />
        {/* Clock Body */}
        <circle cx="0" cy="0" r="36" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" />
        <circle cx="0" cy="0" r="25" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
        {/* Clock Hands moving with pct */}
        <line x1="0" y1="0" x2="0" y2="-15" stroke="#1E1B24" strokeWidth="4.5" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2={Math.sin((pct / 100) * Math.PI * 2) * 14}
          y2={-Math.cos((pct / 100) * Math.PI * 2) * 14}
          stroke="#FF595E"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Ringing arcs */}
        {(isAnxious || isPanic || isBoom) && (
          <g fill="none" stroke="#FF595E" strokeWidth="5" strokeLinecap="round">
            <path d="M-46 -20 A46 46 0 0 1 -34 -42" />
            <path d="M46 -20 A46 46 0 0 0 34 -42" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   5. SPACE ROCKET + CHEERING ASTRO-BUDDY (8–10yo Encouraging Practice Theme)
   Launchpad -> Liftoff -> Starry Space Orbit -> Moon Victory Flag!
   ============================================================================ */
function RocketScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isStart = stage === 'calm';
  const isMid = stage === 'warning';
  const isNear = stage === 'critical';
  const isGoal = stage === 'overdue';

  const rocketCenterY = isGoal
    ? 194
    : isStart
    ? 188 - (pct / 38) * 14
    : isMid
    ? 174 - ((pct - 38) / 34) * 24
    : 150 - ((pct - 72) / 28) * 18;

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Space rocket ${stage}`}>
      <defs>
        <linearGradient id="rocketSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNear || isGoal ? '#1C2951' : isMid ? '#4BA3FF' : '#9BE0FF'} />
          <stop offset="100%" stopColor={isNear || isGoal ? '#3B4E8A' : isMid ? '#BCEBFF' : '#EBF9FF'} />
        </linearGradient>
      </defs>

      <rect width="640" height="480" fill="url(#rocketSky)" />

      {/* Stars & Ringed Planet in Orbit / Goal */}
      {(isNear || isGoal) && (
        <g>
          <circle cx="96" cy="84" r="4" fill="#FFE66D" />
          <circle cx="176" cy="148" r="3" fill="#FFFFFF" />
          <circle cx="526" cy="96" r="5" fill="#FFE66D" />
          <circle cx="486" cy="192" r="3.5" fill="#FFFFFF" />
          <circle cx="122" cy="264" r="3.5" fill="#FFFFFF" />
          <circle cx="554" cy="290" r="4" fill="#7BDFF2" />
          <g transform="translate(116, 118)">
            <circle cx="0" cy="0" r="32" fill="#FF9F1C" stroke="#1E1B24" strokeWidth="5" />
            <ellipse
              cx="0"
              cy="4"
              rx="56"
              ry="12"
              fill="none"
              stroke="#FFD166"
              strokeWidth="7"
              transform="rotate(-18)"
            />
          </g>
        </g>
      )}

      {/* Daytime Clouds in Start / Liftoff */}
      {(isStart || isMid) && (
        <g fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" opacity="0.92">
          <g transform={`translate(88, ${isMid ? 170 : 96})`}>
            <circle cx="0" cy="18" r="22" />
            <circle cx="28" cy="10" r="26" />
            <circle cx="58" cy="18" r="20" />
            <rect x="0" y="16" width="58" height="24" stroke="none" />
          </g>
          <g transform={`translate(472, ${isMid ? 210 : 124})`}>
            <circle cx="0" cy="18" r="20" />
            <circle cx="26" cy="10" r="24" />
            <circle cx="52" cy="18" r="18" />
            <rect x="0" y="16" width="52" height="22" stroke="none" />
          </g>
        </g>
      )}

      {/* Launchpad (Start) or Moon Surface (Goal) */}
      {isStart && (
        <g stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round">
          <rect x="0" y="316" width="640" height="164" fill="#52C472" />
          <rect x="200" y="294" width="240" height="24" rx="10" fill="#6F7D94" />
        </g>
      )}

      {isGoal && (
        <g>
          <g className="svg-burst" style={{ transformOrigin: '146px 120px' }}>
            <polygon
              points="146,72 156,104 190,104 162,124 172,156 146,136 120,156 130,124 102,104 136,104"
              fill="#FFD166"
              stroke="#1E1B24"
              strokeWidth="5"
            />
          </g>
          <g className="svg-burst" style={{ transformOrigin: '502px 132px' }}>
            <polygon
              points="502,88 511,116 540,116 516,133 525,160 502,143 479,160 488,133 464,116 493,116"
              fill="#2EC4B6"
              stroke="#1E1B24"
              strokeWidth="5"
            />
          </g>
          <ellipse cx="320" cy="436" rx="355" ry="118" fill="#E6ECF5" stroke="#1E1B24" strokeWidth="7" />
          <ellipse cx="156" cy="396" rx="36" ry="12" fill="#CBD5E3" stroke="#1E1B24" strokeWidth="4" />
          <ellipse cx="490" cy="404" rx="40" ry="13" fill="#CBD5E3" stroke="#1E1B24" strokeWidth="4" />
          <g transform="translate(470, 236)">
            <line x1="0" y1="0" x2="0" y2="112" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <path d="M4 6 L84 22 L4 52 Z" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="34" cy="27" r="8" fill="#FFFFFF" />
          </g>
        </g>
      )}

      {/* Rocket (outer group handles position/scale, inner group handles CSS animation cleanly) */}
      <g transform={`translate(320, ${rocketCenterY}) scale(0.76) translate(-320, -210)`}>
        <g className={isGoal ? 'svg-float-gentle' : isNear ? 'svg-cheer-fast' : 'svg-cheer-hop'}>
          {!isGoal && (
            <g className="svg-spark">
              <path
                d={
                  isNear
                    ? 'M280 340 Q320 448 360 340 Z'
                    : isMid
                    ? 'M288 340 Q320 416 352 340 Z'
                    : 'M298 340 Q320 374 342 340 Z'
                }
                fill={isNear ? '#38B6FF' : '#FF6B4A'}
                stroke="#1E1B24"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d={isNear ? 'M296 340 Q320 414 344 340 Z' : 'M302 340 Q320 388 338 340 Z'}
                fill="#FFE66D"
              />
            </g>
          )}

          <path d="M254 274 L204 348 L266 334 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <path d="M386 274 L436 348 L374 334 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <path d="M284 328 L274 348 L366 348 L356 328 Z" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <path
            d="M320 74 C378 130 392 224 382 328 L258 328 C248 224 262 130 320 74 Z"
            fill="#FFFFFF"
            stroke="#1E1B24"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M320 74 C348 102 366 134 374 162 L266 162 C274 134 292 102 320 74 Z"
            fill="#FF595E"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <rect x="258" y="294" width="124" height="20" fill="#3A86FF" stroke="#1E1B24" strokeWidth="6" />
          <circle cx="320" cy="228" r="46" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" />
          <circle cx="320" cy="228" r="35" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="308" cy="222" r="6" fill="#1E1B24" />
          <circle cx="332" cy="222" r="6" fill="#1E1B24" />
          <path
            d={isNear || isGoal ? 'M302 238 Q320 258 338 238 Z' : 'M304 238 Q320 252 336 238'}
            fill={isNear || isGoal ? '#FF595E' : 'none'}
            stroke="#1E1B24"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Cheering Astro-Buddy positioned directly BELOW the rocket (nested groups prevent CSS override!) */}
      <g transform={`translate(320, ${isGoal ? 384 : isStart ? 388 : 392})`}>
        <ellipse cx="0" cy="76" rx="44" ry="10" fill="#1E1B24" opacity={isStart || isGoal ? 0.2 : 0} />
        <g className={isGoal ? 'svg-hero-bounce' : 'svg-cheer-hop'}>
          {(isMid || isNear) && (
            <path
              className="svg-spark"
              d="M-22 52 L-32 82 L-12 58 Z M22 52 L32 82 L12 58 Z"
              fill="#FFD166"
              stroke="#1E1B24"
              strokeWidth="4"
            />
          )}
          <g className="svg-pump-left">
            <path d="M-24 14 L-56 -22" stroke="#1E1B24" strokeWidth="18" strokeLinecap="round" />
            <path d="M-24 14 L-56 -22" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            <line x1="-56" y1="-22" x2="-72" y2="-48" stroke="#FFB703" strokeWidth="8" strokeLinecap="round" />
          </g>
          <g className="svg-pump-right">
            <path d="M24 14 L56 -22" stroke="#1E1B24" strokeWidth="18" strokeLinecap="round" />
            <path d="M24 14 L56 -22" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
            <line x1="56" y1="-22" x2="72" y2="-48" stroke="#FFB703" strokeWidth="8" strokeLinecap="round" />
          </g>
          <rect x="-26" y="4" width="52" height="52" rx="16" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
          <rect x="-12" y="18" width="24" height="16" rx="5" fill="#3A86FF" stroke="#1E1B24" strokeWidth="4" />
          <rect x="-22" y="50" width="16" height="22" rx="6" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
          <rect x="6" y="50" width="16" height="22" rx="6" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
          <circle cx="0" cy="-24" r="30" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="6" />
          <rect x="-20" y="-36" width="40" height="24" rx="10" fill="#2A2736" stroke="#1E1B24" strokeWidth="4" />
          <path
            d="M-11 -23 Q-6 -30 -1 -23 M1 -23 Q6 -30 11 -23"
            fill="none"
            stroke="#7BDFF2"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

/* ============================================================================
   6. ARCADE POWER-UP BOT (8–10yo Encouraging Coach Bot — Fist-Pumping & Cheering!)
   LVL 1 -> LVL 2 Cyan Rings -> LVL 3 Supercharged Aura -> MAX LEVEL Crown!
   ============================================================================ */
function LevelUpScene({
  stage,
  pct,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isLvl1 = stage === 'calm';
  const isLvl2 = stage === 'warning';
  const isLvl3 = stage === 'critical';
  const isMax = stage === 'overdue';

  const lvlLabel = isMax ? 'MAX' : isLvl3 ? 'LVL 3' : isLvl2 ? 'LVL 2' : 'LVL 1';
  const coreColor = isMax ? '#FFB703' : isLvl3 ? '#FFD166' : isLvl2 ? '#38B6FF' : '#2EC4B6';

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Power-up bot ${stage}`}>
      <defs>
        <radialGradient id="botBg" cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor={isMax || isLvl3 ? '#FFF7D6' : '#ECFFF9'} />
          <stop offset="100%" stopColor={isMax || isLvl3 ? '#FFE39C' : '#C9F5EB'} />
        </radialGradient>
        <pattern id="htBot" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="2.2" fill="#2EC4B6" opacity="0.15" />
        </pattern>
      </defs>

      <rect width="640" height="480" fill="url(#botBg)" />
      <rect width="640" height="480" fill="url(#htBot)" />

      {!isLvl1 && (
        <g className="svg-burst" style={{ transformOrigin: '320px 250px' }}>
          <circle
            cx="320"
            cy="248"
            r={isMax ? 168 : isLvl3 ? 148 : 128}
            fill="none"
            stroke={coreColor}
            strokeWidth="10"
            strokeDasharray="24 14"
            opacity="0.72"
          />
        </g>
      )}

      {/* Floating +XP Encouragement Sparks */}
      <g
        fontFamily="ui-rounded, sans-serif"
        fontWeight="900"
        fontSize="28"
        stroke="#1E1B24"
        strokeWidth="3"
        paintOrder="stroke"
      >
        <text className="svg-note-a" x="116" y="184" fill="#FFB703">
          +XP!
        </text>
        <text className="svg-note-b" x="470" y="168" fill="#3A86FF">
          ⚡GO!
        </text>
      </g>

      {/* Arcade Pedestal with Live XP Bar */}
      <g stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
        <path d="M162 418 L194 374 L446 374 L478 418 Z" fill="#4B5568" />
        <rect x="206" y="388" width="228" height="18" rx="9" fill="#1E1B24" />
        <rect
          x="210"
          y="392"
          width={Math.max(12, (pct / 100) * 220)}
          height="10"
          rx="5"
          fill={coreColor}
          stroke="none"
        />
      </g>

      {/* Actively Hopping & Fist-Pumping Coach Bot */}
      <g className={isMax ? 'svg-hero-bounce' : isLvl3 ? 'svg-cheer-fast' : 'svg-cheer-hop'}>
        {isMax ? (
          <polygon
            points="254,116 266,58 300,92 320,46 340,92 374,58 386,116"
            fill="#FFB703"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        ) : (
          <g>
            <line x1="320" y1="118" x2="320" y2="78" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <circle cx="320" cy="72" r="14" fill={coreColor} stroke="#1E1B24" strokeWidth="6" />
          </g>
        )}

        <rect x="262" y="330" width="34" height="46" rx="10" fill="#3A86FF" stroke="#1E1B24" strokeWidth="7" />
        <rect x="344" y="330" width="34" height="46" rx="10" fill="#3A86FF" stroke="#1E1B24" strokeWidth="7" />

        {/* Actively Pumping Left Arm */}
        <g className="svg-pump-left">
          <path
            d="M236 250 L176 206 L168 164"
            fill="none"
            stroke="#1E1B24"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M236 250 L176 206 L168 164"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="166" cy="156" r="16" fill={coreColor} stroke="#1E1B24" strokeWidth="6" />
        </g>

        {/* Actively Pumping Right Arm */}
        <g className="svg-pump-right">
          <path
            d="M404 250 L464 206 L472 164"
            fill="none"
            stroke="#1E1B24"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M404 250 L464 206 L472 164"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="474" cy="156" r="16" fill={coreColor} stroke="#1E1B24" strokeWidth="6" />
        </g>

        <rect x="236" y="226" width="168" height="114" rx="28" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="8" />
        <rect x="266" y="252" width="108" height="62" rx="16" fill="#1E1B24" />
        <text
          x="320"
          y="293"
          textAnchor="middle"
          fontFamily="ui-rounded, sans-serif"
          fontWeight="900"
          fontSize="28"
          fill={coreColor}
        >
          {lvlLabel}
        </text>

        <rect x="232" y="114" width="176" height="106" rx="34" fill="#3A86FF" stroke="#1E1B24" strokeWidth="8" />
        <rect x="252" y="134" width="136" height="68" rx="20" fill="#1E1B24" />

        {isLvl1 ? (
          <g>
            <rect x="278" y="148" width="20" height="20" rx="7" fill="#7BDFF2" />
            <rect x="342" y="148" width="20" height="20" rx="7" fill="#7BDFF2" />
            <path d="M300 182 Q320 196 340 182" fill="none" stroke="#7BDFF2" strokeWidth="6" strokeLinecap="round" />
          </g>
        ) : isLvl2 ? (
          <g fill="none" stroke="#7BDFF2" strokeWidth="7" strokeLinecap="round">
            <path d="M276 164 Q290 146 304 164" />
            <path d="M336 164 Q350 146 364 164" />
            <path d="M296 180 Q320 198 344 180" />
          </g>
        ) : (
          <g>
            <g fill="#FFD166">
              <polygon points="292,142 297,153 309,153 299,161 303,172 292,165 281,172 285,161 275,153 287,153" />
              <polygon points="348,142 353,153 365,153 355,161 359,172 348,165 337,172 341,161 331,153 343,153" />
            </g>
            <path d="M296 182 Q320 200 344 182" fill="none" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />
          </g>
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   7. ROCKSTAR STAGE (8–10yo Practice Theme — Grooving Fox & Cheering Crowd!)
   ============================================================================ */
function ConcertScene({
  stage,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isS1 = stage === 'calm';
  const isS2 = stage === 'warning';
  const isS3 = stage === 'critical';
  const isGoal = stage === 'overdue';
  const bodyAnim = isGoal ? 'svg-hero-bounce' : isS3 ? 'svg-cheer-fast' : 'svg-cheer-hop';

  const eqBars = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const crowdXs = [56, 132, 212, 428, 508, 584];

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Rockstar stage ${stage}`}>
      <defs>
        <linearGradient id="cStageBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isGoal ? '#2B174D' : isS3 ? '#241B4D' : isS2 ? '#342663' : '#4C3B78'} />
          <stop offset="100%" stopColor={isGoal ? '#59257A' : isS3 ? '#462B85' : isS2 ? '#5A4296' : '#7A63B5'} />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#cStageBg)" />

      {/* Spotlights */}
      <polygon
        points="110,0 265,420 50,420"
        fill={isGoal ? '#FFD166' : isS3 ? '#FF66C4' : '#7BDFF2'}
        opacity={isS1 ? 0.16 : 0.26}
      />
      <polygon
        points="530,0 590,420 375,420"
        fill={isGoal ? '#2EC4B6' : isS3 ? '#38B6FF' : '#FFD166'}
        opacity={isS1 ? 0.16 : 0.26}
      />
      {(isS3 || isGoal) && <polygon points="320,0 440,420 200,420" fill="#FFE66D" opacity="0.22" />}

      {/* Equalizer Bars */}
      <g opacity={isS1 ? 0.45 : 0.85}>
        {eqBars.map((i) => {
          const x = 112 + i * 48;
          const baseH = isGoal ? 120 : isS3 ? 98 : isS2 ? 68 : 42;
          const h = baseH + (i % 3) * 18;
          const col = i % 3 === 0 ? '#FF66C4' : i % 3 === 1 ? '#38B6FF' : '#FFD166';
          const cls = i % 3 === 0 ? 'svg-eq-1' : i % 3 === 1 ? 'svg-eq-2' : 'svg-eq-3';
          return (
            <rect
              key={i}
              className={cls}
              x={x}
              y={336 - h}
              width="28"
              height={h}
              rx="8"
              fill={col}
              stroke="#1E1B24"
              strokeWidth="4"
            />
          );
        })}
      </g>

      {/* Stage Floor */}
      <path d="M0 338 L640 338 L640 480 L0 480 Z" fill="#3D2C54" stroke="#1E1B24" strokeWidth="7" />
      <rect x="0" y="334" width="640" height="22" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" />

      {/* Floating Musical Notes */}
      <g fontFamily="ui-rounded, sans-serif" fontWeight="900" stroke="#1E1B24" strokeWidth="3" paintOrder="stroke">
        <text className="svg-note-a" x="122" y="180" fontSize="42" fill="#FFD166">
          ♪
        </text>
        <text className="svg-note-b" x="500" y="165" fontSize="46" fill="#7BDFF2">
          ♫
        </text>
        {!isS1 && (
          <text className="svg-note-c" x="175" y="116" fontSize="38" fill="#FF66C4">
            ♫
          </text>
        )}
        {(isS3 || isGoal) && (
          <text className="svg-note-a" x="456" y="102" fontSize="40" fill="#52FF9C">
            ★
          </text>
        )}
      </g>

      {isGoal && (
        <g className="svg-burst">
          <polygon
            points="320,38 352,118 438,88 408,168 494,196 420,248 468,322 380,308 354,378 320,318 286,378 260,308 172,322 220,248 146,196 232,168 202,88 288,118"
            fill="#FFD166"
            stroke="#1E1B24"
            strokeWidth="6"
            opacity="0.9"
          />
        </g>
      )}

      {/* Rockstar Fox Buddy */}
      <g className={bodyAnim}>
        <path
          d="M236 312 C180 302 162 248 202 224 C216 250 230 264 256 276 Z"
          fill="#FF7B29"
          stroke="#1E1B24"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="M188 242 C188 228 202 222 214 234 C206 244 198 250 188 242 Z" fill="#FFFDF8" />

        <rect x="272" y="314" width="32" height="54" rx="12" fill="#2A2736" stroke="#1E1B24" strokeWidth="7" />
        <rect x="336" y="314" width="32" height="54" rx="12" fill="#2A2736" stroke="#1E1B24" strokeWidth="7" />
        <path d="M242 364 C242 350 260 346 306 346 L306 376 L242 376 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
        <path d="M398 364 C398 350 380 346 334 346 L334 376 L398 376 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />

        <g className={isS1 ? 'svg-wave-left' : 'svg-pump-left'}>
          <path
            d={isS1 ? 'M262 252 L212 226 L204 196' : 'M262 246 L204 188 L194 146'}
            fill="none"
            stroke="#1E1B24"
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={isS1 ? 'M262 252 L212 226 L204 196' : 'M262 246 L204 188 L194 146'}
            fill="none"
            stroke="#FF7B29"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={isS1 ? 202 : 192} cy={isS1 ? 190 : 140} r="16" fill="#FFFDF8" stroke="#1E1B24" strokeWidth="6" />
        </g>

        <g className={isGoal ? 'svg-pump-right' : 'svg-wave-right'}>
          <path
            d={isGoal ? 'M378 246 L436 188 L448 144' : 'M378 256 L422 276 L394 294'}
            fill="none"
            stroke="#1E1B24"
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={isGoal ? 'M378 246 L436 188 L448 144' : 'M378 256 L422 276 L394 294'}
            fill="none"
            stroke="#FF7B29"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {isGoal && (
            <g transform="translate(448, 122)">
              <path
                d="M-24 -28 L24 -28 L18 6 C14 20 -14 20 -18 6 Z"
                fill="#FFB703"
                stroke="#1E1B24"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <rect x="-8" y="16" width="16" height="14" fill="#FFB703" stroke="#1E1B24" strokeWidth="5" />
              <rect x="-18" y="28" width="36" height="10" rx="4" fill="#D97706" stroke="#1E1B24" strokeWidth="5" />
            </g>
          )}
        </g>

        <rect x="258" y="222" width="124" height="104" rx="30" fill="#3A86FF" stroke="#1E1B24" strokeWidth="8" />
        <polygon
          points="320,236 330,258 354,258 334,272 342,294 320,280 298,294 306,272 286,258 310,258"
          fill="#FFD166"
          stroke="#1E1B24"
          strokeWidth="5"
        />

        {!isGoal && (
          <g transform="rotate(-14, 320, 286)">
            <rect x="234" y="274" width="176" height="36" rx="12" fill="#FF595E" stroke="#1E1B24" strokeWidth="6" />
            <rect x="260" y="282" width="96" height="20" rx="5" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
            <rect x="274" y="282" width="8" height="12" fill="#1E1B24" />
            <rect x="292" y="282" width="8" height="12" fill="#1E1B24" />
            <rect x="316" y="282" width="8" height="12" fill="#1E1B24" />
            <rect x="334" y="282" width="8" height="12" fill="#1E1B24" />
          </g>
        )}

        <g>
          <polygon points="248,144 236,78 296,118" fill="#FF7B29" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <polygon points="256,132 250,96 282,118" fill="#FFFDF8" />
          <polygon points="392,144 404,78 344,118" fill="#FF7B29" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <polygon points="384,132 390,96 358,118" fill="#FFFDF8" />
          <path d="M236 168 A84 84 0 0 1 404 168" fill="none" stroke="#2EC4B6" strokeWidth="14" strokeLinecap="round" />
          <ellipse cx="320" cy="172" rx="82" ry="66" fill="#FF7B29" stroke="#1E1B24" strokeWidth="8" />
          <path
            d="M242 184 Q282 174 320 194 Q358 174 398 184 C394 222 362 238 320 238 C278 238 246 222 242 184 Z"
            fill="#FFFDF8"
            stroke="#1E1B24"
            strokeWidth="6"
          />
          <rect x="220" y="148" width="26" height="48" rx="12" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="6" />
          <rect x="394" y="148" width="26" height="48" rx="12" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="6" />

          {isS1 ? (
            <g>
              <circle cx="290" cy="160" r="11" fill="#1E1B24" />
              <circle cx="294" cy="156" r="4" fill="#FFFFFF" />
              <path d="M336 160 Q350 148 364 160" fill="none" stroke="#1E1B24" strokeWidth="7" strokeLinecap="round" />
            </g>
          ) : isS2 ? (
            <g fill="none" stroke="#1E1B24" strokeWidth="7" strokeLinecap="round">
              <path d="M276 162 Q290 144 304 162" />
              <path d="M336 162 Q350 144 364 162" />
            </g>
          ) : (
            <g>
              <polygon
                points="290,144 295,155 307,155 298,163 301,175 290,168 279,175 282,163 273,155 285,155"
                fill="#FFD166"
                stroke="#1E1B24"
                strokeWidth="4"
              />
              <polygon
                points="350,144 355,155 367,155 358,163 361,175 350,168 339,175 342,163 333,155 345,155"
                fill="#FFD166"
                stroke="#1E1B24"
                strokeWidth="4"
              />
            </g>
          )}

          <ellipse cx="320" cy="184" rx="11" ry="8" fill="#1E1B24" />
          <path
            d={isS1 ? 'M296 202 Q320 220 344 202' : 'M292 198 Q320 232 348 198 Z'}
            fill={isS1 ? 'none' : '#FF595E'}
            stroke="#1E1B24"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Cheering Crowd */}
      {!isS1 && (
        <g className="svg-crowd-clap">
          {crowdXs.map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, ${442 + (i % 2) * 10})`}>
              <circle cx="0" cy="0" r="26" fill="#1E1B24" />
              <path d="M-24 -10 L-34 -44 M24 -10 L34 -44" stroke="#1E1B24" strokeWidth="11" strokeLinecap="round" />
              {(isS3 || isGoal) && (
                <line
                  x1="34"
                  y1="-44"
                  x2="40"
                  y2="-76"
                  stroke={i % 2 === 0 ? '#FFD166' : '#38B6FF'}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              )}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/* ============================================================================
   8. BABY DRAGON TRAINER (8–10yo Practice Theme — Hatching, Flapping & Cheering!)
   ============================================================================ */
function DragonScene({
  stage,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isEgg = stage === 'calm';
  const isHatch = stage === 'warning';
  const isSoar = stage === 'critical';
  const isMaster = stage === 'overdue';
  const yLift = isMaster ? -16 : isSoar ? -28 : 0;

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Dragon trainer ${stage}`}>
      <defs>
        <linearGradient id="drgSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isMaster ? '#FFE18D' : isSoar ? '#68C5FF' : '#B5ECFF'} />
          <stop offset="100%" stopColor={isMaster ? '#FFF7DB' : '#E8FFF2'} />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#drgSky)" />

      <g fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" opacity="0.9">
        <g transform="translate(76, 86)">
          <circle cx="0" cy="18" r="22" />
          <circle cx="28" cy="10" r="26" />
          <circle cx="56" cy="18" r="20" />
          <rect x="0" y="16" width="56" height="22" stroke="none" />
        </g>
        <g transform="translate(476, 114)">
          <circle cx="0" cy="18" r="20" />
          <circle cx="26" cy="10" r="24" />
          <circle cx="52" cy="18" r="18" />
          <rect x="0" y="16" width="52" height="20" stroke="none" />
        </g>
      </g>

      {(isEgg || isHatch) && (
        <g>
          <ellipse cx="320" cy="448" rx="350" ry="76" fill="#52C472" stroke="#1E1B24" strokeWidth="7" />
          <ellipse cx="320" cy="400" rx="126" ry="26" fill="#D4A373" stroke="#1E1B24" strokeWidth="7" />
        </g>
      )}

      {(isSoar || isMaster) && (
        <g className="svg-burst">
          <circle
            cx="320"
            cy="238"
            r={isMaster ? 168 : 146}
            fill="none"
            stroke={isMaster ? '#FFB703' : '#FF8A2B'}
            strokeWidth="11"
            strokeDasharray="26 14"
            opacity="0.8"
          />
        </g>
      )}

      {isEgg ? (
        <g>
          <g className="svg-egg-wobble">
            <ellipse cx="320" cy="282" rx="102" ry="124" fill="#FFFDF8" stroke="#1E1B24" strokeWidth="8" />
            <circle cx="268" cy="316" r="20" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="5" />
            <circle cx="368" cy="336" r="16" fill="#FFB703" stroke="#1E1B24" strokeWidth="5" />
            <circle cx="348" cy="236" r="14" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="5" />
            <polygon
              points="244,244 276,222 308,246 338,220 368,244 396,232 394,278 362,288 326,274 286,290 248,278"
              fill="#1F8A5B"
              stroke="#1E1B24"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <circle cx="294" cy="256" r="13" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
            <circle cx="297" cy="256" r="7" fill="#1E1B24" />
            <circle cx="346" cy="256" r="13" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="4" />
            <circle cx="343" cy="256" r="7" fill="#1E1B24" />
            <g className="svg-wave-right">
              <path d="M396 254 L448 220" stroke="#1E1B24" strokeWidth="24" strokeLinecap="round" />
              <path d="M396 254 L448 220" stroke="#34C759" strokeWidth="12" strokeLinecap="round" />
              <circle cx="452" cy="216" r="16" fill="#34C759" stroke="#1E1B24" strokeWidth="6" />
            </g>
          </g>
          <text className="svg-note-a" x="176" y="190" fontSize="34">
            ✨
          </text>
          <text className="svg-note-b" x="456" y="170" fontSize="34">
            ✨
          </text>
        </g>
      ) : (
        <g>
          <g transform={`translate(0, ${yLift})`}>
            <g className={isMaster ? 'svg-hero-bounce' : isSoar ? 'svg-cheer-fast' : 'svg-cheer-hop'}>
            {isMaster && (
              <path
                d="M248 224 C172 256 154 344 196 382 L444 382 C486 344 468 256 392 224 Z"
                fill="#FF595E"
                stroke="#1E1B24"
                strokeWidth="7"
                strokeLinejoin="round"
              />
            )}

            <g className="svg-wing-left">
              <path
                d="M250 240 C168 184 114 214 128 292 C164 274 196 286 244 294 Z"
                fill="#2EC4B6"
                stroke="#1E1B24"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              <path d="M244 252 L148 242" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
            </g>
            <g className="svg-wing-right">
              <path
                d="M390 240 C472 184 526 214 512 292 C476 274 444 286 396 294 Z"
                fill="#2EC4B6"
                stroke="#1E1B24"
                strokeWidth="7"
                strokeLinejoin="round"
              />
              <path d="M396 252 L492 242" stroke="#1E1B24" strokeWidth="5" strokeLinecap="round" />
            </g>

            <path d="M388 326 C446 334 468 298 446 274" fill="none" stroke="#1E1B24" strokeWidth="22" strokeLinecap="round" />
            <path d="M388 326 C446 334 468 298 446 274" fill="none" stroke="#34C759" strokeWidth="10" strokeLinecap="round" />
            {(isSoar || isMaster) && (
              <path className="svg-spark" d="M446 274 Q474 242 456 214 Q434 242 446 274 Z" fill="#FFB703" stroke="#1E1B24" strokeWidth="5" />
            )}

            <ellipse cx="276" cy="366" rx="28" ry="20" fill="#34C759" stroke="#1E1B24" strokeWidth="7" />
            <ellipse cx="364" cy="366" rx="28" ry="20" fill="#34C759" stroke="#1E1B24" strokeWidth="7" />

            <ellipse cx="320" cy="296" rx="78" ry="74" fill="#34C759" stroke="#1E1B24" strokeWidth="8" />
            <ellipse cx="320" cy="306" rx="48" ry="54" fill="#FFE66D" stroke="#1E1B24" strokeWidth="5" />
            <line x1="282" y1="290" x2="358" y2="290" stroke="#E0A800" strokeWidth="4" />
            <line x1="278" y1="316" x2="362" y2="316" stroke="#E0A800" strokeWidth="4" />

            <g className="svg-pump-left">
              <path d="M254 268 L206 216" stroke="#1E1B24" strokeWidth="22" strokeLinecap="round" />
              <path d="M254 268 L206 216" stroke="#34C759" strokeWidth="10" strokeLinecap="round" />
              <circle cx="202" cy="210" r="15" fill="#34C759" stroke="#1E1B24" strokeWidth="6" />
            </g>
            <g className="svg-pump-right">
              <path d="M386 268 L434 216" stroke="#1E1B24" strokeWidth="22" strokeLinecap="round" />
              <path d="M386 268 L434 216" stroke="#34C759" strokeWidth="10" strokeLinecap="round" />
              <circle cx="438" cy="210" r="15" fill="#34C759" stroke="#1E1B24" strokeWidth="6" />
            </g>

            <g>
              <polygon points="274,142 254,96 298,126" fill="#FFD166" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
              <polygon points="366,142 386,96 342,126" fill="#FFD166" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
              {isMaster && (
                <polygon
                  points="282,126 292,76 312,106 320,66 328,106 348,76 358,126"
                  fill="#FFB703"
                  stroke="#1E1B24"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              )}

              <ellipse cx="320" cy="184" rx="76" ry="62" fill="#34C759" stroke="#1E1B24" strokeWidth="8" />
              {isHatch ? (
                <g>
                  <circle cx="290" cy="172" r="15" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
                  <circle cx="293" cy="172" r="8" fill="#1E1B24" />
                  <circle cx="296" cy="168" r="3" fill="#FFFFFF" />
                  <circle cx="350" cy="172" r="15" fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" />
                  <circle cx="347" cy="172" r="8" fill="#1E1B24" />
                  <circle cx="350" cy="168" r="3" fill="#FFFFFF" />
                </g>
              ) : (
                <g>
                  <polygon
                    points="290,154 295,165 307,165 298,173 301,185 290,178 279,185 282,173 273,165 285,165"
                    fill="#FFD166"
                    stroke="#1E1B24"
                    strokeWidth="4"
                  />
                  <polygon
                    points="350,154 355,165 367,165 358,173 361,185 350,178 339,185 342,173 333,165 345,165"
                    fill="#FFD166"
                    stroke="#1E1B24"
                    strokeWidth="4"
                  />
                </g>
              )}
              <path d="M286 206 Q320 242 354 206 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
              <polygon points="298,208 306,220 314,208" fill="#FFFFFF" />
              <polygon points="326,208 334,220 342,208" fill="#FFFFFF" />
            </g>
            </g>
          </g>

          <text className="svg-note-a" x="150" y="180" fontSize="36">
            {isMaster ? '🏆' : '🔥'}
          </text>
          <text className="svg-note-b" x="470" y="164" fontSize="36">
            {isMaster ? '🎉' : '⭐'}
          </text>
        </g>
      )}
    </svg>
  );
}

/* ============================================================================
   9. TURBO SKATER (8–10yo Practice Theme — Big Air Tricks & #1 Champion Podium!)
   ============================================================================ */
function SkateScene({
  stage,
}: {
  stage: Exclude<UrgencyStage, 'completed'>;
  pct: number;
}) {
  const isRoll = stage === 'calm';
  const isAir = stage === 'warning';
  const isMega = stage === 'critical';
  const isWin = stage === 'overdue';
  const liftY = isMega ? -56 : isAir ? -26 : 0;

  return (
    <svg viewBox="0 0 640 480" className="cartoon-svg" role="img" aria-label={`Turbo skater ${stage}`}>
      <defs>
        <linearGradient id="skBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isWin ? '#FFE082' : isMega ? '#3A86FF' : '#8AD4FF'} />
          <stop offset="100%" stopColor={isWin ? '#FFF8E1' : '#FFF3DC'} />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#skBg)" />

      {(isAir || isMega) && (
        <g stroke={isMega ? '#FFD166' : '#FFFFFF'} strokeWidth="7" strokeLinecap="round" opacity="0.75">
          <line x1="70" y1="120" x2="180" y2="120" />
          <line x1="450" y1="150" x2="580" y2="150" />
          <line x1="90" y1="260" x2="170" y2="260" />
          <line x1="470" y1="290" x2="565" y2="290" />
        </g>
      )}

      {isWin ? (
        <g>
          <g stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
            <rect x="0" y="420" width="640" height="60" fill="#52C472" />
            <rect x="210" y="344" width="220" height="82" rx="14" fill="#FFB703" />
            <text
              x="320"
              y="402"
              textAnchor="middle"
              fontFamily="ui-rounded, sans-serif"
              fontWeight="900"
              fontSize="44"
              fill="#FFFFFF"
              stroke="#1E1B24"
              strokeWidth="3"
            >
              #1
            </text>
          </g>
          <g className="svg-burst">
            <polygon
              points="122,124 134,154 166,154 140,172 150,204 122,184 94,204 104,172 78,154 110,154"
              fill="#FFD166"
              stroke="#1E1B24"
              strokeWidth="5"
            />
            <polygon
              points="518,124 530,154 562,154 536,172 546,204 518,184 490,204 500,172 474,154 506,154"
              fill="#FF595E"
              stroke="#1E1B24"
              strokeWidth="5"
            />
          </g>
        </g>
      ) : (
        <g>
          <path d="M0 326 Q140 422 320 422 Q500 422 640 326 L640 480 L0 480 Z" fill="#6F7D94" stroke="#1E1B24" strokeWidth="8" />
          <path d="M0 326 Q140 422 320 422 Q500 422 640 326" fill="none" stroke="#FFD166" strokeWidth="10" />
        </g>
      )}

      {isMega && (
        <ellipse
          className="svg-burst"
          cx="320"
          cy="240"
          rx="152"
          ry="120"
          fill="none"
          stroke="#FFD166"
          strokeWidth="11"
          strokeDasharray="24 14"
        />
      )}

      <g transform={`translate(0, ${liftY})`}>
        <g
          className={
            isWin ? 'svg-hero-bounce' : isMega ? 'svg-skate-tilt' : isAir ? 'svg-cheer-fast' : 'svg-cheer-hop'
          }
        >
        {!isWin && (
          <g transform="translate(0, 8)">
            {(isAir || isMega) && (
              <path className="svg-spark" d="M168 370 L236 356 L236 382 Z" fill="#38B6FF" stroke="#1E1B24" strokeWidth="5" />
            )}
            <rect x="218" y="352" width="204" height="24" rx="12" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" />
            <circle cx="258" cy="384" r="14" fill="#FFD166" stroke="#1E1B24" strokeWidth="6" />
            <circle cx="382" cy="384" r="14" fill="#FFD166" stroke="#1E1B24" strokeWidth="6" />
          </g>
        )}

        <path d="M292 298 L272 346" stroke="#1E1B24" strokeWidth="24" strokeLinecap="round" />
        <path d="M292 298 L272 346" stroke="#2A2736" strokeWidth="11" strokeLinecap="round" />
        <path d="M348 298 L368 346" stroke="#1E1B24" strokeWidth="24" strokeLinecap="round" />
        <path d="M348 298 L368 346" stroke="#2A2736" strokeWidth="11" strokeLinecap="round" />

        <g className={isRoll ? 'svg-wave-left' : 'svg-pump-left'}>
          <path d="M266 232 L204 188 L192 148" fill="none" stroke="#1E1B24" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M266 232 L204 188 L192 148" fill="none" stroke="#2EC4B6" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="190" cy="142" r="15" fill="#FFFDF8" stroke="#1E1B24" strokeWidth="6" />
        </g>
        <g className={isRoll ? 'svg-wave-right' : 'svg-pump-right'}>
          <path d="M374 232 L436 188 L448 148" fill="none" stroke="#1E1B24" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M374 232 L436 188 L448 148" fill="none" stroke="#2EC4B6" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="450" cy="142" r="15" fill="#FFFDF8" stroke="#1E1B24" strokeWidth="6" />
          {isWin && (
            <g>
              <circle cx="450" cy="108" r="24" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" />
              <text x="450" y="117" textAnchor="middle" fontSize="22" fontWeight="900" fill="#FFFFFF">
                ★
              </text>
            </g>
          )}
        </g>

        <rect x="262" y="212" width="116" height="96" rx="28" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="8" />
        <polygon points="326,226 300,264 322,264 312,296 344,254 322,254" fill="#FFD166" stroke="#1E1B24" strokeWidth="5" strokeLinejoin="round" />

        <g>
          <polygon points="258,128 248,78 292,108" fill="#4B485C" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <polygon points="382,128 392,78 348,108" fill="#4B485C" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
          <circle cx="320" cy="162" r="64" fill="#FFFDF8" stroke="#1E1B24" strokeWidth="8" />
          <path d="M254 150 C258 96 382 96 386 150 Z" fill="#3A86FF" stroke="#1E1B24" strokeWidth="8" strokeLinejoin="round" />
          <rect x="278" y="112" width="38" height="24" rx="10" fill="#FFD166" stroke="#1E1B24" strokeWidth="5" />
          <rect x="324" y="112" width="38" height="24" rx="10" fill="#FFD166" stroke="#1E1B24" strokeWidth="5" />
          {isMega || isWin ? (
            <g>
              <polygon
                points="294,154 299,164 310,164 301,171 304,182 294,175 284,182 287,171 278,164 289,164"
                fill="#FFB703"
                stroke="#1E1B24"
                strokeWidth="3.5"
              />
              <polygon
                points="346,154 351,164 362,164 353,171 356,182 346,175 336,182 339,171 330,164 341,164"
                fill="#FFB703"
                stroke="#1E1B24"
                strokeWidth="3.5"
              />
            </g>
          ) : (
            <g>
              <circle cx="294" cy="168" r="9" fill="#1E1B24" />
              <circle cx="297" cy="165" r="3.5" fill="#FFFFFF" />
              <circle cx="346" cy="168" r="9" fill="#1E1B24" />
              <circle cx="349" cy="165" r="3.5" fill="#FFFFFF" />
            </g>
          )}
          <path d="M294 190 Q320 218 346 190 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
        </g>
        </g>
      </g>

      <text className="svg-note-a" x="148" y="170" fontSize="34">
        ⚡
      </text>
      <text className="svg-note-b" x="474" y="160" fontSize="34">
        🌟
      </text>
    </svg>
  );
}


