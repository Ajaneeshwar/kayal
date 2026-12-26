import type { CSSProperties } from 'react';
import { motion } from 'motion/react';

/*
  Dusk on the Indian coast: a wooden fishing boat on open sea swell with a distant breakwater,
  headland and harbour lighthouse beacon.
  The view box is 1440 x 720 and the SVG covers its box from the bottom (xMidYMax slice), so a
  phone sees the middle 340 units and a laptop sees nearly all of it. The boat sits in that
  middle on phones and moves right and grows from 1024 px (see .kl-boat-place in scene.css).
  Only transform and opacity animate. Ambient loops live in styles/scene.css.
*/

const W = 1440;
const H = 720;
const HORIZON = 470;

const fill = (name: string): CSSProperties => ({ fill: `var(--color-scene-${name})` });
const stop = (name: string, opacity = 1): CSSProperties => ({ stopColor: `var(--color-scene-${name})`, stopOpacity: opacity });

/** A wavy line wider than the view by one wavelength, so drifting it by one wavelength loops. */
function wavePath(y: number, amp: number, len: number) {
  let d = `M ${-len} ${y}`;
  for (let x = -len; x < W + len; x += len) d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`;
  return d;
}

/** A harbour lighthouse perched on the breakwater headland, with a soft dusk beacon. */
function Lighthouse({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* Subtle dusk light cone */}
      <polygon
        className="kl-glow"
        points={`${x},${y - 48} ${x + 170},${y - 72} ${x + 170},${y - 26}`}
        fill="url(#kl-beam)"
      />
      <polygon
        className="kl-glow"
        points={`${x},${y - 48} ${x - 130},${y - 66} ${x - 130},${y - 30}`}
        fill="url(#kl-beam-left)"
      />
      {/* Tower and lantern room */}
      <path d={`M ${x - 9} ${y} L ${x - 5} ${y - 42} L ${x + 5} ${y - 42} L ${x + 9} ${y} Z`} style={fill('palm')} />
      <rect x={x - 7} y={y - 44} width="14" height="3" rx="1" style={fill('hull')} />
      <rect x={x - 4.5} y={y - 52} width="9" height="8" rx="1" style={{ ...fill('lamp'), opacity: 0.95 }} />
      <path d={`M ${x - 6} ${y - 52} Q ${x} ${y - 60} ${x + 6} ${y - 52} Z`} style={fill('palm')} />
      <circle cx={x} cy={y - 48} r="2.6" style={{ fill: 'var(--color-scene-sun)' }} />
    </g>
  );
}

/** A coastal fishing boat (trawler / sea boat), waterline at y = 0, stern at x = 0. About 320 units long. */
function Boat() {
  // Deep flared sea hull with raised bow and working stern
  const hull =
    'M10 -46 L22 -48 C56 -40 130 -36 226 -38 C270 -40 302 -50 322 -66 C312 -36 294 -8 272 6 C206 14 106 14 38 6 C20 -6 12 -26 10 -46 Z';
  const gunwale = 'M10 -46 L22 -48 C56 -40 130 -36 226 -38 C270 -40 302 -50 322 -66';
  const waterlineStripe = 'M22 -14 C80 -8 200 -8 294 -14';
  const sheerStripe = 'M14 -33 C60 -26 180 -24 312 -42';

  return (
    <g>
      {/* Aft mast & derrick boom with rigging */}
      <path d="M98 -42 L94 -142" style={{ stroke: 'var(--color-scene-hull-dark)', strokeWidth: 3.4, strokeLinecap: 'round' }} />
      <path d="M96 -116 L46 -68" style={{ stroke: 'var(--color-scene-hull-dark)', strokeWidth: 2.2, strokeLinecap: 'round' }} />
      <path d="M76 -128 L118 -128" style={{ stroke: 'var(--color-scene-hull-dark)', strokeWidth: 2, strokeLinecap: 'round' }} />
      {/* Forward rigging stay & line to wheelhouse */}
      <g style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 1, fill: 'none' }} opacity="0.45">
        <path d="M94 -140 L312 -64" />
        <path d="M94 -140 L18 -46" />
        <path d="M94 -128 L188 -94" />
        <path d="M94 -116 L46 -68" />
        <path d="M46 -68 L46 -40" />
      </g>
      {/* Masthead navigation lamp */}
      <circle className="kl-glow" cx="94" cy="-145" r="3.6" style={{ ...fill('lamp'), opacity: 0.95 }} />
      <circle cx="94" cy="-145" r="7" style={{ ...fill('lamp'), opacity: 0.22 }} />

      {/* Folded fishing net bundled on the working foredeck */}
      <path
        d="M214 -39 C228 -54 256 -55 270 -41 Z"
        style={fill('roof-dark')}
      />
      <path
        d="M222 -41 C234 -50 250 -50 262 -41"
        style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 1.2, strokeDasharray: '3 3', fill: 'none' }}
        opacity="0.65"
      />
      {/* Coiled rope & deck crates at stern */}
      <rect x="34" y="-56" width="22" height="14" rx="2" style={fill('roof')} />
      <rect x="58" y="-52" width="16" height="10" rx="2" style={fill('hull')} />

      {/* Wheelhouse / bridge cabin */}
      <path
        d="M116 -40 L116 -92 L192 -92 L208 -68 L210 -40 Z"
        fill="url(#kl-roof)"
      />
      <path
        d="M116 -40 L116 -64 L209 -64 L210 -40 Z"
        style={fill('cabin')}
      />
      {/* Sloped bridge roof visor */}
      <path
        d="M110 -92 L198 -92 L202 -96 L112 -96 Z"
        style={fill('hull-dark')}
      />
      <path
        d="M112 -95 L199 -95"
        style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 1.6, strokeLinecap: 'round' }}
        opacity="0.85"
      />
      {/* Wheelhouse radar / antenna */}
      <path d="M158 -96 L158 -114" style={{ stroke: 'var(--color-scene-hull-dark)', strokeWidth: 2 }} />
      <path d="M148 -112 L168 -112" style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 2, strokeLinecap: 'round' }} />
      {/* Small exhaust stack */}
      <rect x="128" y="-110" width="8" height="15" rx="1" style={fill('hull-dark')} />

      {/* Warm lit bridge windows */}
      <rect className="kl-glow" x="126" y="-84" width="22" height="14" rx="2" style={{ ...fill('lamp'), opacity: 0.88 }} />
      <rect className="kl-glow" x="154" y="-84" width="22" height="14" rx="2" style={{ ...fill('lamp'), opacity: 0.92, animationDelay: '-1.1s' }} />
      <path className="kl-glow" d="M182 -84 L191 -84 L199 -70 L182 -70 Z" style={{ ...fill('lamp'), opacity: 0.9, animationDelay: '-2.2s' }} />

      {/* Side cabin rail */}
      <path d="M120 -64 L208 -64" style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 1.4 }} opacity="0.7" />

      {/* Bow railing */}
      <g style={{ stroke: 'var(--color-scene-roof-light)', strokeWidth: 1.3, fill: 'none', strokeLinecap: 'round' }} opacity="0.65">
        <path d="M270 -44 L270 -56 M290 -48 L290 -62 M308 -54 L308 -68" />
        <path d="M266 -55 L312 -69" />
      </g>

      {/* Painted wooden hull */}
      <path d={hull} fill="url(#kl-hull)" />
      <path d={sheerStripe} style={{ fill: 'none', stroke: 'var(--color-scene-roof-light)', strokeWidth: 2.2, strokeLinecap: 'round' }} opacity="0.82" />
      <path d={waterlineStripe} style={{ fill: 'none', stroke: 'var(--color-scene-hull-dark)', strokeWidth: 2.4, strokeLinecap: 'round' }} opacity="0.7" />
      <path d={gunwale} style={{ fill: 'none', stroke: 'var(--color-scene-roof-light)', strokeWidth: 1.8, strokeLinecap: 'round' }} opacity="0.8" />

      {/* Bow anchor hawsepipe & tyre fenders */}
      <circle cx="294" cy="-35" r="3" style={fill('hull-dark')} />
      {[84, 152, 224].map((x) => (
        <ellipse key={x} cx={x} cy="-22" rx="4.5" ry="6.5" style={fill('cabin')} opacity="0.7" />
      ))}

      {/* Small flag on the stern */}
      <path d="M20 -48 L16 -72" style={{ stroke: 'var(--color-scene-hull-dark)', strokeWidth: 1.8 }} />
      <path d="M16 -72 L3 -67 L16 -62 Z" style={{ fill: 'var(--color-gold)', opacity: 0.85 }} />
    </g>
  );
}

const GLINTS = [
  [488, 74, 1.4], [500, 52, 0.6], [514, 108, 2.2], [530, 68, 1.1], [548, 146, 0.2], [566, 94, 2.7],
  [588, 168, 1.7], [612, 122, 0.9], [640, 210, 2.4], [668, 144, 0.4], [700, 240, 1.9], [690, 100, 3.0],
] as const;

export function HouseboatScene({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="A coastal fishing boat on the Indian sea at dusk, with a distant harbour headland and lighthouse beacon"
    >
      <defs>
        <linearGradient id="kl-sky" x1="0" y1="0" x2="0" y2={HORIZON} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('sky')} />
          <stop offset="0.5" style={stop('sky')} />
          <stop offset="0.82" style={stop('sky-mid')} />
          <stop offset="1" style={stop('sky-glow')} />
        </linearGradient>
        <linearGradient id="kl-water" x1="0" y1={HORIZON} x2="0" y2={H} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('water')} />
          <stop offset="0.45" style={stop('water-deep', 0.9)} />
          <stop offset="1" style={stop('water-deep')} />
        </linearGradient>
        <radialGradient id="kl-sun-glow" cx="700" cy="440" r="380" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('sky-glow', 0.75)} />
          <stop offset="0.4" style={stop('sky-glow', 0.22)} />
          <stop offset="1" style={stop('sky-glow', 0)} />
        </radialGradient>
        <radialGradient id="kl-water-glow" cx="700" cy={HORIZON} r="300" gradientTransform="matrix(1 0 0 0.35 0 305.5)" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('sun', 0.45)} />
          <stop offset="1" style={stop('sun', 0)} />
        </radialGradient>
        <linearGradient id="kl-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={stop('lamp', 0.38)} />
          <stop offset="1" style={stop('lamp', 0)} />
        </linearGradient>
        <linearGradient id="kl-beam-left" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" style={stop('lamp', 0.28)} />
          <stop offset="1" style={stop('lamp', 0)} />
        </linearGradient>
        <linearGradient id="kl-hull" x1="0" y1="-66" x2="0" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('roof')} />
          <stop offset="0.42" style={stop('hull')} />
          <stop offset="1" style={stop('hull-dark')} />
        </linearGradient>
        <linearGradient id="kl-roof" x1="0" y1="-96" x2="0" y2="-40" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={stop('roof-light')} />
          <stop offset="0.55" style={stop('roof')} />
          <stop offset="1" style={stop('roof-dark')} />
        </linearGradient>
        <linearGradient id="kl-fade" x1="0" y1="600" x2="0" y2={H} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--color-teak)', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: 'var(--color-teak)', stopOpacity: 1 }} />
        </linearGradient>
        <g id="kl-boat">
          <Boat />
        </g>
      </defs>

      {/* Sky and the setting sun over the sea */}
      <rect width={W} height={HORIZON + 2} fill="url(#kl-sky)" />
      <rect width={W} height={HORIZON + 2} fill="url(#kl-sun-glow)" />
      <circle cx="700" cy="436" r="38" style={fill('sun')} />

      {/* Seabirds returning toward the harbour */}
      <g className="kl-bob" style={{ fill: 'none', stroke: 'var(--color-scene-palm)', strokeWidth: 1.6, strokeLinecap: 'round', animationDuration: '9s' }}>
        <path d="M790 318 q6 -5 11 0 q5 -5 11 0" />
        <path d="M822 300 q5 -4 9 0 q4 -4 9 0" />
        <path d="M806 338 q4 -3 7 0 q3 -3 7 0" />
      </g>

      {/* Distant coastal headland and low hills on the horizon */}
      <path
        d="M0 458 C90 454 170 434 260 444 C330 452 390 462 460 468 L460 472 H0 Z"
        style={fill('shore')}
      />
      <path
        d="M980 472 L1020 462 C1100 448 1180 436 1270 446 C1340 454 1390 442 1440 448 V472 Z"
        style={fill('shore')}
      />

      {/* Harbour breakwater arm extending from the right shore */}
      <path
        d="M940 472 L960 456 L1085 456 L1120 448 L1440 448 V472 Z"
        style={fill('palm')}
      />
      {/* Left rocky harbour jetty silhouette */}
      <path
        d="M0 458 L140 458 L185 466 L220 472 H0 Z"
        style={fill('palm')}
      />
      {/* Distant harbour lighthouse on the breakwater tip */}
      <Lighthouse x={1012} y={456} />
      {/* Tiny distant harbour lights along the right coast */}
      {[1140, 1188, 1232, 1290, 1344, 1388].map((lx, i) => (
        <circle
          key={lx}
          className="kl-glow"
          cx={lx}
          cy={446 - (i % 2) * 3}
          r={i % 2 === 0 ? 1.8 : 1.3}
          style={{ ...fill('lamp'), opacity: 0.72, animationDelay: `${-i * 0.9}s` }}
        />
      ))}

      {/* Open sea */}
      <rect y={HORIZON} width={W} height={H - HORIZON} fill="url(#kl-water)" />
      <rect y={HORIZON} width={W} height={10} style={{ ...fill('palm'), opacity: 0.4 }} />
      <rect y={HORIZON} width={W} height={220} fill="url(#kl-water-glow)" />

      {/* Sun path: glints that shimmer on the swell */}
      {GLINTS.map(([y, w, delay], i) => (
        <rect
          key={i}
          className="kl-glint"
          x={700 - w / 2 + ((i % 3) - 1) * 14}
          y={y}
          width={w}
          height={y > 600 ? 3 : 2}
          rx="1.5"
          style={{ ...fill('sun'), animationDelay: `${-delay}s` }}
        />
      ))}

      {/* Sea swell lines, nearer ones broader and faster */}
      {[
        [488, 2, 120, 20, 0.17],
        [514, 2.8, 160, 16, 0.15],
        [550, 3.6, 200, 13, 0.13],
        [612, 4.6, 260, 11, 0.11],
        [668, 5.5, 320, 9, 0.09],
      ].map(([y, amp, len, speed, op]) => (
        <path
          key={y}
          className="kl-drift"
          d={wavePath(y, amp, len)}
          style={{
            fill: 'none',
            stroke: 'var(--color-scene-sun)',
            strokeWidth: 1.25,
            opacity: op,
            ['--wave-length' as string]: `${len}px`,
            ['--wave-speed' as string]: `${speed}s`,
          }}
        />
      ))}

      {/* The fishing boat, with its broken reflection */}
      <g className="kl-boat-place">
        <motion.g
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.6, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
        >
          <g opacity="0.28" transform="translate(0 10) scale(1 -0.55)">
            <use href="#kl-boat" />
          </g>
          {[18, 26, 36].map((y, i) => (
            <path
              key={y}
              className="kl-drift"
              d={`M -80 ${y} q 20 -2 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`}
              style={{
                fill: 'none',
                stroke: 'var(--color-scene-water)',
                strokeWidth: 1.6,
                opacity: 0.8,
                ['--wave-length' as string]: '80px',
                ['--wave-speed' as string]: `${6 + i * 2}s`,
              }}
            />
          ))}
          {[86, 150, 214].map((x, i) => (
            <rect
              key={x}
              className="kl-glint"
              x={x}
              y={16 + i * 3}
              width="18"
              height="2"
              rx="1"
              style={{ ...fill('lamp'), animationDelay: `${-i}s` }}
            />
          ))}
          <g className="kl-bob">
            <g className="kl-rock" style={{ transformOrigin: '160px 0px', transformBox: 'view-box' }}>
              <use href="#kl-boat" />
            </g>
          </g>
        </motion.g>
      </g>

      {/* Fade into the page below */}
      <rect y="600" width={W} height="120" fill="url(#kl-fade)" />
    </svg>
  );
}
