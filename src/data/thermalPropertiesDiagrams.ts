function svgDataUri(body: string, width = 360, height = 220): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="background:#ffffff;font-family:Inter,Arial,sans-serif">${body}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DEFS = `
<defs>
  <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
  </marker>
  <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
  </marker>
  <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#2563eb" stroke-width="1.2"/>
  </pattern>
  <pattern id="hatchDark" width="5" height="5" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="5" stroke="#1e293b" stroke-width="1"/>
    <line x1="0" y1="0" x2="5" y2="0" stroke="#1e293b" stroke-width="1"/>
  </pattern>
  <pattern id="vertHatch" width="6" height="6" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#1e293b" stroke-width="1.1"/>
  </pattern>
</defs>
`;

export const THERMAL_PROPERTIES_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  4: {
    imageName: 'therm_q4_three_conductors.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="55" y="30" font-size="18" font-weight="700" fill="#1d4ed8">100°C</text>
      <text x="165" y="30" font-size="18" font-weight="700" fill="#1d4ed8">θ°C</text>
      <text x="292" y="30" font-size="18" font-weight="700" fill="#1d4ed8">0°C</text>
      <line x1="65" y1="36" x2="65" y2="188" stroke="#2563eb" stroke-width="2"/>
      <line x1="176" y1="36" x2="176" y2="188" stroke="#2563eb" stroke-width="2"/>
      <line x1="304" y1="36" x2="304" y2="188" stroke="#2563eb" stroke-width="2"/>
      <rect x="65" y="42" width="111" height="64" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="65" y="114" width="111" height="64" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="176" y="42" width="128" height="136" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="86" y="80" font-size="18" font-weight="700" fill="#1d4ed8">1.</text>
      <text x="128" y="82" font-size="20" font-weight="700" fill="#1d4ed8">k₁</text>
      <text x="86" y="152" font-size="18" font-weight="700" fill="#1d4ed8">2.</text>
      <text x="128" y="154" font-size="20" font-weight="700" fill="#1d4ed8">k₂</text>
      <text x="188" y="72" font-size="18" font-weight="700" fill="#1d4ed8">3.</text>
      <text x="238" y="128" font-size="22" font-weight="700" fill="#1d4ed8">k₃</text>`,
      360,
      205
    ),
  },
  11: {
    imageName: 'therm_q11_compound_plate.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="148" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">4.0 cm</text>
      <text x="242" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">2.5 cm</text>
      <line x1="92" y1="24" x2="115" y2="24" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)"/>
      <line x1="178" y1="24" x2="200" y2="24" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrBlue)"/>
      <line x1="200" y1="24" x2="215" y2="24" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)"/>
      <line x1="270" y1="24" x2="282" y2="24" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrBlue)"/>
      <rect x="92" y="42" width="108" height="90" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <rect x="200" y="42" width="82" height="90" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <rect x="104" y="50" width="22" height="22" fill="#ffffff"/>
      <text x="115" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">A</text>
      <rect x="140" y="76" width="22" height="24" fill="#ffffff"/>
      <text x="151" y="94" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">K</text>
      <rect x="216" y="76" width="32" height="24" fill="#ffffff"/>
      <text x="232" y="94" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">2K</text>
      <rect x="256" y="50" width="20" height="22" fill="#ffffff"/>
      <text x="266" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">B</text>
      <text x="52" y="96" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">100°C</text>
      <text x="316" y="96" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">0°C</text>`,
      365,
      155
    ),
  },
  13: {
    imageName: 'therm_q13_t_rod.svg',
    image: svgDataUri(
      `${DEFS}
      <path d="M 60 44 L 280 44 L 280 62 L 178 62 L 178 164 L 162 164 L 162 62 L 60 62 Z" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <text x="60" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">A</text>
      <text x="60" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">200°C</text>
      <text x="280" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">B</text>
      <text x="280" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">100°C</text>
      <text x="190" y="82" font-size="14" font-weight="700" fill="#1d4ed8">C</text>
      <text x="190" y="168" font-size="14" font-weight="700" fill="#1d4ed8">D</text>
      <text x="148" y="182" text-anchor="end" font-size="14" font-weight="700" fill="#1d4ed8">125°C</text>`,
      340,
      200
    ),
  },
  19: {
    imageName: 'therm_q19_temp_vs_heat_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="16" y="24" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <text x="48" y="18" font-size="11" font-weight="600" fill="#1d4ed8">T (°C)</text>
      <line x1="65" y1="22" x2="65" y2="112" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="65" y1="112" x2="175" y2="112" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="58" y="45" text-anchor="end" font-size="10" fill="#1d4ed8">100</text>
      <line x1="62" y1="42" x2="68" y2="42" stroke="#2563eb" stroke-width="1.2"/>
      <text x="58" y="92" text-anchor="end" font-size="10" fill="#1d4ed8">0</text>
      <line x1="62" y1="88" x2="68" y2="88" stroke="#2563eb" stroke-width="1.2"/>
      <polyline points="65,112 82,88 106,88 122,56 146,56 164,26" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="155" y="124" font-size="10" fill="#1d4ed8">Heat</text>

      <!-- (B) -->
      <text x="196" y="24" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <text x="228" y="18" font-size="11" font-weight="600" fill="#1d4ed8">T (°C)</text>
      <line x1="245" y1="22" x2="245" y2="112" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="245" y1="112" x2="355" y2="112" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="238" y="34" text-anchor="end" font-size="10" fill="#1d4ed8">120</text>
      <text x="238" y="76" text-anchor="end" font-size="10" fill="#1d4ed8">100</text>
      <text x="238" y="114" text-anchor="end" font-size="10" fill="#1d4ed8">-20</text>
      <polyline points="245,112 262,72 292,72 308,42 332,42 346,28" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="335" y="124" font-size="10" fill="#1d4ed8">Heat</text>

      <!-- (C) -->
      <text x="16" y="150" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <text x="48" y="144" font-size="11" font-weight="600" fill="#1d4ed8">T (°C)</text>
      <line x1="65" y1="148" x2="65" y2="246" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="65" y1="224" x2="175" y2="224" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="58" y="176" text-anchor="end" font-size="10" fill="#1d4ed8">100</text>
      <line x1="62" y1="173" x2="68" y2="173" stroke="#2563eb" stroke-width="1.2"/>
      <text x="58" y="227" text-anchor="end" font-size="10" fill="#1d4ed8">0</text>
      <polyline points="65,240 74,224 98,224 118,173 142,173 158,154" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="155" y="238" font-size="10" fill="#1d4ed8">Heat</text>

      <!-- (D) -->
      <text x="196" y="150" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <text x="228" y="144" font-size="11" font-weight="600" fill="#1d4ed8">T (°C)</text>
      <line x1="245" y1="148" x2="245" y2="240" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="245" y1="224" x2="355" y2="224" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="238" y="176" text-anchor="end" font-size="10" fill="#1d4ed8">100</text>
      <text x="238" y="227" text-anchor="end" font-size="10" fill="#1d4ed8">0</text>
      <line x1="245" y1="224" x2="345" y2="162" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="335" y="238" font-size="10" fill="#1d4ed8">Heat</text>`,
      375,
      258
    ),
  },
  21: {
    imageName: 'therm_q21_bridge_rods.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="36" y1="106" x2="112" y2="106" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="112,106 184,36 256,106 184,176" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="256" y1="106" x2="332" y2="106" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="36" cy="106" r="3.5" fill="#1d4ed8"/>
      <circle cx="112" cy="106" r="3.5" fill="#1d4ed8"/>
      <circle cx="184" cy="36" r="3.5" fill="#1d4ed8"/>
      <circle cx="184" cy="176" r="3.5" fill="#1d4ed8"/>
      <circle cx="256" cy="106" r="3.5" fill="#1d4ed8"/>
      <circle cx="332" cy="106" r="3.5" fill="#1d4ed8"/>
      <text x="36" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">A</text>
      <text x="108" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">B</text>
      <text x="184" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">C</text>
      <text x="184" y="196" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">D</text>
      <text x="260" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">E</text>
      <text x="332" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">F</text>
      <text x="74" y="96" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">x</text>
      <text x="140" y="64" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>
      <text x="228" y="64" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>
      <text x="140" y="152" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">x</text>
      <text x="228" y="152" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">x</text>
      <text x="294" y="96" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">y</text>`,
      368,
      208
    ),
  },
  30: {
    imageName: 'therm_q30_celsius_fahrenheit_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="90" y1="16" x2="90" y2="112" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="36" y1="68" x2="152" y2="68" stroke="#2563eb" stroke-width="1.3"/>
      <text x="95" y="24" font-size="11" font-weight="700" fill="#1d4ed8">C</text>
      <text x="144" y="64" font-size="11" font-weight="700" fill="#1d4ed8">F</text>
      <text x="94" y="81" font-size="10" fill="#1d4ed8">(0, 0)</text>
      <line x1="48" y1="98" x2="138" y2="18" stroke="#1d4ed8" stroke-width="1.7"/>

      <!-- (B) -->
      <text x="190" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="266" y1="16" x2="266" y2="112" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="212" y1="68" x2="328" y2="68" stroke="#2563eb" stroke-width="1.3"/>
      <text x="271" y="24" font-size="11" font-weight="700" fill="#1d4ed8">C</text>
      <text x="320" y="64" font-size="11" font-weight="700" fill="#1d4ed8">F</text>
      <text x="270" y="81" font-size="10" fill="#1d4ed8">(0, 0)</text>
      <line x1="230" y1="22" x2="318" y2="100" stroke="#1d4ed8" stroke-width="1.7"/>

      <!-- (C) -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="90" y1="132" x2="90" y2="228" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="36" y1="184" x2="152" y2="184" stroke="#2563eb" stroke-width="1.3"/>
      <text x="95" y="140" font-size="11" font-weight="700" fill="#1d4ed8">C</text>
      <text x="144" y="180" font-size="11" font-weight="700" fill="#1d4ed8">F</text>
      <text x="64" y="197" font-size="10" fill="#1d4ed8">(0, 0)</text>
      <line x1="48" y1="146" x2="132" y2="220" stroke="#1d4ed8" stroke-width="1.7"/>

      <!-- (D) -->
      <text x="190" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="266" y1="132" x2="266" y2="228" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="212" y1="184" x2="328" y2="184" stroke="#2563eb" stroke-width="1.3"/>
      <text x="271" y="140" font-size="11" font-weight="700" fill="#1d4ed8">C</text>
      <text x="320" y="180" font-size="11" font-weight="700" fill="#1d4ed8">F</text>
      <text x="240" y="197" font-size="10" fill="#1d4ed8">(0, 0)</text>
      <line x1="242" y1="224" x2="324" y2="144" stroke="#1d4ed8" stroke-width="1.7"/>`,
      355,
      242
    ),
  },
  36: {
    imageName: 'therm_q36_ice_to_steam_curves.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="20" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="56" y1="14" x2="56" y2="100" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="56" y1="100" x2="165" y2="100" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="48" y="60" text-anchor="middle" transform="rotate(-90 48 60)" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <text x="110" y="113" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Heat supplied →</text>
      <polyline points="56,94 68,74 96,74 126,38 158,38" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (B) -->
      <text x="192" y="20" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="234" y1="14" x2="234" y2="100" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="234" y1="100" x2="343" y2="100" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="226" y="60" text-anchor="middle" transform="rotate(-90 226 60)" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <text x="288" y="113" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Heat supplied →</text>
      <polyline points="234,94 248,74 268,74 294,44 316,44 336,24" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (C) -->
      <text x="14" y="140" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="56" y1="134" x2="56" y2="220" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="56" y1="220" x2="165" y2="220" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="48" y="180" text-anchor="middle" transform="rotate(-90 48 180)" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <text x="110" y="233" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Heat supplied →</text>
      <polyline points="56,216 68,186 98,186 112,158 138,158 150,138" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="192" y="140" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="234" y1="134" x2="234" y2="220" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="234" y1="220" x2="343" y2="220" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="226" y="180" text-anchor="middle" transform="rotate(-90 226 180)" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <text x="288" y="233" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Heat supplied →</text>
      <polyline points="234,218 272,218 286,184 316,184 338,150" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>`,
      365,
      246
    ),
  },
  39: {
    imageName: 'therm_q39_scales_p_and_q.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="90" y1="22" x2="90" y2="175" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="90" y1="155" x2="290" y2="155" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="90" y1="125" x2="245" y2="30" stroke="#2563eb" stroke-width="2"/>
      <line x1="90" y1="125" x2="245" y2="125" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="245" y1="30" x2="245" y2="125" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="90" y1="30" x2="245" y2="30" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <text x="82" y="34" text-anchor="end" font-size="13" font-weight="700" fill="#1d4ed8">180</text>
      <text x="252" y="84" font-size="13" font-weight="700" fill="#1d4ed8">Δt_P = 150°</text>
      <text x="168" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">Δt_Q = 100°</text>
      <text x="64" y="96" text-anchor="middle" transform="rotate(-90 64 96)" font-size="12" font-weight="600" fill="#1d4ed8">Temperature (°P)</text>
      <text x="190" y="176" text-anchor="middle" font-size="12" font-weight="600" fill="#1d4ed8">Temperature (°Q)</text>`,
      340,
      195
    ),
  },
  40: {
    imageName: 'therm_q40_furnace_steel_copper_ice.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="26" y="42" width="310" height="90" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="26" y="42" width="76" height="90" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="64" y="82" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">Furnace</text>
      <text x="64" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">450°C</text>

      <rect x="102" y="56" width="68" height="44" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="136" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">Steel</text>

      <rect x="170" y="68" width="84" height="22" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="212" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Copper</text>

      <rect x="254" y="42" width="82" height="90" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="295" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">Ice box</text>
      <text x="295" y="102" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">0°C</text>

      <text x="170" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#1d4ed8">T</text>
      <line x1="170" y1="38" x2="170" y2="56" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>

      <line x1="160" y1="142" x2="160" y2="112" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrBlue)"/>
      <text x="180" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Insulating</text>
      <text x="180" y="174" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">material</text>`,
      362,
      190
    ),
  },
  49: {
    imageName: 'therm_q49_metallic_blocks.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="48" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">100°C</text>
      <text x="202" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">80°C</text>
      <text x="322" y="84" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">0°C</text>
      <rect x="84" y="48" width="118" height="60" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <rect x="202" y="48" width="90" height="60" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <rect x="130" y="64" width="28" height="26" fill="#ffffff"/>
      <text x="144" y="83" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">M₁</text>
      <rect x="234" y="64" width="28" height="26" fill="#ffffff"/>
      <text x="248" y="83" text-anchor="middle" font-size="17" font-weight="700" fill="#1d4ed8">M₂</text>
      <line x1="84" y1="126" x2="202" y2="126" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="122" y="116" width="44" height="18" fill="#ffffff"/>
      <text x="144" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">16 cm</text>
      <line x1="202" y1="126" x2="292" y2="126" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="228" y="116" width="38" height="18" fill="#ffffff"/>
      <text x="247" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">8 cm</text>`,
      360,
      152
    ),
  },
  53: {
    imageName: 'therm_q53_temp_vs_time_ab.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Grid -->
      <g stroke="#cbd5e1" stroke-width="1">
        <line x1="88" y1="30" x2="88" y2="160"/>
        <line x1="116" y1="30" x2="116" y2="160"/>
        <line x1="144" y1="30" x2="144" y2="160"/>
        <line x1="172" y1="30" x2="172" y2="160"/>
        <line x1="200" y1="30" x2="200" y2="160"/>
        <line x1="228" y1="30" x2="228" y2="160"/>
        <line x1="256" y1="30" x2="256" y2="160"/>
        <line x1="284" y1="30" x2="284" y2="160"/>
        <line x1="60" y1="36" x2="300" y2="36"/>
        <line x1="60" y1="60" x2="300" y2="60"/>
        <line x1="60" y1="84" x2="300" y2="84"/>
        <line x1="60" y1="108" x2="300" y2="108"/>
        <line x1="60" y1="132" x2="300" y2="132"/>
      </g>
      <line x1="60" y1="16" x2="60" y2="168" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="48" y1="160" x2="318" y2="160" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="36" y="54" text-anchor="middle" transform="rotate(-90 36 54)" font-size="11" font-weight="600" fill="#0f172a">Temp T(°C)</text>
      <text x="54" y="40" text-anchor="end" font-size="10" fill="#0f172a">150</text>
      <text x="54" y="64" text-anchor="end" font-size="10" fill="#0f172a">120</text>
      <text x="54" y="88" text-anchor="end" font-size="10" fill="#0f172a">90</text>
      <text x="54" y="112" text-anchor="end" font-size="10" fill="#0f172a">60</text>
      <text x="54" y="136" text-anchor="end" font-size="10" fill="#0f172a">30</text>
      <text x="88" y="174" text-anchor="middle" font-size="10" fill="#0f172a">1</text>
      <text x="116" y="174" text-anchor="middle" font-size="10" fill="#0f172a">2</text>
      <text x="144" y="174" text-anchor="middle" font-size="10" fill="#0f172a">3</text>
      <text x="172" y="174" text-anchor="middle" font-size="10" fill="#0f172a">4</text>
      <text x="200" y="174" text-anchor="middle" font-size="10" fill="#0f172a">5</text>
      <text x="228" y="174" text-anchor="middle" font-size="10" fill="#0f172a">6</text>
      <text x="256" y="174" text-anchor="middle" font-size="10" fill="#0f172a">7</text>
      <text x="284" y="174" text-anchor="middle" font-size="10" fill="#0f172a">8</text>
      <text x="302" y="182" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Time t(s)</text>
      <polyline points="60,160 144,60 288,60" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="150" y="54" font-size="12" font-weight="700" fill="#0f172a">A</text>
      <polyline points="60,160 228,84 288,84" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="234" y="78" font-size="12" font-weight="700" fill="#0f172a">B</text>`,
      340,
      195
    ),
  },
  55: {
    imageName: 'therm_q55_bimetallic_strip.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="86" y="114" width="128" height="22" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="122" y="34" width="28" height="80" fill="#eff6ff" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="150" y="34" width="28" height="80" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="136" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">A</text>
      <text x="164" y="78" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">B</text>`,
      300,
      160
    ),
  },
  56: {
    imageName: 'therm_q56_insulating_sheets.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="70" y="42" width="168" height="44" fill="url(#vertHatch)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="70" y="86" width="168" height="44" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="134" y="52" width="38" height="24" fill="#ffffff"/>
      <text x="153" y="69" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">R₂</text>
      <rect x="134" y="96" width="38" height="24" fill="#ffffff"/>
      <text x="153" y="113" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">R₁</text>
      <text x="250" y="48" font-size="16" font-weight="700" fill="#0f172a">θ₂</text>
      <text x="250" y="92" font-size="16" font-weight="700" fill="#0f172a">θ</text>
      <text x="250" y="136" font-size="16" font-weight="700" fill="#0f172a">θ₁</text>`,
      310,
      165
    ),
  },
  58: {
    imageName: 'therm_q58_three_series_rods.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="62" y1="30" x2="62" y2="122" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="306" y1="30" x2="306" y2="122" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="62" y="54" width="80" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="142" y="54" width="82" height="36" fill="url(#hatchDark)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="224" y="54" width="82" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <text x="102" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">K₁</text>
      <text x="183" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">K₂</text>
      <text x="265" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">K₃</text>
      <text x="54" y="78" text-anchor="end" font-size="15" font-weight="700" fill="#0f172a">100°C</text>
      <text x="314" y="78" text-anchor="start" font-size="15" font-weight="700" fill="#0f172a">0°C</text>
      <text x="142" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">70°C</text>
      <text x="224" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">20°C</text>`,
      360,
      142
    ),
  },
  67: {
    imageName: 'therm_q67_composite_slab.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="122" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">d</text>
      <text x="218" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">3d</text>
      <rect x="92" y="56" width="60" height="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <rect x="152" y="56" width="132" height="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="64" y="98" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">θ₂</text>
      <text x="122" y="100" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">3K</text>
      <text x="218" y="100" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">K</text>
      <text x="308" y="98" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">θ₁</text>`,
      360,
      152
    ),
  },
  68: {
    imageName: 'therm_q68_cooling_beakers.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="56" y1="16" x2="56" y2="106" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="48" y1="98" x2="162" y2="98" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="50" y="28" text-anchor="end" font-size="10" fill="#0f172a">60°C</text>
      <text x="48" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <path d="M 56 26 Q 92 64 152 72" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <path d="M 56 26 Q 78 78 152 90" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="114" y="54" font-size="11" font-weight="700" fill="#0f172a">A</text>
      <text x="88" y="82" font-size="11" font-weight="700" fill="#0f172a">B</text>
      <text x="150" y="112" font-size="10" fill="#0f172a">t →</text>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="234" y1="16" x2="234" y2="106" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="226" y1="98" x2="340" y2="98" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="228" y="28" text-anchor="end" font-size="10" fill="#0f172a">60°C</text>
      <text x="226" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <path d="M 234 26 Q 270 64 330 72" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <path d="M 234 26 Q 256 78 330 90" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="292" y="54" font-size="11" font-weight="700" fill="#0f172a">B</text>
      <text x="266" y="82" font-size="11" font-weight="700" fill="#0f172a">A</text>
      <text x="328" y="112" font-size="10" fill="#0f172a">t →</text>

      <!-- (C) -->
      <text x="14" y="140" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="56" y1="134" x2="56" y2="224" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="48" y1="216" x2="162" y2="216" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="50" y="146" text-anchor="end" font-size="10" fill="#0f172a">60°C</text>
      <text x="48" y="168" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <path d="M 56 144 Q 90 192 146 208" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <path d="M 56 144 Q 64 202 82 212" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="108" y="178" font-size="11" font-weight="700" fill="#0f172a">A</text>
      <text x="64" y="204" font-size="11" font-weight="700" fill="#0f172a">B</text>
      <text x="150" y="230" font-size="10" fill="#0f172a">t →</text>

      <!-- (D) -->
      <text x="192" y="140" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="234" y1="134" x2="234" y2="224" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="226" y1="216" x2="340" y2="216" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="228" y="146" text-anchor="end" font-size="10" fill="#0f172a">60°C</text>
      <text x="226" y="168" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <path d="M 234 144 Q 268 182 328 190" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="275" y="166" font-size="11" font-weight="700" fill="#0f172a">A and B</text>
      <text x="328" y="230" font-size="10" fill="#0f172a">t →</text>`,
      365,
      244
    ),
  },
  78: {
    imageName: 'therm_q78_bent_rod_ab.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="40" y="88" width="280" height="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <path d="M 122 88 L 122 36 L 246 36 L 246 88" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 134 88 L 134 48 L 234 48 L 234 88" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="26" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">A</text>
      <text x="334" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">B</text>
      <text x="128" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">P</text>
      <text x="240" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Q</text>
      <text x="184" y="116" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">L</text>
      <line x1="140" y1="111" x2="174" y2="111" stroke="#2563eb" stroke-width="1.2" marker-start="url(#arrBlue)"/>
      <line x1="194" y1="111" x2="228" y2="111" stroke="#2563eb" stroke-width="1.2" marker-end="url(#arrBlue)"/>
      <text x="102" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">L/4</text>
      <text x="82" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">L/2</text>`,
      360,
      150
    ),
  },
  94: {
    imageName: 'therm_q94_steady_state_temp_profile.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="16" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="68" y1="20" x2="68" y2="114" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="56" y1="102" x2="162" y2="102" stroke="#0f172a" stroke-width="1.5"/>
      <text x="54" y="34" font-size="12" font-weight="700" fill="#0f172a">θ</text>
      <text x="164" y="106" font-size="12" font-weight="700" fill="#0f172a">x</text>
      <line x1="68" y1="30" x2="146" y2="96" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="244" y1="20" x2="244" y2="114" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="232" y1="102" x2="338" y2="102" stroke="#0f172a" stroke-width="1.5"/>
      <text x="230" y="34" font-size="12" font-weight="700" fill="#0f172a">θ</text>
      <text x="340" y="106" font-size="12" font-weight="700" fill="#0f172a">x</text>
      <path d="M 244 28 Q 252 86 322 92" fill="none" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (C) -->
      <text x="16" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="68" y1="140" x2="68" y2="234" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="56" y1="222" x2="162" y2="222" stroke="#0f172a" stroke-width="1.5"/>
      <text x="54" y="154" font-size="12" font-weight="700" fill="#0f172a">θ</text>
      <text x="164" y="226" font-size="12" font-weight="700" fill="#0f172a">x</text>
      <path d="M 68 152 Q 134 156 142 214" fill="none" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="192" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="244" y1="140" x2="244" y2="234" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="232" y1="222" x2="338" y2="222" stroke="#0f172a" stroke-width="1.5"/>
      <text x="230" y="154" font-size="12" font-weight="700" fill="#0f172a">θ</text>
      <text x="340" y="226" font-size="12" font-weight="700" fill="#0f172a">x</text>
      <path d="M 244 176 Q 282 146 318 220" fill="none" stroke="#0f172a" stroke-width="1.8"/>`,
      365,
      248
    ),
  },
  95: {
    imageName: 'therm_q95_composite_rod_interface.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="46" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">T₁</text>
      <text x="84" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">L₁</text>
      <text x="218" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">L₂</text>
      <text x="302" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">T₂</text>
      <rect x="44" y="48" width="84" height="62" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <rect x="128" y="48" width="176" height="62" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <text x="86" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">K₁</text>
      <text x="216" y="132" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">K₂</text>`,
      345,
      152
    ),
  },
  97: {
    imageName: 'therm_q97_concentric_spheres.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="150" cy="95" r="72" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <circle cx="150" cy="95" r="36" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <line x1="150" y1="95" x2="150" y2="59" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="150" y1="95" x2="104" y2="148" stroke="#0f172a" stroke-width="1.6"/>
      <text x="155" y="76" font-size="14" font-weight="700" fill="#0f172a">r₁</text>
      <text x="122" y="142" font-size="14" font-weight="700" fill="#0f172a">r₂</text>
      <text x="164" y="102" font-size="14" font-weight="700" fill="#0f172a">T₁</text>
      <text x="174" y="142" font-size="14" font-weight="700" fill="#0f172a">T₂</text>`,
      300,
      190
    ),
  },
  99: {
    imageName: 'therm_q99_composite_slab_x_4x.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="112" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">x</text>
      <line x1="88" y1="27" x2="102" y2="27" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="122" y1="27" x2="136" y2="27" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="210" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">4x</text>
      <line x1="136" y1="27" x2="190" y2="27" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="230" y1="27" x2="284" y2="27" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <rect x="88" y="44" width="48" height="104" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="136" y="44" width="148" height="104" fill="url(#vertHatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="103" y="84" width="18" height="22" fill="#ffffff"/>
      <text x="112" y="101" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">K</text>
      <rect x="196" y="84" width="28" height="22" fill="#ffffff"/>
      <text x="210" y="101" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">2K</text>
      <text x="72" y="102" text-anchor="end" font-size="15" font-weight="700" fill="#0f172a">T₂</text>
      <text x="294" y="102" text-anchor="start" font-size="15" font-weight="700" fill="#0f172a">T₁</text>`,
      340,
      165
    ),
  },
  107: {
    imageName: 'therm_q107_newtons_cooling_graph.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="20" x2="88" y2="176" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="68" y1="164" x2="310" y2="164" stroke="#2563eb" stroke-width="1.6"/>
      <path d="M 88 38 Q 140 120 264 148" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="88" y1="86" x2="132" y2="86" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,4"/>
      <line x1="132" y1="86" x2="132" y2="164" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,4"/>
      <line x1="88" y1="128" x2="196" y2="128" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,4"/>
      <line x1="196" y1="128" x2="196" y2="164" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,4"/>
      <text x="34" y="34" font-size="15" font-weight="700" fill="#1d4ed8">ΔT(°C)</text>
      <text x="80" y="42" text-anchor="end" font-size="15" font-weight="700" fill="#1d4ed8">60</text>
      <text x="80" y="90" text-anchor="end" font-size="15" font-weight="700" fill="#1d4ed8">40</text>
      <text x="80" y="132" text-anchor="end" font-size="15" font-weight="700" fill="#1d4ed8">20</text>
      <text x="78" y="182" text-anchor="end" font-size="15" font-weight="700" fill="#1d4ed8">0</text>
      <text x="132" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">6</text>
      <text x="196" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#1d4ed8">t₂</text>
      <text x="275" y="198" text-anchor="middle" font-size="14" font-weight="600" fill="#1d4ed8">Time (minute)</text>`,
      350,
      212
    ),
  },
  118: {
    imageName: 'therm_q118_metal_cooling_curves.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="60" y1="18" x2="60" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="48" y1="102" x2="164" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="60" y1="68" x2="112" y2="68" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="94" y1="22" x2="146" y2="102" stroke="#0f172a" stroke-width="1.7"/>
      <text x="48" y="34" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <text x="48" y="106" font-size="11" fill="#0f172a">0</text>
      <text x="136" y="114" font-size="10" fill="#0f172a">t →</text>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="238" y1="18" x2="238" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="226" y1="102" x2="342" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="238" y1="74" x2="334" y2="74" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="266" y1="26" x2="306" y2="74" stroke="#0f172a" stroke-width="1.7"/>
      <text x="226" y="34" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <text x="232" y="76" text-anchor="end" font-size="11" fill="#0f172a">θ₀</text>
      <text x="232" y="108" text-anchor="end" font-size="10" fill="#0f172a">0</text>
      <text x="314" y="114" font-size="10" fill="#0f172a">t →</text>

      <!-- (C) -->
      <text x="14" y="140" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="60" y1="136" x2="60" y2="230" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="48" y1="220" x2="164" y2="220" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="60" y1="194" x2="152" y2="194" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 60 150 Q 82 190 144 193" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="48" y="152" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <text x="54" y="196" text-anchor="end" font-size="11" fill="#0f172a">θ₀</text>
      <text x="54" y="226" text-anchor="end" font-size="10" fill="#0f172a">0</text>
      <text x="136" y="232" font-size="10" fill="#0f172a">t →</text>

      <!-- (D) -->
      <text x="192" y="140" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="238" y1="136" x2="238" y2="230" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="226" y1="220" x2="342" y2="220" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="238" y1="194" x2="334" y2="194" stroke="#0f172a" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 248 144 Q 294 146 300 194" fill="none" stroke="#0f172a" stroke-width="1.7"/>
      <text x="226" y="152" font-size="11" font-weight="700" fill="#0f172a">T</text>
      <text x="232" y="196" text-anchor="end" font-size="11" fill="#0f172a">θ₀</text>
      <text x="232" y="226" text-anchor="end" font-size="10" fill="#0f172a">0</text>
      <text x="314" y="232" font-size="10" fill="#0f172a">t →</text>`,
      365,
      244
    ),
  },
  119: {
    imageName: 'therm_q119_log_cooling_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="66" y1="16" x2="66" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="56" y1="102" x2="162" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <text x="58" y="64" text-anchor="middle" transform="rotate(-90 58 64)" font-size="9.5" fill="#0f172a">logₑ(θ - θ₀)</text>
      <line x1="66" y1="30" x2="148" y2="106" stroke="#0f172a" stroke-width="1.8"/>
      <text x="114" y="114" font-size="10" fill="#0f172a">→ t</text>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="244" y1="16" x2="244" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="234" y1="102" x2="340" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <text x="236" y="64" text-anchor="middle" transform="rotate(-90 236 64)" font-size="9.5" fill="#0f172a">logₑ(θ - θ₀)</text>
      <path d="M 244 26 Q 308 30 330 106" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="292" y="114" font-size="10" fill="#0f172a">→ t</text>

      <!-- (C) -->
      <text x="14" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="66" y1="136" x2="66" y2="232" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="56" y1="222" x2="162" y2="222" stroke="#0f172a" stroke-width="1.4"/>
      <text x="58" y="184" text-anchor="middle" transform="rotate(-90 58 184)" font-size="9.5" fill="#0f172a">logₑ(θ - θ₀)</text>
      <path d="M 66 144 C 110 144, 108 214, 154 214" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="114" y="234" font-size="10" fill="#0f172a">→ t</text>

      <!-- (D) -->
      <text x="192" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="244" y1="136" x2="244" y2="232" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="234" y1="222" x2="340" y2="222" stroke="#0f172a" stroke-width="1.4"/>
      <text x="236" y="184" text-anchor="middle" transform="rotate(-90 236 184)" font-size="9.5" fill="#0f172a">logₑ(θ - θ₀)</text>
      <path d="M 244 146 Q 252 210 330 214" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="292" y="234" font-size="10" fill="#0f172a">→ t</text>`,
      365,
      246
    ),
  },
};
