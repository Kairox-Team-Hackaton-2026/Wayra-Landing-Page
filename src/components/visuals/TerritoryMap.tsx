import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ROUTES = [
  'M720 520 Q525 340 330 300',
  'M720 520 Q920 320 1120 260',
  'M720 520 Q600 580 480 780',
  'M1280 700 Q1105 710 930 860',
  'M1280 700 Q1390 490 1500 420',
  'M480 780 Q315 630 150 620',
  'M1120 260 Q1310 270 1500 420',
]

const CONTOURS = [
  'M-40 40 C 120 70, 180 150, 60 230 S 200 360, 40 470 S 190 620, 20 760 S 160 900, -20 1020',
  'M-10 10 C 170 50, 230 160, 100 250 S 250 390, 80 500 S 230 660, 50 800 S 200 940, 10 1040',
  'M20 -10 C 210 40, 280 170, 140 270 S 290 420, 120 530 S 270 700, 90 840 S 230 980, 40 1060',
  'M1640 20 C 1480 60, 1420 160, 1540 250 S 1400 400, 1560 510 S 1410 660, 1580 800 S 1440 940, 1620 1040',
  'M1610 50 C 1450 90, 1380 190, 1510 280 S 1360 430, 1530 540 S 1370 690, 1550 830 S 1410 970, 1600 1070',
  'M1580 80 C 1420 120, 1340 210, 1480 310 S 1320 460, 1500 570 S 1330 720, 1520 860 S 1380 1000, 1570 1100',
]

type Zone = {
  id: string
  x: number
  y: number
  alert: boolean
}

const ZONES: Zone[] = [
  { id: 'V-01', x: 330, y: 300, alert: false },
  { id: 'V-02', x: 720, y: 520, alert: true },
  { id: 'V-03', x: 1120, y: 260, alert: false },
  { id: 'V-04', x: 1280, y: 700, alert: true },
  { id: 'V-05', x: 480, y: 780, alert: true },
  { id: 'V-06', x: 930, y: 860, alert: false },
  { id: 'V-07', x: 1500, y: 420, alert: false },
  { id: 'V-08', x: 150, y: 620, alert: false },
]

function Corner({ className }: { className: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      className={`absolute text-white/35 ${className}`}
      aria-hidden
    >
      <path d="M0.5 13.5 V0.5 H13.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

type TerritoryMapProps = {
  label: string
  count: string
}

/** Mapa esquemático. No representa mediciones reales. */
export function TerritoryMap({ label, count }: TerritoryMapProps) {
  const reduced = useReducedMotion()

  return (
    <figure className="relative">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-mono text-[11px] uppercase tracking-label text-white/45">{label}</span>
        <span className="font-mono text-[11px] uppercase tracking-label text-white/45">{count}</span>
      </div>
      <div
        className="relative rounded-[24px] p-3 md:p-5"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent), radial-gradient(30% 130px at 50% 0px, rgba(255,255,255,0.11), transparent), #0A0A0E',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.1), 0 24px 40px -28px rgba(0,0,0,0.9)',
        }}
      >
        <span className="pointer-events-none absolute inset-0" aria-hidden>
          <Corner className="-left-2.5 -top-2.5" />
          <Corner className="-right-2.5 -top-2.5 rotate-90" />
          <Corner className="-bottom-2.5 -left-2.5 -rotate-90" />
          <Corner className="-bottom-2.5 -right-2.5 rotate-180" />
        </span>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
          <svg viewBox="0 0 1600 1000" className="absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <pattern id="wayra-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeOpacity="0.06" />
              </pattern>
            </defs>
            <rect width="1600" height="1000" fill="url(#wayra-grid)" />
            {CONTOURS.map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="1.4"
              />
            ))}
            {ROUTES.map((d, index) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke="#d4ef4a"
                strokeOpacity="0.85"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.15, ease: 'easeInOut', delay: index * 0.06 }}
              />
            ))}
            {ZONES.map((zone, index) => (
              <motion.g
                key={zone.id}
                transform={`translate(${zone.x} ${zone.y})`}
                initial={reduced ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.25 + index * 0.05 }}
              >
                {zone.alert ? (
                  <g>
                    <circle r="26" fill="none" stroke="#FF4444" strokeOpacity="0.35" strokeWidth="1.5" />
                    <circle r="18" fill="none" stroke="#FF4444" strokeWidth="2" />
                  </g>
                ) : null}
                <circle r="20" fill="#0A0A0E" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
                <circle r="8" fill={zone.alert ? '#FF4444' : '#fff'} />
                <text
                  x="0"
                  y="52"
                  textAnchor="middle"
                  fill="#fff"
                  fillOpacity="0.55"
                  style={{ font: '400 24px "Geist Mono", monospace', letterSpacing: '0.08em' }}
                >
                  {zone.id}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>
      </div>
    </figure>
  )
}
