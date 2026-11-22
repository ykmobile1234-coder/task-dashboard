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
   5. SPACE ROCKET LAUNCH (8–10yo Encouraging Practice Theme)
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

  // Rocket climbs smoothly upward as pct grows, then lands proudly on the Moon at 100%
  const rocketY = isGoal ? 16 : isStart ? 36 - (pct / 38) * 18 : isMid ? 18 - ((pct - 38) / 34) * 32 : -14 - ((pct - 72) / 28) * 18;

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
          {/* Cool Ringed Planet */}
          <g transform="translate(116, 118)">
            <circle cx="0" cy="0" r="32" fill="#FF9F1C" stroke="#1E1B24" strokeWidth="5" />
            <ellipse cx="0" cy="4" rx="56" ry="12" fill="none" stroke="#FFD166" strokeWidth="7" transform="rotate(-18)" />
          </g>
        </g>
      )}

      {/* Daytime Clouds in Start / Liftoff */}
      {(isStart || isMid) && (
        <g fill="#FFFFFF" stroke="#1E1B24" strokeWidth="5" opacity="0.92">
          <g transform={`translate(90, ${isMid ? 170 : 96})`}>
            <circle cx="0" cy="18" r="22" /><circle cx="28" cy="10" r="26" /><circle cx="58" cy="18" r="20" />
            <rect x="0" y="16" width="58" height="24" stroke="none" />
          </g>
          <g transform={`translate(470, ${isMid ? 210 : 126})`}>
            <circle cx="0" cy="18" r="20" /><circle cx="26" cy="10" r="24" /><circle cx="52" cy="18" r="18" />
            <rect x="0" y="16" width="52" height="22" stroke="none" />
          </g>
        </g>
      )}

      {/* Speed Lines during Liftoff & Orbit */}
      {(isMid || isNear) && (
        <g stroke={isNear ? '#7BDFF2' : '#FFFFFF'} strokeWidth="6" strokeLinecap="round" opacity="0.7">
          <line x1="176" y1="120" x2="176" y2="210" />
          <line x1="464" y1="150" x2="464" y2="250" />
          <line x1="210" y1="290" x2="210" y2="370" />
          <line x1="432" y1="270" x2="432" y2="360" />
        </g>
      )}

      {/* Launchpad (Start) or Moon Surface (Goal) */}
      {isStart && (
        <g stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round">
          <rect x="0" y="408" width="640" height="72" fill="#52C472" />
          <rect x="190" y="388" width="260" height="26" rx="10" fill="#6F7D94" />
        </g>
      )}

      {isGoal && (
        <g>
          {/* Celebration Fireworks */}
          <g className="svg-burst" style={{ transformOrigin: '146px 120px' }}>
            <polygon points="146,72 156,104 190,104 162,124 172,156 146,136 120,156 130,124 102,104 136,104" fill="#FFD166" stroke="#1E1B24" strokeWidth="5" />
          </g>
          <g className="svg-burst" style={{ transformOrigin: '502px 132px' }}>
            <polygon points="502,88 511,116 540,116 516,133 525,160 502,143 479,160 488,133 464,116 493,116" fill="#2EC4B6" stroke="#1E1B24" strokeWidth="5" />
          </g>
          {/* Cratered Moon Surface */}
          <ellipse cx="320" cy="456" rx="340" ry="92" fill="#E6ECF5" stroke="#1E1B24" strokeWidth="7" />
          <ellipse cx="182" cy="420" rx="34" ry="12" fill="#CBD5E3" stroke="#1E1B24" strokeWidth="4" />
          <ellipse cx="476" cy="428" rx="40" ry="14" fill="#CBD5E3" stroke="#1E1B24" strokeWidth="4" />
          {/* Golden Victory Flag! */}
          <g transform="translate(454, 290)">
            <line x1="0" y1="0" x2="0" y2="112" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <path d="M4 6 L84 22 L4 52 Z" fill="#FFB703" stroke="#1E1B24" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="34" cy="27" r="8" fill="#FFFFFF" />
          </g>
        </g>
      )}

      {/* Consistent Cool Comic Rocket */}
      <g transform={`translate(0, ${rocketY})`} className={isGoal ? 'svg-boom' : isNear ? 'svg-anxious' : 'svg-calm'} style={{ transformOrigin: '320px 260px' }}>
        {/* Booster Flame (grows bigger as minutes pass!) */}
        {!isGoal && (
          <g className="svg-spark" style={{ transformOrigin: '320px 354px' }}>
            <path
              d={
                isNear
                  ? 'M280 340 Q320 470 360 340 Z'
                  : isMid
                  ? 'M288 340 Q320 434 352 340 Z'
                  : 'M298 340 Q320 384 342 340 Z'
              }
              fill={isNear ? '#38B6FF' : '#FF6B4A'}
              stroke="#1E1B24"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d={isNear ? 'M296 340 Q320 430 344 340 Z' : 'M302 340 Q320 398 338 340 Z'}
              fill="#FFE66D"
            />
          </g>
        )}

        {/* Side Fins */}
        <path d="M254 274 L204 348 L266 334 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
        <path d="M386 274 L436 348 L374 334 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />

        {/* Nozzle */}
        <path d="M284 328 L274 348 L366 348 L356 328 Z" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />

        {/* Sleek Rocket Hull */}
        <path
          d="M320 74 C378 130 392 224 382 328 L258 328 C248 224 262 130 320 74 Z"
          fill="#FFFFFF"
          stroke="#1E1B24"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Red Nose Cone */}
        <path d="M320 74 C348 102 366 134 374 162 L266 162 C274 134 292 102 320 74 Z" fill="#FF595E" stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round" />
        {/* Racing Stripe */}
        <rect x="258" y="294" width="124" height="20" fill="#3A86FF" stroke="#1E1B24" strokeWidth="6" />

        {/* Porthole Window with Cheering Star-Pilot Face */}
        <circle cx="320" cy="228" r="46" fill="#5D6B82" stroke="#1E1B24" strokeWidth="7" />
        <circle cx="320" cy="228" r="35" fill="#7BDFF2" stroke="#1E1B24" strokeWidth="5" />
        {/* Smiling Pilot Visor inside window */}
        <circle cx="308" cy="222" r="6" fill="#1E1B24" />
        <circle cx="332" cy="222" r="6" fill="#1E1B24" />
        <path
          d={isNear || isGoal ? 'M302 238 Q320 258 338 238 Z' : 'M304 238 Q320 252 336 238'}
          fill={isNear || isGoal ? '#FF595E' : 'none'}
          stroke="#1E1B24"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Turbo Boost Halo in Near-Goal Space Stage */}
        {isNear && (
          <ellipse cx="320" cy="240" rx="110" ry="26" fill="none" stroke="#FFD166" strokeWidth="7" strokeDasharray="20 12" />
        )}
      </g>
    </svg>
  );
}

/* ============================================================================
   6. ARCADE POWER-UP BOT (8–10yo Encouraging Practice Theme)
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

      {/* Supercharged Energy Aura behind Bot (grows with level!) */}
      {(isLvl2 || isLvl3 || isMax) && (
        <g className="svg-burst" style={{ transformOrigin: '320px 250px' }}>
          <circle
            cx="320"
            cy="248"
            r={isMax ? 168 : isLvl3 ? 148 : 128}
            fill="none"
            stroke={coreColor}
            strokeWidth="10"
            strokeDasharray="24 14"
            opacity="0.7"
          />
        </g>
      )}

      {isMax && (
        <g className="svg-spark">
          <polygon points="122,120 132,146 160,146 138,162 146,188 122,172 98,188 106,162 84,146 112,146" fill="#FFB703" stroke="#1E1B24" strokeWidth="5" />
          <polygon points="516,112 526,138 554,138 532,154 540,180 516,164 492,180 500,154 478,138 506,138" fill="#3A86FF" stroke="#1E1B24" strokeWidth="5" />
        </g>
      )}

      {/* Arcade Pedestal with Live XP Bar */}
      <g stroke="#1E1B24" strokeWidth="7" strokeLinejoin="round">
        <path d="M162 418 L194 374 L446 374 L478 418 Z" fill="#4B5568" />
        <rect x="206" y="388" width="228" height="18" rx="9" fill="#1E1B24" />
        <rect x="210" y="392" width={Math.max(12, (pct / 100) * 220)} height="10" rx="5" fill={coreColor} stroke="none" />
      </g>

      {/* Consistent Cool Arcade Hero Bot */}
      <g className={isMax ? 'svg-boom' : isLvl3 ? 'svg-anxious' : 'svg-calm'} style={{ transformOrigin: '320px 280px' }}>
        {/* Golden Champion Crown at MAX LEVEL! */}
        {isMax && (
          <polygon
            points="254,116 266,58 300,92 320,46 340,92 374,58 386,116"
            fill="#FFB703"
            stroke="#1E1B24"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        )}

        {/* Antenna (glows brighter each level) */}
        {!isMax && (
          <g>
            <line x1="320" y1="118" x2="320" y2="78" stroke="#1E1B24" strokeWidth="8" strokeLinecap="round" />
            <circle cx="320" cy="72" r="14" fill={coreColor} stroke="#1E1B24" strokeWidth="6" />
          </g>
        )}

        {/* Legs */}
        <rect x="262" y="330" width="34" height="46" rx="10" fill="#3A86FF" stroke="#1E1B24" strokeWidth="7" />
        <rect x="344" y="330" width="34" height="46" rx="10" fill="#3A86FF" stroke="#1E1B24" strokeWidth="7" />

        {/* Cheering Arms (raise higher as Bot levels up!) */}
        <path
          d={isLvl1 ? 'M236 254 L184 268 L178 242' : 'M236 250 L176 206 L168 172'}
          fill="none"
          stroke="#1E1B24"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={isLvl1 ? 'M236 254 L184 268 L178 242' : 'M236 250 L176 206 L168 172'}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={isLvl1 ? 'M404 254 L456 268 L462 242' : 'M404 250 L464 206 L472 172'}
          fill="none"
          stroke="#1E1B24"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={isLvl1 ? 'M404 254 L456 268 L462 242' : 'M404 250 L464 206 L472 172'}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bot Torso + Level Badge */}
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

        {/* Bot Head + Expressive Glowing Visor */}
        <rect x="232" y="114" width="176" height="106" rx="34" fill="#3A86FF" stroke="#1E1B24" strokeWidth="8" />
        <rect x="252" y="136" width="136" height="62" rx="20" fill="#1E1B24" />

        {/* Visor Eyes: Friendly -> Happy Arcs -> Glowing Stars! */}
        {isLvl1 ? (
          <g fill="#7BDFF2">
            <rect x="278" y="154" width="22" height="24" rx="8" />
            <rect x="340" y="154" width="22" height="24" rx="8" />
          </g>
        ) : isLvl2 ? (
          <g fill="none" stroke="#7BDFF2" strokeWidth="8" strokeLinecap="round">
            <path d="M276 174 Q292 152 308 174" />
            <path d="M332 174 Q348 152 364 174" />
          </g>
        ) : (
          <g fill="#FFD166">
            <polygon points="292,148 297,160 310,160 300,168 304,180 292,172 280,180 284,168 274,160 287,160" />
            <polygon points="348,148 353,160 366,160 356,168 360,180 348,172 336,180 340,168 330,160 343,160" />
          </g>
        )}

        {/* Electric Lightning Bolts on Level 3 / MAX */}
        {(isLvl3 || isMax) && (
          <g fill="#FFD166" stroke="#1E1B24" strokeWidth="4" strokeLinejoin="round">
            <polygon points="158,286 184,254 174,280 198,278 168,314 178,288" />
            <polygon points="482,286 456,254 466,280 442,278 472,314 462,288" />
          </g>
        )}
      </g>
    </svg>
  );
}

