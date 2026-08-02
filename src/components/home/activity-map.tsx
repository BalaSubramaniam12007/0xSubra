/**
 * ActivityMap — SVG world-map dot matrix hero section.
 *
 * Inspired by the home_sketch_based_portfolio reference design.
 * Shows a simplified dot-matrix representation of the world map
 * with pulsing "active" dots representing global reach.
 *
 * The overlay text area is reserved for future interactive features
 * (visitor pin-drops, live activity feeds, etc.).
 *
 * Pure CSS animation — no JavaScript required.
 * Server Component.
 */
export function ActivityMap() {
  return (
    <div
      className="w-full aspect-video rounded-xl border border-border bg-surface-container-lowest relative overflow-hidden group"
      role="img"
      aria-label="Global activity map"
    >
      {/* ── Dot-matrix world map ──────────────────────────────────────── */}
      <svg
        className="w-full h-full opacity-50"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* North America */}
        <circle cx="160" cy="130" r="3" fill="#3e4851" />
        <circle cx="185" cy="145" r="3" fill="#3e4851" />
        <circle cx="210" cy="155" r="3" fill="#3e4851" />
        <circle cx="200" cy="175" r="3" fill="#3e4851" />
        <circle cx="225" cy="165" r="3" fill="#3e4851" />
        <circle cx="245" cy="185" r="3" fill="#3e4851" />
        <circle cx="230" cy="200" r="3" fill="#3e4851" />
        <circle cx="260" cy="175" r="3" fill="#3e4851" />
        <circle cx="275" cy="210" r="3" fill="#3e4851" />
        <circle cx="250" cy="220" r="3" fill="#3e4851" />
        <circle cx="170" cy="195" r="3" fill="#3e4851" />
        <circle cx="190" cy="215" r="3" fill="#3e4851" />

        {/* Active dot — North America */}
        <circle
          cx="235"
          cy="190"
          r="3.5"
          fill="#00b2ff"
          className="map-dot-active"
        />

        {/* South America */}
        <circle cx="285" cy="290" r="3" fill="#3e4851" />
        <circle cx="300" cy="315" r="3" fill="#3e4851" />
        <circle cx="310" cy="345" r="3" fill="#3e4851" />
        <circle cx="325" cy="370" r="3" fill="#3e4851" />
        <circle cx="295" cy="360" r="3" fill="#3e4851" />
        <circle cx="315" cy="400" r="3" fill="#3e4851" />

        {/* Europe */}
        <circle cx="475" cy="110" r="3" fill="#3e4851" />
        <circle cx="490" cy="125" r="3" fill="#3e4851" />
        <circle cx="510" cy="115" r="3" fill="#3e4851" />
        <circle cx="505" cy="135" r="3" fill="#3e4851" />
        <circle cx="525" cy="125" r="3" fill="#3e4851" />
        <circle cx="520" cy="145" r="3" fill="#3e4851" />
        <circle cx="540" cy="130" r="3" fill="#3e4851" />
        <circle cx="465" cy="140" r="3" fill="#3e4851" />
        <circle cx="485" cy="150" r="3" fill="#3e4851" />

        {/* Active dot — Europe */}
        <circle
          cx="530"
          cy="140"
          r="3.5"
          fill="#00b2ff"
          className="map-dot-active"
          style={{ animationDelay: "0.8s" }}
        />

        {/* Africa */}
        <circle cx="490" cy="220" r="3" fill="#3e4851" />
        <circle cx="510" cy="240" r="3" fill="#3e4851" />
        <circle cx="505" cy="265" r="3" fill="#3e4851" />
        <circle cx="520" cy="290" r="3" fill="#3e4851" />
        <circle cx="530" cy="315" r="3" fill="#3e4851" />
        <circle cx="515" cy="340" r="3" fill="#3e4851" />
        <circle cx="500" cy="360" r="3" fill="#3e4851" />
        <circle cx="535" cy="250" r="3" fill="#3e4851" />
        <circle cx="548" cy="275" r="3" fill="#3e4851" />

        {/* Asia */}
        <circle cx="600" cy="130" r="3" fill="#3e4851" />
        <circle cx="625" cy="145" r="3" fill="#3e4851" />
        <circle cx="655" cy="140" r="3" fill="#3e4851" />
        <circle cx="680" cy="155" r="3" fill="#3e4851" />
        <circle cx="705" cy="165" r="3" fill="#3e4851" />
        <circle cx="730" cy="175" r="3" fill="#3e4851" />
        <circle cx="755" cy="185" r="3" fill="#3e4851" />
        <circle cx="775" cy="200" r="3" fill="#3e4851" />
        <circle cx="790" cy="220" r="3" fill="#3e4851" />
        <circle cx="800" cy="245" r="3" fill="#3e4851" />
        <circle cx="660" cy="200" r="3" fill="#3e4851" />
        <circle cx="640" cy="215" r="3" fill="#3e4851" />
        <circle cx="720" cy="210" r="3" fill="#3e4851" />

        {/* Active dot — Asia (India) */}
        <circle
          cx="670"
          cy="210"
          r="3.5"
          fill="#00b2ff"
          className="map-dot-active"
          style={{ animationDelay: "1.4s" }}
        />

        {/* Southeast Asia */}
        <circle cx="750" cy="250" r="3" fill="#3e4851" />
        <circle cx="765" cy="270" r="3" fill="#3e4851" />
        <circle cx="780" cy="290" r="3" fill="#3e4851" />
        <circle cx="800" cy="280" r="3" fill="#3e4851" />

        {/* Australia */}
        <circle cx="820" cy="350" r="3" fill="#3e4851" />
        <circle cx="845" cy="365" r="3" fill="#3e4851" />
        <circle cx="865" cy="375" r="3" fill="#3e4851" />
        <circle cx="880" cy="390" r="3" fill="#3e4851" />
        <circle cx="855" cy="395" r="3" fill="#3e4851" />
        <circle cx="835" cy="385" r="3" fill="#3e4851" />

        {/* Connection arcs between active dots — dashed, subtle */}
        <path
          d="M235 190 Q 382 120 530 140"
          fill="none"
          stroke="#3e4851"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.5"
        />
        <path
          d="M530 140 Q 600 150 670 210"
          fill="none"
          stroke="#3e4851"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.5"
        />
      </svg>

      {/* ── Overlay label ────────────────────────────────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="font-code text-on-surface-variant bg-background/80 backdrop-blur-sm rounded border border-border px-4 py-2 text-sm tracking-wide">
          global reach · systems at scale
        </p>
      </div>
    </div>
  );
}
