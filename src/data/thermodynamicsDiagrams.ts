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
  <pattern id="wallHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#475569" stroke-width="1.2"/>
  </pattern>
</defs>
`;

const Q124_LINE_SVG = svgDataUri(
  `${DEFS}
  <line x1="78" y1="22" x2="78" y2="176" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
  <line x1="78" y1="176" x2="306" y2="176" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <text x="64" y="34" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">P</text>
  <text x="310" y="182" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">V</text>
  <line x1="78" y1="54" x2="152" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="78" y1="115" x2="236" y2="115" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="152" y1="54" x2="152" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="236" y1="115" x2="236" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="152" y1="54" x2="236" y2="115" stroke="#2563eb" stroke-width="2.2"/>
  <polygon points="196,86 187,86 192,79" fill="#2563eb"/>
  <circle cx="152" cy="54" r="3.5" fill="#0f172a"/>
  <circle cx="236" cy="115" r="3.5" fill="#0f172a"/>
  <text x="42" y="59" font-size="13" font-weight="600" fill="#1d4ed8">2P₀</text>
  <text x="50" y="120" font-size="13" font-weight="600" fill="#1d4ed8">P₀</text>
  <text x="145" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₀</text>
  <text x="225" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2V₀</text>
  <text x="150" y="44" font-size="13" font-weight="700" fill="#0f172a">A</text>
  <text x="244" y="118" font-size="13" font-weight="700" fill="#0f172a">B</text>`,
  340,
  210
);

const Q146_PT_RECT_SVG = svgDataUri(
  `${DEFS}
  <line x1="78" y1="22" x2="78" y2="180" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
  <line x1="60" y1="166" x2="318" y2="166" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
  <text x="322" y="172" font-size="15" font-weight="600" fill="#0f172a">T</text>
  <text x="18" y="114" font-size="14" font-weight="600" fill="#0f172a">P(Pa)</text>
  <rect x="94" y="48" width="186" height="104" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="70" y1="48" x2="94" y2="48" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="70" y1="152" x2="94" y2="152" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="94" y1="152" x2="94" y2="176" stroke="#0f172a" stroke-width="1.4"/>
  <line x1="280" y1="152" x2="280" y2="176" stroke="#0f172a" stroke-width="1.4"/>
  <polyline points="178,42 188,48 178,54" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="274,94 280,104 286,94" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="194,146 184,152 194,158" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <polyline points="88,108 94,98 100,108" fill="none" stroke="#0f172a" stroke-width="1.6"/>
  <text x="14" y="53" font-size="13" font-weight="600" fill="#0f172a">2×10⁵</text>
  <text x="14" y="156" font-size="13" font-weight="600" fill="#0f172a">1×10⁵</text>
  <text x="88" y="196" font-size="13" font-weight="600" fill="#0f172a">300K</text>
  <text x="262" y="196" font-size="13" font-weight="600" fill="#0f172a">500K</text>
  <text x="96" y="41" font-size="13" font-weight="700" fill="#0f172a">A</text>
  <text x="272" y="41" font-size="13" font-weight="700" fill="#0f172a">B</text>
  <text x="266" y="146" font-size="13" font-weight="700" fill="#0f172a">C</text>
  <text x="98" y="146" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
  348,
  210
);

export const THERMODYNAMICS_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  8: {
    imageName: 'thermo_q08_parabolic_pv_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="310" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="14" y="64" font-size="16" font-weight="600" fill="#1d4ed8">p(N/m²)</text>
      <text x="270" y="202" font-size="16" font-weight="600" fill="#1d4ed8">V (m³)</text>
      <line x1="126" y1="54" x2="262" y2="54" stroke="#2563eb" stroke-width="1.8"/>
      <polyline points="198,48 188,54 198,60" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <path d="M 126 54 Q 194 302 262 54" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <polyline points="154,142 162,150 151,152" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="234,146 244,136 245,149" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="126" y1="54" x2="126" y2="178" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
      <line x1="262" y1="54" x2="262" y2="178" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
      <text x="120" y="45" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">A</text>
      <text x="190" y="162" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">B</text>
      <text x="260" y="45" font-size="14" font-style="italic" font-weight="700" fill="#1d4ed8">C</text>
      <text x="122" y="198" font-size="14" font-weight="600" fill="#1d4ed8">1</text>
      <text x="258" y="198" font-size="14" font-weight="600" fill="#1d4ed8">3</text>`,
      340,
      214
    ),
  },
  9: {
    imageName: 'thermo_q09_pv_curve_p1_p2.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="64" y1="22" x2="64" y2="180" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="64" y1="180" x2="312" y2="180" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="48" y="18" font-size="12" font-weight="600" fill="#1d4ed8">P (Pa)</text>
      <text x="316" y="185" font-size="12" font-weight="600" fill="#1d4ed8">V (m³)</text>
      <path d="M 104 68 C 122 104, 174 134, 264 146" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="154,116 146,110 156,106" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="64" y1="68" x2="104" y2="68" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="64" y1="146" x2="264" y2="146" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="104" y1="68" x2="104" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="264" y1="146" x2="264" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="38" y="72" font-size="12" font-weight="600" fill="#1d4ed8">P₂</text>
      <text x="38" y="150" font-size="12" font-weight="600" fill="#1d4ed8">P₁</text>
      <text x="100" y="196" font-size="12" font-weight="600" fill="#1d4ed8">1</text>
      <text x="140" y="196" font-size="12" font-weight="600" fill="#1d4ed8">2</text>
      <text x="180" y="196" font-size="12" font-weight="600" fill="#1d4ed8">3</text>
      <text x="220" y="196" font-size="12" font-weight="600" fill="#1d4ed8">4</text>
      <text x="260" y="196" font-size="12" font-weight="600" fill="#1d4ed8">5</text>`,
      360,
      208
    ),
  },
  20: {
    imageName: 'thermo_q20_piston_spring_cylinder.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Left cylinder (height L0) -->
      <rect x="64" y="24" width="96" height="172" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="64" y="122" width="96" height="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
      <path d="M 112 24 L 112 40 L 104 46 L 120 54 L 104 62 L 120 70 L 104 78 L 120 86 L 104 94 L 120 102 L 112 108 L 112 122" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="42" y1="127" x2="42" y2="196" stroke="#1d4ed8" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <text x="16" y="166" font-size="14" font-weight="700" fill="#1d4ed8">L₀</text>
      <!-- Right cylinder (height L1) -->
      <rect x="200" y="24" width="96" height="172" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="200" y="96" width="96" height="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
      <path d="M 248 24 L 248 34 L 240 39 L 256 45 L 240 51 L 256 57 L 240 63 L 256 69 L 240 75 L 256 81 L 248 86 L 248 96" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="316" y1="101" x2="316" y2="196" stroke="#1d4ed8" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <text x="324" y="154" font-size="14" font-weight="700" fill="#1d4ed8">L₁</text>`,
      360,
      210
    ),
  },
  24: {
    imageName: 'thermo_q24_adiabatic_isothermal_curves.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="180" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="68" y1="180" x2="310" y2="180" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="48" y="110" text-anchor="middle" transform="rotate(-90 48 110)" font-size="14" font-weight="600" fill="#1d4ed8">Pressure</text>
      <text x="276" y="200" font-size="14" font-weight="600" fill="#1d4ed8">Volume</text>
      <path d="M 102 48 C 148 96, 206 112, 274 120" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
      <path d="M 118 86 C 164 122, 212 136, 274 142" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
      <text x="278" y="124" font-size="12" font-weight="600" fill="#1d4ed8">500 K</text>
      <text x="278" y="146" font-size="12" font-weight="600" fill="#1d4ed8">450 K</text>
      <path d="M 122 65 L 178 122" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 178 122 Q 204 134 232 138" fill="none" stroke="#2563eb" stroke-width="2"/>
      <circle cx="122" cy="65" r="3.5" fill="#1d4ed8"/>
      <circle cx="178" cy="122" r="3.5" fill="#1d4ed8"/>
      <circle cx="232" cy="138" r="3.5" fill="#1d4ed8"/>
      <line x1="122" y1="65" x2="122" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="178" y1="122" x2="178" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="232" y1="138" x2="232" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="122" y="56" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="172" y="114" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="228" y="130" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="114" y="198" font-size="12" font-weight="600" fill="#1d4ed8">V_A</text>
      <text x="170" y="198" font-size="12" font-weight="600" fill="#1d4ed8">V_B</text>
      <text x="224" y="198" font-size="12" font-weight="600" fill="#1d4ed8">V_C</text>`,
      360,
      212
    ),
  },
  27: {
    imageName: 'thermo_q27_pv_circle_200_400.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="310" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="40" y="96" text-anchor="middle" transform="rotate(-90 40 96)" font-size="14" font-weight="600" fill="#1d4ed8">P (in kPa)</text>
      <text x="250" y="202" font-size="14" font-weight="600" fill="#1d4ed8">V (in cc)</text>
      <circle cx="198" cy="100" r="46" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="78" y1="54" x2="198" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="146" x2="198" y2="146" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="152" y1="100" x2="152" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="244" y1="100" x2="244" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="203,48 193,54 203,60" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="193,140 203,146 193,152" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <text x="44" y="59" font-size="12" font-weight="600" fill="#1d4ed8">400</text>
      <text x="44" y="150" font-size="12" font-weight="600" fill="#1d4ed8">200</text>
      <text x="142" y="196" font-size="12" font-weight="600" fill="#1d4ed8">200</text>
      <text x="234" y="196" font-size="12" font-weight="600" fill="#1d4ed8">400</text>
      <text x="250" y="104" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="193" y="45" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="136" y="104" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="193" y="166" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      348,
      214
    ),
  },
  31: {
    imageName: 'thermo_q31_pv_path_abcd.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="74" y1="176" x2="310" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="54" y="34" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="316" y="181" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <line x1="74" y1="54" x2="262" y2="54" stroke="#2563eb" stroke-width="2"/>
      <line x1="74" y1="115" x2="200" y2="115" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="200,115 262,115 262,54 138,54" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <polyline points="228,109 238,115 228,121" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="256,88 262,78 268,88" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="204,48 194,54 204,60" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="138" y1="54" x2="138" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="200" y1="115" x2="200" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="262" y1="54" x2="262" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="40" y="59" font-size="13" font-weight="600" fill="#1d4ed8">2P₀</text>
      <text x="48" y="120" font-size="13" font-weight="600" fill="#1d4ed8">P₀</text>
      <text x="132" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₀</text>
      <text x="190" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2V₀</text>
      <text x="252" y="196" font-size="13" font-weight="600" fill="#1d4ed8">3V₀</text>
      <text x="200" y="132" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="268" y="120" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="268" y="50" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="134" y="45" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      350,
      210
    ),
  },
  34: {
    imageName: 'thermo_q34_real_gas_pv3_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="86" y1="22" x2="86" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="86" y1="178" x2="310" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="16" y="44" font-size="13" font-weight="600" fill="#1d4ed8">P(N/m²)</text>
      <text x="266" y="200" font-size="13" font-weight="600" fill="#1d4ed8">V(m³)</text>
      <path d="M 136 46 Q 178 112 264 138" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="264" y1="138" x2="136" y2="138" stroke="#2563eb" stroke-width="2"/>
      <line x1="136" y1="138" x2="136" y2="46" stroke="#2563eb" stroke-width="2"/>
      <polyline points="175,92 184,99 179,88" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="204,132 194,138 204,144" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="130,96 136,86 142,96" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="86" y1="46" x2="136" y2="46" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="86" y1="138" x2="136" y2="138" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="136" y1="138" x2="136" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="264" y1="138" x2="264" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="64" y="51" font-size="12" font-weight="600" fill="#1d4ed8">20</text>
      <text x="64" y="142" font-size="12" font-weight="600" fill="#1d4ed8">10</text>
      <text x="132" y="196" font-size="12" font-weight="600" fill="#1d4ed8">2</text>
      <text x="260" y="196" font-size="12" font-weight="600" fill="#1d4ed8">4</text>
      <text x="132" y="38" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="268" y="142" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="122" y="150" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      344,
      212
    ),
  },
  38: {
    imageName: 'thermo_q38_adiabat_isotherm_intersections.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="60" y1="22" x2="60" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="60" y1="178" x2="310" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="42" y="34" font-size="15" font-style="italic" font-weight="700" fill="#1d4ed8">P</text>
      <text x="314" y="182" font-size="15" font-style="italic" font-weight="700" fill="#1d4ed8">V</text>
      <path d="M 86 38 C 148 56, 206 72, 274 84" fill="none" stroke="#2563eb" stroke-width="1.4"/>
      <path d="M 98 112 C 154 128, 212 138, 274 146" fill="none" stroke="#2563eb" stroke-width="1.4"/>
      <path d="M 106 44 C 122 86, 134 114, 146 125" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 192 67 C 210 108, 224 128, 236 140" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="106" y1="44" x2="106" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="146" y1="125" x2="146" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="192" y1="67" x2="192" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="236" y1="140" x2="236" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <circle cx="106" cy="44" r="3" fill="#0f172a"/>
      <circle cx="146" cy="125" r="3" fill="#0f172a"/>
      <circle cx="192" cy="67" r="3" fill="#0f172a"/>
      <circle cx="236" cy="140" r="3" fill="#0f172a"/>
      <text x="104" y="34" font-size="13" font-weight="700" fill="#0f172a">a</text>
      <text x="132" y="138" font-size="13" font-weight="700" fill="#0f172a">d₁</text>
      <text x="192" y="58" font-size="13" font-weight="700" fill="#0f172a">b</text>
      <text x="238" y="132" font-size="13" font-weight="700" fill="#0f172a">c</text>
      <text x="98" y="196" font-size="12" font-weight="600" fill="#1d4ed8">V_a</text>
      <text x="138" y="196" font-size="12" font-weight="600" fill="#1d4ed8">V_d</text>
      <text x="184" y="196" font-size="12" font-weight="600" fill="#1d4ed8">V_b</text>
      <text x="228" y="196" font-size="12" font-weight="600" fill="#1d4ed8">V_c</text>`,
      348,
      210
    ),
  },
  42: {
    imageName: 'thermo_q42_clockwise_circle_60_340.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="180" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="180" x2="306" y2="180" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="86" y="36" font-size="14" font-weight="600" fill="#1d4ed8">P (in cc)</text>
      <text x="284" y="198" font-size="13" font-weight="600" fill="#1d4ed8">V (in kPa)</text>
      <circle cx="188" cy="108" r="44" fill="none" stroke="#2563eb" stroke-width="2"/>
      <circle cx="188" cy="108" r="3" fill="#2563eb"/>
      <polyline points="222,74 228,82 218,83" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="78" y1="64" x2="188" y2="64" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="152" x2="188" y2="152" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="144" y1="108" x2="144" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="232" y1="108" x2="232" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="44" y="68" font-size="12" font-weight="600" fill="#1d4ed8">340</text>
      <text x="50" y="156" font-size="12" font-weight="600" fill="#1d4ed8">60</text>
      <text x="64" y="196" font-size="12" font-weight="600" fill="#1d4ed8">0</text>
      <text x="136" y="196" font-size="12" font-weight="600" fill="#1d4ed8">60</text>
      <text x="222" y="196" font-size="12" font-weight="600" fill="#1d4ed8">340</text>`,
      360,
      212
    ),
  },
  46: {
    imageName: 'thermo_q46_vt_isobars.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="68" y1="178" x2="292" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="48" y="34" font-size="16" font-weight="700" fill="#1d4ed8">V</text>
      <text x="296" y="184" font-size="16" font-weight="700" fill="#1d4ed8">T</text>
      <text x="52" y="194" font-size="15" font-weight="700" fill="#1d4ed8">O</text>
      <line x1="68" y1="178" x2="210" y2="52" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="178" x2="238" y2="104" stroke="#2563eb" stroke-width="2"/>
      <text x="216" y="54" font-size="15" font-weight="700" fill="#1d4ed8">P₂</text>
      <text x="244" y="106" font-size="15" font-weight="700" fill="#1d4ed8">P₁</text>`,
      330,
      208
    ),
  },
  47: {
    imageName: 'thermo_q47_logP_logV.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="180" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="68" y1="180" x2="296" y2="180" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="16" y="36" font-size="15" font-weight="600" fill="#1d4ed8">log P</text>
      <text x="264" y="200" font-size="15" font-weight="600" fill="#1d4ed8">log V</text>
      <text x="50" y="196" font-size="14" font-weight="600" fill="#1d4ed8">O</text>
      <line x1="68" y1="180" x2="186" y2="32" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="180" x2="262" y2="76" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="118" x2="274" y2="118" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="108" y="106" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="132" y="136" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="150" y="96" font-size="13" font-weight="600" fill="#1d4ed8">tan⁻¹ γ</text>
      <text x="230" y="138" font-size="13" font-weight="600" fill="#1d4ed8">45°</text>`,
      330,
      212
    ),
  },
  48: {
    imageName: 'thermo_q48_pv_triangle_abc.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="22" x2="88" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="88" y1="178" x2="310" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="26" y="104" text-anchor="middle" transform="rotate(-90 26 104)" font-size="12" font-weight="600" fill="#1d4ed8">Pressure (Dyne/cm²)</text>
      <text x="220" y="204" font-size="12" font-weight="600" fill="#1d4ed8">Volume (m³)</text>
      <polygon points="158,48 258,118 158,118" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="204,74 211,85 198,84" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="214,112 204,118 214,124" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="152,88 158,78 164,88" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="88" y1="48" x2="158" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="88" y1="118" x2="158" y2="118" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="158" y1="118" x2="158" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="258" y1="118" x2="258" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="42" y="53" font-size="12" font-weight="600" fill="#1d4ed8">8000</text>
      <text x="42" y="123" font-size="12" font-weight="600" fill="#1d4ed8">4000</text>
      <text x="154" y="194" font-size="12" font-weight="600" fill="#1d4ed8">3</text>
      <text x="254" y="194" font-size="12" font-weight="600" fill="#1d4ed8">7</text>
      <text x="142" y="46" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="266" y="122" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="142" y="130" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      344,
      214
    ),
  },
  51: {
    imageName: 'thermo_q51_pv_triangle_cde.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="34" y="88" font-size="13" font-weight="600" fill="#1d4ed8">P (Pa)</text>
      <text x="256" y="200" font-size="13" font-weight="600" fill="#1d4ed8">V (m³)</text>
      <polygon points="154,48 256,120 154,120" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="200,74 208,86 194,84" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="212,114 202,120 212,126" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="148,90 154,80 160,90" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="78" y1="48" x2="154" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="120" x2="154" y2="120" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="154" y1="120" x2="154" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="256" y1="120" x2="256" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="44" y="53" font-size="12" font-weight="600" fill="#1d4ed8">400</text>
      <text x="44" y="125" font-size="12" font-weight="600" fill="#1d4ed8">100</text>
      <text x="150" y="196" font-size="12" font-weight="600" fill="#1d4ed8">2</text>
      <text x="252" y="196" font-size="12" font-weight="600" fill="#1d4ed8">4</text>
      <text x="150" y="38" font-size="13" font-weight="700" fill="#0f172a">D</text>
      <text x="264" y="124" font-size="13" font-weight="700" fill="#0f172a">E</text>
      <text x="138" y="132" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      340,
      212
    ),
  },
  62: {
    imageName: 'thermo_q62_linear_ab_compression.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="74" y1="176" x2="310" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="18" y="96" font-size="12" font-weight="600" fill="#1d4ed8">P (kPa)</text>
      <text x="186" y="204" font-size="12" font-weight="600" fill="#1d4ed8">V (cc)</text>
      <line x1="118" y1="44" x2="250" y2="152" stroke="#2563eb" stroke-width="2.2"/>
      <polyline points="178,100 174,90 185,92" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="118" cy="44" r="3.5" fill="#0f172a"/>
      <circle cx="250" cy="152" r="3.5" fill="#0f172a"/>
      <line x1="74" y1="44" x2="118" y2="44" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="74" y1="152" x2="250" y2="152" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="118" y1="44" x2="118" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="250" y1="152" x2="250" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="50" y="48" font-size="11" font-weight="600" fill="#1d4ed8">50</text>
      <text x="50" y="75" font-size="11" font-weight="600" fill="#1d4ed8">40</text>
      <text x="50" y="102" font-size="11" font-weight="600" fill="#1d4ed8">30</text>
      <text x="50" y="129" font-size="11" font-weight="600" fill="#1d4ed8">20</text>
      <text x="50" y="156" font-size="11" font-weight="600" fill="#1d4ed8">10</text>
      <text x="110" y="191" font-size="11" font-weight="600" fill="#1d4ed8">50</text>
      <text x="150" y="191" font-size="11" font-weight="600" fill="#1d4ed8">100</text>
      <text x="195" y="191" font-size="11" font-weight="600" fill="#1d4ed8">150</text>
      <text x="240" y="191" font-size="11" font-weight="600" fill="#1d4ed8">200</text>
      <text x="124" y="42" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="256" y="150" font-size="13" font-weight="700" fill="#0f172a">A</text>`,
      344,
      214
    ),
  },
  66: {
    imageName: 'thermo_q66_isotherms_options.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="12" y="20" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="48" y1="16" x2="48" y2="104" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="48" y1="104" x2="162" y2="104" stroke="#2563eb" stroke-width="1.4"/>
      <text x="34" y="26" font-size="10" fill="#1d4ed8">P</text>
      <text x="156" y="116" font-size="10" fill="#1d4ed8">V</text>
      <line x1="52" y1="22" x2="152" y2="76" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="52" y1="36" x2="152" y2="86" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="52" y1="50" x2="152" y2="96" stroke="#2563eb" stroke-width="1.3"/>
      <text x="90" y="24" font-size="9" fill="#1d4ed8">T₁</text>
      <text x="72" y="34" font-size="9" fill="#1d4ed8">T₂</text>
      <text x="54" y="45" font-size="9" fill="#1d4ed8">T₃</text>

      <!-- (B) -->
      <text x="190" y="20" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="226" y1="16" x2="226" y2="104" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="226" y1="104" x2="340" y2="104" stroke="#2563eb" stroke-width="1.4"/>
      <text x="212" y="26" font-size="10" fill="#1d4ed8">P</text>
      <text x="334" y="116" font-size="10" fill="#1d4ed8">V</text>
      <path d="M 232 22 C 236 62, 260 88, 332 98" fill="none" stroke="#2563eb" stroke-width="1.3"/>
      <path d="M 244 22 C 248 56, 272 78, 332 88" fill="none" stroke="#2563eb" stroke-width="1.3"/>
      <path d="M 258 22 C 264 50, 286 68, 332 76" fill="none" stroke="#2563eb" stroke-width="1.3"/>
      <text x="234" y="32" font-size="9" fill="#1d4ed8">T₁</text>
      <text x="250" y="32" font-size="9" fill="#1d4ed8">T₂</text>
      <text x="266" y="32" font-size="9" fill="#1d4ed8">T₃</text>

      <!-- (C) -->
      <text x="12" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="48" y1="138" x2="48" y2="226" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="48" y1="226" x2="162" y2="226" stroke="#2563eb" stroke-width="1.4"/>
      <text x="34" y="148" font-size="10" fill="#1d4ed8">P</text>
      <text x="156" y="238" font-size="10" fill="#1d4ed8">V</text>
      <line x1="52" y1="146" x2="152" y2="218" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="68" y1="146" x2="152" y2="206" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="86" y1="146" x2="152" y2="194" stroke="#2563eb" stroke-width="1.3"/>
      <text x="52" y="152" font-size="9" fill="#1d4ed8">T₃</text>
      <text x="70" y="152" font-size="9" fill="#1d4ed8">T₂</text>
      <text x="88" y="152" font-size="9" fill="#1d4ed8">T₁</text>

      <!-- (D) -->
      <text x="190" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="226" y1="138" x2="226" y2="226" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="226" y1="226" x2="340" y2="226" stroke="#2563eb" stroke-width="1.4"/>
      <text x="212" y="148" font-size="10" fill="#1d4ed8">P</text>
      <text x="334" y="238" font-size="10" fill="#1d4ed8">V</text>
      <line x1="232" y1="158" x2="328" y2="222" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="244" y1="150" x2="328" y2="206" stroke="#2563eb" stroke-width="1.3"/>
      <line x1="258" y1="142" x2="328" y2="190" stroke="#2563eb" stroke-width="1.3"/>
      <text x="230" y="164" font-size="9" fill="#1d4ed8">T₁</text>
      <text x="242" y="154" font-size="9" fill="#1d4ed8">T₂</text>
      <text x="256" y="144" font-size="9" fill="#1d4ed8">T₃</text>`,
      366,
      248
    ),
  },
  68: {
    imageName: 'thermo_q68_pv_triangle_def.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="26" y="100" text-anchor="middle" transform="rotate(-90 26 100)" font-size="12" font-weight="600" fill="#1d4ed8">Pressure – P (N/m²)</text>
      <text x="176" y="206" font-size="12" font-weight="600" fill="#1d4ed8">Volume V (m³)</text>
      <polygon points="146,48 258,120 146,120" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="198,74 206,86 192,84" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="208,114 198,120 208,126" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="140,88 146,78 152,88" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="78" y1="48" x2="146" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="120" x2="146" y2="120" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="146" y1="120" x2="146" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="258" y1="120" x2="258" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="44" y="53" font-size="12" font-weight="600" fill="#1d4ed8">600</text>
      <text x="44" y="125" font-size="12" font-weight="600" fill="#1d4ed8">300</text>
      <text x="74" y="194" font-size="12" font-weight="600" fill="#1d4ed8">0</text>
      <text x="136" y="194" font-size="12" font-weight="600" fill="#1d4ed8">2.0</text>
      <text x="248" y="194" font-size="12" font-weight="600" fill="#1d4ed8">5.0</text>
      <text x="142" y="38" font-size="13" font-weight="700" fill="#0f172a">D</text>
      <text x="266" y="124" font-size="13" font-weight="700" fill="#0f172a">E</text>
      <text x="146" y="136" font-size="13" font-weight="700" fill="#0f172a">F</text>`,
      344,
      214
    ),
  },
  76: {
    imageName: 'thermo_q76_pv_cycle_abca.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="68" y1="176" x2="286" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="50" y="34" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="292" y="182" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <polygon points="122,138 228,138 228,50" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="222,98 228,88 234,98" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="170,86 164,96 177,94" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <polyline points="170,132 180,138 170,144" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <text x="108" y="150" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="234" y="150" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="234" y="50" font-size="14" font-weight="700" fill="#0f172a">B</text>`,
      324,
      204
    ),
  },
  82: {
    imageName: 'thermo_q82_pv_cycle_abcda.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="64" y1="22" x2="64" y2="176" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="50" y1="164" x2="314" y2="164" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="48" y="32" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="318" y="169" font-size="14" font-weight="700" fill="#0f172a">V</text>
      <text x="42" y="178" font-size="13" font-weight="600" fill="#0f172a">O</text>
      <path d="M 96 44 Q 146 66 202 72" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 202 72 Q 214 118 258 144" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 258 144 Q 186 144 134 132" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 134 132 Q 112 96 96 44" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="64" y1="44" x2="96" y2="44" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="64" y1="144" x2="258" y2="144" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="96" y1="44" x2="96" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="134" y1="132" x2="134" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="202" y1="72" x2="202" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="258" y1="144" x2="258" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="26" y="49" font-size="12" font-weight="600" fill="#0f172a">5P₀</text>
      <text x="34" y="148" font-size="12" font-weight="600" fill="#0f172a">P₀</text>
      <text x="86" y="182" font-size="11" font-weight="600" fill="#0f172a">V₀</text>
      <text x="116" y="182" font-size="11" font-weight="600" fill="#0f172a">1.5V₀</text>
      <text x="182" y="182" font-size="11" font-weight="600" fill="#0f172a">3.5V₀</text>
      <text x="242" y="182" font-size="11" font-weight="600" fill="#0f172a">5.5V₀</text>
      <text x="98" y="38" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="206" y="68" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="262" y="138" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="120" y="142" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      350,
      200
    ),
  },
  88: {
    imageName: 'thermo_q88_pv_adiabatic_cd.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="22" x2="88" y2="176" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="88" y1="176" x2="306" y2="176" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="64" y="114" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="274" y="198" font-size="13" font-weight="600" fill="#0f172a">V(m³)</text>
      <line x1="88" y1="62" x2="218" y2="62" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="88" y1="112" x2="262" y2="112" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="146" y1="62" x2="146" y2="176" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M 262 112 Q 232 94 218 62" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="218" y1="62" x2="218" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="262" y1="112" x2="262" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="140,84 146,94 152,84" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="178,106 188,112 178,118" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="236,96 238,85 246,91" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="184,56 174,62 184,68" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="16" y="66" font-size="12" font-weight="600" fill="#0f172a">200 N/m²</text>
      <text x="16" y="116" font-size="12" font-weight="600" fill="#0f172a">100 N/m²</text>
      <text x="142" y="194" font-size="12" font-weight="600" fill="#0f172a">1</text>
      <text x="214" y="194" font-size="12" font-weight="600" fill="#0f172a">3</text>
      <text x="258" y="194" font-size="12" font-weight="600" fill="#0f172a">4</text>
      <text x="142" y="54" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="132" y="128" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="268" y="116" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="216" y="54" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      340,
      208
    ),
  },
  89: {
    imageName: 'thermo_q89_isothermal_adiabatic_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (a) P vs V -->
      <text x="10" y="20" font-size="12" font-weight="700" fill="#0f172a">(a)</text>
      <line x1="56" y1="14" x2="56" y2="104" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="56" y1="104" x2="156" y2="104" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="42" y="42" font-size="11" fill="#0f172a">P</text>
      <text x="136" y="116" font-size="11" fill="#0f172a">V</text>
      <path d="M 74 26 Q 94 74 142 94" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="94" y1="18" x2="94" y2="104" stroke="#0f172a" stroke-width="1.4"/>
      <text x="108" y="24" font-size="9.5" fill="#0f172a">adiabatic</text>
      <text x="106" y="56" font-size="9.5" fill="#0f172a">isothermal</text>

      <!-- (b) P vs T -->
      <text x="184" y="20" font-size="12" font-weight="700" fill="#0f172a">(b)</text>
      <line x1="224" y1="14" x2="224" y2="104" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="224" y1="104" x2="328" y2="104" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="210" y="42" font-size="11" fill="#0f172a">P</text>
      <text x="304" y="116" font-size="11" fill="#0f172a">T</text>
      <line x1="294" y1="18" x2="294" y2="104" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 244 86 Q 290 74 316 32" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="298" y="28" font-size="9.5" fill="#0f172a">isothermal</text>
      <text x="256" y="96" font-size="9.5" fill="#0f172a">adiabatic</text>

      <!-- (c) V vs T -->
      <text x="10" y="142" font-size="12" font-weight="700" fill="#0f172a">(c)</text>
      <line x1="56" y1="136" x2="56" y2="226" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="56" y1="226" x2="156" y2="226" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="42" y="164" font-size="11" fill="#0f172a">V</text>
      <text x="136" y="238" font-size="11" fill="#0f172a">T</text>
      <path d="M 68 144 Q 90 198 142 216" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="94" y1="140" x2="94" y2="226" stroke="#0f172a" stroke-width="1.4"/>
      <text x="108" y="150" font-size="9.5" fill="#0f172a">isothermal</text>
      <text x="112" y="188" font-size="9.5" fill="#0f172a">adiabatic</text>

      <!-- (d) P vs T -->
      <text x="184" y="142" font-size="12" font-weight="700" fill="#0f172a">(d)</text>
      <line x1="224" y1="136" x2="224" y2="226" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)"/>
      <line x1="224" y1="226" x2="328" y2="226" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="210" y="164" font-size="11" fill="#0f172a">P</text>
      <text x="304" y="238" font-size="11" fill="#0f172a">T</text>
      <line x1="286" y1="140" x2="286" y2="226" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 240 208 Q 286 196 322 152" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="234" y="148" font-size="9.5" fill="#0f172a">isothermal</text>
      <text x="290" y="212" font-size="9.5" fill="#0f172a">adiabatic</text>`,
      366,
      248
    ),
  },
  91: {
    imageName: 'thermo_q91_pv_half_const.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="64" y1="24" x2="64" y2="178" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="64" y1="178" x2="274" y2="178" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="48" y="34" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="278" y="182" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <path d="M 116 46 Q 152 104 206 122" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="154,98 164,98 160,88" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="116" cy="46" r="3.5" fill="#0f172a"/>
      <circle cx="206" cy="122" r="3.5" fill="#0f172a"/>
      <line x1="116" y1="46" x2="116" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="206" y1="122" x2="206" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="114" y="34" font-size="13" font-weight="600" fill="#0f172a">1(P₁, V₁, T₁)</text>
      <text x="214" y="126" font-size="13" font-weight="600" fill="#0f172a">2(P₂, V₂, T₂)</text>
      <text x="192" y="72" font-size="14" font-weight="600" fill="#0f172a">PV^(1/2) = constant</text>
      <text x="110" y="196" font-size="13" font-weight="600" fill="#0f172a">V₁</text>
      <text x="200" y="196" font-size="13" font-weight="600" fill="#0f172a">V₂</text>`,
      344,
      208
    ),
  },
  93: {
    imageName: 'thermo_q93_cycle_abca_p1_2_4.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="60" y="32" font-size="14" font-weight="700" fill="#1d4ed8">P</text>
      <text x="310" y="182" font-size="14" font-weight="700" fill="#1d4ed8">V</text>
      <path d="M 152 54 Q 196 86 248 98" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="248" y1="98" x2="248" y2="142" stroke="#2563eb" stroke-width="2"/>
      <path d="M 248 142 Q 186 114 152 54" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="200,76 206,84 196,86" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="242,118 248,128 254,118" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="196,104 188,100 193,110" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="78" y1="54" x2="152" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="98" x2="248" y2="98" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="142" x2="248" y2="142" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="152" y1="54" x2="152" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="248" y1="142" x2="248" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="48" y="58" font-size="13" font-weight="600" fill="#1d4ed8">p₁</text>
      <text x="40" y="102" font-size="12" font-weight="600" fill="#1d4ed8">p₁/2</text>
      <text x="40" y="146" font-size="12" font-weight="600" fill="#1d4ed8">p₁/4</text>
      <text x="146" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₁</text>
      <text x="236" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2V₁</text>
      <text x="148" y="45" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="254" y="102" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="254" y="146" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      340,
      208
    ),
  },
  95: {
    imageName: 'thermo_q95_cycle_abca_isobar_isochor.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="74" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="58" y="34" font-size="14" font-weight="700" fill="#1d4ed8">P</text>
      <text x="310" y="182" font-size="14" font-weight="700" fill="#1d4ed8">V</text>
      <path d="M 150 56 Q 190 104 246 126" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="246" y1="126" x2="150" y2="126" stroke="#2563eb" stroke-width="2"/>
      <line x1="150" y1="126" x2="150" y2="56" stroke="#2563eb" stroke-width="2"/>
      <polyline points="194,94 202,102 190,103" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="204,120 194,126 204,132" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="144,96 150,86 156,96" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="74" y1="56" x2="150" y2="56" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="74" y1="126" x2="150" y2="126" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="150" y1="126" x2="150" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="246" y1="126" x2="246" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="48" y="61" font-size="13" font-weight="600" fill="#1d4ed8">p₁</text>
      <text x="48" y="131" font-size="13" font-weight="600" fill="#1d4ed8">p₂</text>
      <text x="144" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₁</text>
      <text x="226" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₂ = 2V₁</text>
      <text x="148" y="46" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="252" y="130" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="136" y="138" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      340,
      208
    ),
  },
  97: {
    imageName: 'thermo_q97_pv_paths_ab_ac_ad.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="66" y1="22" x2="66" y2="178" stroke="#0f172a" stroke-width="1.8" marker-start="url(#arr)"/>
      <line x1="66" y1="178" x2="296" y2="178" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="46" y="88" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="166" y="198" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <path d="M 102 32 C 122 104, 178 134, 260 144" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M 86 96 C 118 142, 168 156, 250 162" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="126" y1="138" x2="226" y2="138" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="126" y1="138" x2="126" y2="90" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="126" y1="138" x2="105" y2="42" stroke="#0f172a" stroke-width="1.8"/>
      <polyline points="174,132 184,138 174,144" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="120,118 126,108 132,118" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="110,92 114,82 121,89" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="126" cy="138" r="3" fill="#0f172a"/>
      <circle cx="226" cy="138" r="3" fill="#0f172a"/>
      <circle cx="126" cy="90" r="3" fill="#0f172a"/>
      <circle cx="105" cy="42" r="3" fill="#0f172a"/>
      <text x="114" y="152" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="224" y="130" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="134" y="92" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="114" y="42" font-size="13" font-weight="700" fill="#0f172a">D</text>
      <text x="220" y="64" font-size="14" font-weight="600" fill="#0f172a">T₁ &gt; T₂</text>
      <text x="266" y="148" font-size="13" font-weight="600" fill="#0f172a">T₁</text>
      <text x="256" y="168" font-size="13" font-weight="600" fill="#0f172a">T₂</text>`,
      324,
      208
    ),
  },
  100: {
    imageName: 'thermo_q100_pv_to_vt_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Main Given P-V diagram -->
      <text x="12" y="18" font-size="11" font-weight="700" fill="#0f172a">Given:</text>
      <line x1="36" y1="26" x2="36" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="26" y1="104" x2="144" y2="104" stroke="#0f172a" stroke-width="1.5"/>
      <text x="20" y="66" font-size="11" font-weight="700" fill="#0f172a">P</text>
      <text x="82" y="118" font-size="11" font-weight="700" fill="#0f172a">V</text>
      <line x1="56" y1="92" x2="56" y2="34" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="56" y1="92" x2="124" y2="92" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M 56 34 Q 80 78 124 92" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="52,66 56,58 60,66" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <polyline points="94,88 86,92 94,96" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="52" y="29" font-size="10" font-weight="700">1</text>
      <text x="128" y="95" font-size="10" font-weight="700">2</text>
      <text x="45" y="96" font-size="10" font-weight="700">3</text>

      <!-- (A) -->
      <text x="190" y="18" font-size="11" font-weight="700">(A)</text>
      <line x1="216" y1="16" x2="216" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="60" x2="310" y2="60" stroke="#0f172a" stroke-width="1.2"/>
      <text x="204" y="42" font-size="10">V</text>
      <text x="256" y="72" font-size="10">T</text>
      <line x1="238" y1="54" x2="294" y2="54" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="238" y1="54" x2="238" y2="24" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 238 24 Q 256 48 294 54" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="234" y="20" font-size="9">2</text>
      <text x="228" y="56" font-size="9">3</text>
      <text x="298" y="56" font-size="9">1</text>

      <!-- (B) -->
      <text x="190" y="90" font-size="11" font-weight="700">(B)</text>
      <line x1="216" y1="88" x2="216" y2="138" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="132" x2="310" y2="132" stroke="#0f172a" stroke-width="1.2"/>
      <text x="204" y="114" font-size="10">V</text>
      <text x="256" y="144" font-size="10">T</text>
      <polygon points="234,126 298,126 262,92" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="258" y="89" font-size="9">2</text>
      <text x="224" y="128" font-size="9">3</text>
      <text x="301" y="128" font-size="9">1</text>

      <!-- (C) -->
      <text x="12" y="160" font-size="11" font-weight="700">(C)</text>
      <line x1="36" y1="158" x2="36" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="30" y1="202" x2="130" y2="202" stroke="#0f172a" stroke-width="1.2"/>
      <text x="24" y="184" font-size="10">V</text>
      <text x="76" y="214" font-size="10">T</text>
      <line x1="54" y1="168" x2="86" y2="168" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="54" y1="168" x2="112" y2="196" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 86 168 Q 92 186 112 196" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="44" y="170" font-size="9">3</text>
      <text x="90" y="170" font-size="9">2</text>
      <text x="115" y="198" font-size="9">1</text>

      <!-- (D) -->
      <text x="190" y="160" font-size="11" font-weight="700">(D)</text>
      <line x1="216" y1="158" x2="216" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="202" x2="310" y2="202" stroke="#0f172a" stroke-width="1.2"/>
      <text x="204" y="184" font-size="10">V</text>
      <text x="256" y="214" font-size="10">T</text>
      <polygon points="234,196 298,196 266,164" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="262" y="161" font-size="9">2</text>
      <text x="224" y="198" font-size="9">3</text>
      <text x="301" y="198" font-size="9">1</text>`,
      344,
      226
    ),
  },
  101: {
    imageName: 'thermo_q101_vt_to_pv_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="10" y="18" font-size="11" font-weight="700">Given (V-T):</text>
      <line x1="36" y1="26" x2="36" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="36" y1="112" x2="146" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <text x="20" y="34" font-size="11" font-weight="700">V</text>
      <text x="136" y="124" font-size="11" font-weight="700">T</text>
      <line x1="36" y1="112" x2="54" y2="96" stroke="#0f172a" stroke-width="1.1" stroke-dasharray="3 2"/>
      <polygon points="54,96 54,40 120,40" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="58" y="102" font-size="10" font-weight="700">x</text>
      <text x="124" y="42" font-size="10" font-weight="700">y</text>
      <text x="48" y="34" font-size="10" font-weight="700">z</text>

      <!-- (A) -->
      <text x="184" y="18" font-size="11" font-weight="700">(A)</text>
      <line x1="210" y1="16" x2="210" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="66" x2="310" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="24" font-size="10">P</text>
      <text x="298" y="76" font-size="10">V</text>
      <line x1="228" y1="26" x2="278" y2="26" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="278" y1="26" x2="278" y2="56" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 228 26 Q 236 52 278 56" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="220" y="26" font-size="9">x</text>
      <text x="282" y="26" font-size="9">y</text>
      <text x="282" y="60" font-size="9">z</text>

      <!-- (B) -->
      <text x="184" y="92" font-size="11" font-weight="700">(B)</text>
      <line x1="210" y1="90" x2="210" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="140" x2="310" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="98" font-size="10">P</text>
      <text x="298" y="150" font-size="10">V</text>
      <line x1="228" y1="100" x2="278" y2="100" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="278" y1="100" x2="278" y2="130" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 228 100 Q 236 126 278 130" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="220" y="100" font-size="9">x</text>
      <text x="282" y="100" font-size="9">z</text>
      <text x="282" y="134" font-size="9">y</text>

      <!-- (C) -->
      <text x="10" y="160" font-size="11" font-weight="700">(C)</text>
      <line x1="36" y1="158" x2="36" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="36" y1="208" x2="136" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="24" y="166" font-size="10">P</text>
      <text x="124" y="218" font-size="10">V</text>
      <polygon points="56,166 56,198 112,198" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="52" y="162" font-size="9">x</text>
      <text x="48" y="200" font-size="9">z</text>
      <text x="115" y="200" font-size="9">y</text>

      <!-- (D) -->
      <text x="184" y="160" font-size="11" font-weight="700">(D)</text>
      <line x1="210" y1="158" x2="210" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="208" x2="310" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="166" font-size="10">P</text>
      <text x="298" y="218" font-size="10">V</text>
      <polygon points="228,166 228,198 286,198" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="224" y="162" font-size="9">x</text>
      <text x="220" y="200" font-size="9">y</text>
      <text x="288" y="200" font-size="9">z</text>`,
      344,
      228
    ),
  },
  104: {
    imageName: 'thermo_q104_pv_cycle_abca.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="174" stroke="#0f172a" stroke-width="1.8" marker-start="url(#arr)"/>
      <line x1="68" y1="174" x2="296" y2="174" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="48" y="74" font-size="16" font-weight="700" fill="#0f172a">P</text>
      <text x="256" y="198" font-size="16" font-weight="700" fill="#0f172a">V</text>
      <line x1="126" y1="138" x2="236" y2="138" stroke="#0f172a" stroke-width="2"/>
      <line x1="236" y1="138" x2="236" y2="54" stroke="#0f172a" stroke-width="2"/>
      <path d="M 236 54 Q 158 78 126 138" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="178,132 188,138 178,144" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="230,98 236,88 242,98" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="170,84 162,92 175,93" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="122" y="156" font-size="15" font-weight="700" fill="#0f172a">a</text>
      <text x="234" y="156" font-size="15" font-weight="700" fill="#0f172a">b</text>
      <text x="234" y="45" font-size="15" font-weight="700" fill="#0f172a">c</text>`,
      330,
      210
    ),
  },
  109: {
    imageName: 'thermo_q109_two_paths_if.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="24" x2="68" y2="176" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="68" y1="176" x2="286" y2="176" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="48" y="64" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="232" y="198" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <path d="M 104 148 Q 112 52 224 44" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M 104 148 Q 214 142 224 44" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="154,66 164,61 158,72" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="186,118 196,112 194,123" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="104" cy="148" r="3.5" fill="#0f172a"/>
      <circle cx="224" cy="44" r="3.5" fill="#0f172a"/>
      <text x="94" y="164" font-size="15" font-weight="700" fill="#0f172a">i</text>
      <text x="230" y="42" font-size="15" font-weight="700" fill="#0f172a">f</text>
      <text x="128" y="56" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="206" y="128" font-size="14" font-weight="700" fill="#0f172a">B</text>`,
      320,
      208
    ),
  },
  110: {
    imageName: 'thermo_q110_four_processes_abcd.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="176" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="68" y1="176" x2="286" y2="176" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="48" y="64" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="242" y="198" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <line x1="122" y1="42" x2="246" y2="42" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <path d="M 122 42 Q 178 78 232 94" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 122 42 Q 156 106 196 132" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="122" y1="42" x2="122" y2="148" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="252" y="45" font-size="14" font-weight="700" fill="#0f172a">a</text>
      <text x="238" y="98" font-size="14" font-weight="700" fill="#0f172a">b</text>
      <text x="202" y="138" font-size="14" font-weight="700" fill="#0f172a">c</text>
      <text x="128" y="148" font-size="14" font-weight="700" fill="#0f172a">d</text>`,
      320,
      208
    ),
  },
  111: {
    imageName: 'thermo_q111_pv_triangle_cab.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="20" x2="88" y2="176" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="88" y1="176" x2="306" y2="176" stroke="#0f172a" stroke-width="1.6"/>
      <text x="18" y="106" font-size="13" font-weight="600" fill="#0f172a">P (Pa)</text>
      <text x="268" y="202" font-size="13" font-weight="600" fill="#0f172a">V (m³)</text>
      <polygon points="118,38 258,38 258,154" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="184,32 194,38 184,44" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="252,92 258,102 264,92" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="196,94 186,94 190,104" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="54" y="42" font-size="12" font-weight="600" fill="#0f172a">6.0</text>
      <text x="68" y="66" font-size="12" font-weight="600" fill="#0f172a">5</text>
      <text x="68" y="88" font-size="12" font-weight="600" fill="#0f172a">4</text>
      <text x="68" y="110" font-size="12" font-weight="600" fill="#0f172a">3</text>
      <text x="68" y="132" font-size="12" font-weight="600" fill="#0f172a">2</text>
      <text x="68" y="156" font-size="12" font-weight="600" fill="#0f172a">1</text>
      <text x="114" y="192" font-size="12" font-weight="600" fill="#0f172a">1</text>
      <text x="150" y="192" font-size="12" font-weight="600" fill="#0f172a">2</text>
      <text x="184" y="192" font-size="12" font-weight="600" fill="#0f172a">3</text>
      <text x="218" y="192" font-size="12" font-weight="600" fill="#0f172a">4</text>
      <text x="254" y="192" font-size="12" font-weight="600" fill="#0f172a">5</text>
      <text x="114" y="30" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="262" y="34" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="264" y="158" font-size="13" font-weight="700" fill="#0f172a">B</text>`,
      336,
      212
    ),
  },
  116: {
    imageName: 'thermo_q116_pv_rectangle_acbd.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="296" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="58" y="34" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="300" y="182" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <rect x="132" y="52" width="124" height="96" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="126,104 132,94 138,104" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="190,46 200,52 190,58" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="190,142 200,148 190,154" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="250,104 256,94 262,104" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="124" y="168" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="252" y="168" font-size="14" font-weight="700" fill="#0f172a">D</text>
      <text x="124" y="44" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="252" y="44" font-size="14" font-weight="700" fill="#0f172a">B</text>`,
      336,
      204
    ),
  },
  117: {
    imageName: 'thermo_q117_pv_triangle_abca.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="60" y="34" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="310" y="182" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <polygon points="154,54 246,126 154,126" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="78" y1="54" x2="154" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="126" x2="154" y2="126" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="154" y1="126" x2="154" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="246" y1="126" x2="246" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="148,94 154,84 160,94" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="196,82 204,92 191,91" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="204,120 194,126 204,132" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="40" y="59" font-size="13" font-weight="600" fill="#1d4ed8">3P₀</text>
      <text x="48" y="131" font-size="13" font-weight="600" fill="#1d4ed8">P₀</text>
      <text x="148" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₀</text>
      <text x="236" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2V₀</text>
      <text x="138" y="138" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="150" y="45" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="252" y="132" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      340,
      208
    ),
  },
  120: {
    imageName: 'thermo_q120_pv_to_tp_isotherm.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="10" y="18" font-size="11" font-weight="700">Given (P-V):</text>
      <line x1="36" y1="26" x2="36" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="36" y1="112" x2="152" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <text x="22" y="44" font-size="11" font-weight="700">P</text>
      <text x="90" y="124" font-size="11" font-weight="700">V</text>
      <path d="M 48 34 Q 58 92 142 100" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="48" cy="34" r="2.8" fill="#0f172a"/>
      <circle cx="142" cy="100" r="2.8" fill="#0f172a"/>
      <text x="54" y="36" font-size="10" font-weight="700">1</text>
      <text x="142" y="92" font-size="10" font-weight="700">2</text>
      <text x="72" y="64" font-size="10" font-weight="600">P = Const/V</text>

      <!-- (A) -->
      <text x="184" y="18" font-size="11" font-weight="700">(A)</text>
      <line x1="210" y1="16" x2="210" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="66" x2="310" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="26" font-size="10">T</text>
      <text x="256" y="76" font-size="10">P</text>
      <line x1="234" y1="54" x2="278" y2="26" stroke="#0f172a" stroke-width="1.4"/>
      <text x="228" y="62" font-size="9">1</text>
      <text x="282" y="28" font-size="9">2</text>

      <!-- (B) -->
      <text x="184" y="92" font-size="11" font-weight="700">(B)</text>
      <line x1="210" y1="90" x2="210" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="140" x2="310" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="100" font-size="10">T</text>
      <text x="256" y="150" font-size="10">P</text>
      <line x1="262" y1="100" x2="262" y2="132" stroke="#0f172a" stroke-width="1.5"/>
      <text x="266" y="102" font-size="9">2</text>
      <text x="266" y="134" font-size="9">1</text>

      <!-- (C) -->
      <text x="10" y="160" font-size="11" font-weight="700">(C)</text>
      <line x1="36" y1="158" x2="36" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="36" y1="208" x2="136" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="24" y="168" font-size="10">T</text>
      <text x="82" y="218" font-size="10">P</text>
      <line x1="56" y1="184" x2="114" y2="184" stroke="#0f172a" stroke-width="1.5"/>
      <text x="50" y="180" font-size="9">2</text>
      <text x="116" y="180" font-size="9">1</text>

      <!-- (D) -->
      <text x="184" y="160" font-size="11" font-weight="700">(D)</text>
      <line x1="210" y1="158" x2="210" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="208" x2="310" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="168" font-size="10">T</text>
      <text x="256" y="218" font-size="10">P</text>
      <line x1="234" y1="184" x2="292" y2="184" stroke="#0f172a" stroke-width="1.5"/>
      <text x="228" y="180" font-size="9">1</text>
      <text x="294" y="180" font-size="9">2</text>`,
      344,
      228
    ),
  },
  124: {
    imageName: 'thermo_q124_linear_ab_max_temp.svg',
    image: Q124_LINE_SVG,
  },
  125: {
    imageName: 'thermo_q125_vt_to_pv_abcd.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="10" y="18" font-size="11" font-weight="700">Given (V-T):</text>
      <line x1="36" y1="26" x2="36" y2="112" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="30" y1="106" x2="146" y2="106" stroke="#0f172a" stroke-width="1.5"/>
      <text x="22" y="34" font-size="11" font-weight="700">V</text>
      <text x="142" y="114" font-size="11" font-weight="700">T</text>
      <line x1="80" y1="36" x2="124" y2="48" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 124 48 Q 92 70 80 90" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 80 90 Q 68 88 54 84" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 54 84 Q 68 54 80 36" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="76" y="32" font-size="9" font-weight="700">c</text>
      <text x="128" y="50" font-size="9" font-weight="700">b</text>
      <text x="76" y="100" font-size="9" font-weight="700">a</text>
      <text x="44" y="84" font-size="9" font-weight="700">d</text>

      <!-- (A) -->
      <text x="184" y="18" font-size="11" font-weight="700">(A)</text>
      <line x1="210" y1="16" x2="210" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="66" x2="310" y2="66" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="24" font-size="10">P</text>
      <text x="298" y="76" font-size="10">V</text>
      <polygon points="228,28 286,28 296,54 238,54" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="220" y="28" font-size="8.5">a</text>
      <text x="288" y="28" font-size="8.5">b</text>
      <text x="298" y="58" font-size="8.5">c</text>
      <text x="232" y="60" font-size="8.5">d</text>

      <!-- (B) -->
      <text x="184" y="92" font-size="11" font-weight="700">(B)</text>
      <line x1="210" y1="90" x2="210" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="140" x2="310" y2="140" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="98" font-size="10">P</text>
      <text x="298" y="150" font-size="10">V</text>
      <polygon points="228,102 276,102 288,128 240,128" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="220" y="102" font-size="8.5">d</text>
      <text x="278" y="102" font-size="8.5">c</text>
      <text x="290" y="132" font-size="8.5">b</text>
      <text x="234" y="134" font-size="8.5">a</text>

      <!-- (C) -->
      <text x="10" y="160" font-size="11" font-weight="700">(C)</text>
      <line x1="36" y1="158" x2="36" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="36" y1="208" x2="136" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="24" y="166" font-size="10">P</text>
      <text x="124" y="218" font-size="10">V</text>
      <polygon points="54,170 112,170 122,196 64,196" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="46" y="170" font-size="8.5">a</text>
      <text x="114" y="170" font-size="8.5">b</text>
      <text x="124" y="200" font-size="8.5">c</text>
      <text x="58" y="202" font-size="8.5">d</text>

      <!-- (D) -->
      <text x="184" y="160" font-size="11" font-weight="700">(D)</text>
      <line x1="210" y1="158" x2="210" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="210" y1="208" x2="310" y2="208" stroke="#0f172a" stroke-width="1.2"/>
      <text x="198" y="166" font-size="10">P</text>
      <text x="298" y="218" font-size="10">V</text>
      <polygon points="228,170 286,170 296,196 238,196" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="220" y="170" font-size="8.5">d</text>
      <text x="288" y="170" font-size="8.5">c</text>
      <text x="298" y="200" font-size="8.5">b</text>
      <text x="232" y="202" font-size="8.5">a</text>`,
      344,
      228
    ),
  },
  131: {
    imageName: 'thermo_q131_pv_cycle_abc_temps.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="176" stroke="#0f172a" stroke-width="1.8" marker-start="url(#arr)"/>
      <line x1="74" y1="176" x2="296" y2="176" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="54" y="106" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="176" y="198" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <line x1="112" y1="152" x2="112" y2="48" stroke="#0f172a" stroke-width="2"/>
      <path d="M 112 48 Q 146 118 228 152" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="228" y1="152" x2="112" y2="152" stroke="#0f172a" stroke-width="2"/>
      <polyline points="106,104 112,94 118,104" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="160,118 168,124 166,113" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="174,146 164,152 174,158" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="92" y="156" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="108" y="38" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="234" y="158" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="128" y="54" font-size="13" font-weight="600" fill="#0f172a">800 K</text>
      <text x="218" y="138" font-size="13" font-weight="600" fill="#0f172a">600 K</text>
      <text x="148" y="170" font-size="13" font-weight="600" fill="#0f172a">400 K</text>`,
      330,
      208
    ),
  },
  132: {
    imageName: 'thermo_q132_isobaric_isothermal_adiabatic.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="74" y1="176" x2="310" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="54" y="106" text-anchor="middle" transform="rotate(-90 54 106)" font-size="14" font-weight="600" fill="#1d4ed8">Pressure</text>
      <text x="184" y="198" font-size="14" font-weight="600" fill="#1d4ed8">Volume</text>
      <line x1="112" y1="54" x2="262" y2="54" stroke="#2563eb" stroke-width="2"/>
      <path d="M 112 54 Q 166 96 262 108" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 112 54 Q 148 118 262 146" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="186" y="46" font-size="13" font-weight="700" fill="#1d4ed8">Isobaric</text>
      <text x="206" y="96" font-size="13" font-weight="700" fill="#1d4ed8">Isothermal</text>
      <text x="172" y="148" font-size="13" font-weight="700" fill="#1d4ed8">Adiabatic</text>`,
      340,
      210
    ),
  },
  136: {
    imageName: 'thermo_q136_two_isobars_isochore_isothermal.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="10" y="20" font-size="12" font-weight="700">(A)</text>
      <line x1="48" y1="16" x2="48" y2="104" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="48" y1="104" x2="156" y2="104" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="36" y="42" font-size="10" fill="#1d4ed8">P</text>
      <text x="148" y="114" font-size="10" fill="#1d4ed8">V</text>
      <polygon points="68,90 68,36 142,36 108,90" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="64" y="100" font-size="9">A</text>
      <text x="72" y="34" font-size="9">B</text>
      <text x="144" y="34" font-size="9">C</text>
      <text x="110" y="98" font-size="9">D</text>

      <!-- (B) -->
      <text x="184" y="20" font-size="12" font-weight="700">(B)</text>
      <line x1="222" y1="16" x2="222" y2="104" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="222" y1="104" x2="330" y2="104" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="210" y="42" font-size="10" fill="#1d4ed8">P</text>
      <text x="322" y="114" font-size="10" fill="#1d4ed8">V</text>
      <line x1="240" y1="36" x2="240" y2="90" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="240" y1="36" x2="314" y2="36" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="240" y1="90" x2="286" y2="90" stroke="#2563eb" stroke-width="1.5"/>
      <path d="M 314 36 Q 290 58 286 90" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="236" y="100" font-size="9">A</text>
      <text x="242" y="34" font-size="9">B</text>
      <text x="316" y="34" font-size="9">C</text>
      <text x="288" y="98" font-size="9">D</text>

      <!-- (C) -->
      <text x="10" y="142" font-size="12" font-weight="700">(C)</text>
      <line x1="48" y1="138" x2="48" y2="226" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="48" y1="226" x2="156" y2="226" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="36" y="164" font-size="10" fill="#1d4ed8">P</text>
      <text x="148" y="236" font-size="10" fill="#1d4ed8">V</text>
      <line x1="68" y1="158" x2="68" y2="212" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="68" y1="158" x2="112" y2="158" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="68" y1="212" x2="146" y2="212" stroke="#2563eb" stroke-width="1.5"/>
      <path d="M 112 158 Q 116 190 146 212" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="64" y="222" font-size="9">A</text>
      <text x="72" y="154" font-size="9">B</text>
      <text x="114" y="154" font-size="9">C</text>
      <text x="148" y="218" font-size="9">D</text>

      <!-- (D) -->
      <text x="184" y="142" font-size="12" font-weight="700">(D)</text>
      <line x1="222" y1="138" x2="222" y2="226" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="222" y1="226" x2="330" y2="226" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="210" y="164" font-size="10" fill="#1d4ed8">P</text>
      <text x="322" y="236" font-size="10" fill="#1d4ed8">V</text>
      <line x1="240" y1="158" x2="240" y2="212" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="240" y1="158" x2="294" y2="158" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="240" y1="212" x2="306" y2="212" stroke="#2563eb" stroke-width="1.5"/>
      <path d="M 294 158 Q 290 184 306 212" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="236" y="222" font-size="9">A</text>
      <text x="242" y="154" font-size="9">B</text>
      <text x="296" y="154" font-size="9">C</text>
      <text x="308" y="218" font-size="9">D</text>`,
      366,
      248
    ),
  },
  137: {
    imageName: 'thermo_q137_chambers_free_expansion.svg',
    image: svgDataUri(
      `${DEFS}
      <text x="92" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Chamber I</text>
      <rect x="20" y="44" width="144" height="84" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="90" y1="44" x2="90" y2="82" stroke="#2563eb" stroke-width="2"/>
      <line x1="90" y1="90" x2="90" y2="128" stroke="#2563eb" stroke-width="2"/>
      <line x1="94" y1="44" x2="94" y2="82" stroke="#2563eb" stroke-width="1.2"/>
      <line x1="94" y1="90" x2="94" y2="128" stroke="#2563eb" stroke-width="1.2"/>
      <line x1="84" y1="82" x2="100" y2="82" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="84" y1="90" x2="100" y2="90" stroke="#2563eb" stroke-width="1.4"/>
      <text x="54" y="76" text-anchor="middle" font-size="13" font-weight="600" fill="#1d4ed8">ideal</text>
      <text x="54" y="94" text-anchor="middle" font-size="13" font-weight="600" fill="#1d4ed8">gas</text>
      <text x="80" y="122" font-size="13" font-weight="700" fill="#1d4ed8">1</text>
      <text x="150" y="122" font-size="13" font-weight="700" fill="#1d4ed8">2</text>

      <text x="262" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Chamber II</text>
      <rect x="190" y="44" width="144" height="84" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="260" y1="44" x2="260" y2="82" stroke="#2563eb" stroke-width="2"/>
      <line x1="260" y1="90" x2="260" y2="128" stroke="#2563eb" stroke-width="2"/>
      <line x1="264" y1="44" x2="264" y2="82" stroke="#2563eb" stroke-width="1.2"/>
      <line x1="264" y1="90" x2="264" y2="128" stroke="#2563eb" stroke-width="1.2"/>
      <line x1="254" y1="82" x2="270" y2="82" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="254" y1="90" x2="270" y2="90" stroke="#2563eb" stroke-width="1.4"/>
      <text x="224" y="76" text-anchor="middle" font-size="13" font-weight="600" fill="#1d4ed8">real</text>
      <text x="224" y="94" text-anchor="middle" font-size="13" font-weight="600" fill="#1d4ed8">gas</text>
      <text x="250" y="122" font-size="13" font-weight="700" fill="#1d4ed8">3</text>
      <text x="320" y="122" font-size="13" font-weight="700" fill="#1d4ed8">4</text>`,
      354,
      152
    ),
  },
  138: {
    imageName: 'thermo_q138_pv_rect_engine_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="176" stroke="#0f172a" stroke-width="1.8" marker-start="url(#arr)"/>
      <line x1="78" y1="176" x2="306" y2="176" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="60" y="36" font-size="15" font-weight="700" fill="#0f172a">P</text>
      <text x="288" y="196" font-size="15" font-weight="700" fill="#0f172a">V</text>
      <rect x="150" y="48" width="98" height="72" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="78" y1="48" x2="150" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="120" x2="150" y2="120" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="150" y1="120" x2="150" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="248" y1="120" x2="248" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="194,42 204,48 194,54" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="242,80 248,90 254,80" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="204,114 194,120 204,126" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="144,88 150,78 156,88" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="40" y="53" font-size="13" font-weight="600" fill="#0f172a">2P₀</text>
      <text x="48" y="125" font-size="13" font-weight="600" fill="#0f172a">P₀</text>
      <text x="144" y="194" font-size="13" font-weight="600" fill="#0f172a">V₀</text>
      <text x="236" y="194" font-size="13" font-weight="600" fill="#0f172a">2V₀</text>
      <text x="146" y="40" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="246" y="40" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="256" y="124" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="134" y="132" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      336,
      208
    ),
  },
  142: {
    imageName: 'thermo_q142_linear_ab_max_temp.svg',
    image: Q124_LINE_SVG,
  },
  144: {
    imageName: 'thermo_q144_he_cycle_abcd.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="180" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="60" y1="166" x2="306" y2="166" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="150" y="48" width="98" height="72" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="78" y1="48" x2="150" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="120" x2="150" y2="120" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="150" y1="120" x2="150" y2="166" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="248" y1="120" x2="248" y2="166" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="194,42 204,48 194,54" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="242,80 248,90 254,80" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="204,114 194,120 204,126" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="144,88 150,78 156,88" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="40" y="53" font-size="13" font-weight="600" fill="#0f172a">2P₀</text>
      <text x="48" y="125" font-size="13" font-weight="600" fill="#0f172a">P₀</text>
      <text x="144" y="186" font-size="13" font-weight="600" fill="#0f172a">V₀</text>
      <text x="236" y="186" font-size="13" font-weight="600" fill="#0f172a">2V₀</text>
      <text x="134" y="126" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="146" y="40" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="246" y="40" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="256" y="124" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      336,
      202
    ),
  },
  146: {
    imageName: 'thermo_q146_pt_cycle_abcd.svg',
    image: Q146_PT_RECT_SVG,
  },
  147: {
    imageName: 'thermo_q147_pt_cycle_abcd.svg',
    image: Q146_PT_RECT_SVG,
  },
  148: {
    imageName: 'thermo_q148_pt_cycle_abcd.svg',
    image: Q146_PT_RECT_SVG,
  },
  151: {
    imageName: 'thermo_q151_paths_iaf_ibf.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="64" y="34" width="212" height="122" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="164,28 174,34 164,40" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="164,150 174,156 164,162" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="58,100 64,90 70,100" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="270,100 276,90 282,100" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="58" y="24" font-size="15" font-weight="700" fill="#0f172a">a</text>
      <text x="278" y="24" font-size="15" font-weight="700" fill="#0f172a">f</text>
      <text x="58" y="176" font-size="15" font-weight="700" fill="#0f172a">i</text>
      <text x="278" y="176" font-size="15" font-weight="700" fill="#0f172a">b</text>`,
      336,
      192
    ),
  },
  153: {
    imageName: 'thermo_q153_pv_two_paths_ab.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="64" y1="22" x2="64" y2="174" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="64" y1="174" x2="292" y2="174" stroke="#0f172a" stroke-width="1.6"/>
      <text x="48" y="36" font-size="14" font-weight="700" fill="#0f172a">p</text>
      <text x="276" y="194" font-size="14" font-weight="700" fill="#0f172a">v</text>
      <path d="M 102 104 Q 186 58 266 104" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M 102 104 Q 186 140 266 104" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="184,76 194,81 184,86" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="184,117 194,122 184,127" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <text x="86" y="108" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="272" y="108" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="180" y="68" font-size="14" font-weight="700" fill="#0f172a">II</text>
      <text x="182" y="142" font-size="14" font-weight="700" fill="#0f172a">I</text>`,
      320,
      206
    ),
  },
  154: {
    imageName: 'thermo_q154_ts_reversible_triangle.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="22" x2="74" y2="178" stroke="#0f172a" stroke-width="1.8" marker-start="url(#arr)"/>
      <line x1="74" y1="178" x2="296" y2="178" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="54" y="34" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">T</text>
      <text x="302" y="182" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">S</text>
      <polygon points="134,54 226,126 134,126" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="178,82 185,92 173,90" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="184,120 174,126 184,132" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <polyline points="128,94 134,84 140,94" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="74" cy="54" r="3.5" fill="#0f172a"/>
      <circle cx="74" cy="126" r="3.5" fill="#0f172a"/>
      <text x="42" y="59" font-size="13" font-weight="600" fill="#0f172a">2T₀</text>
      <text x="48" y="131" font-size="13" font-weight="600" fill="#0f172a">T₀</text>
      <text x="128" y="196" font-size="13" font-weight="600" fill="#0f172a">S₀</text>
      <text x="218" y="196" font-size="13" font-weight="600" fill="#0f172a">2S₀</text>`,
      336,
      208
    ),
  },
  162: {
    imageName: 'thermo_q162_pv_triangle_abc_num.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="22" x2="88" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="88" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="22" y="100" font-size="14" font-weight="600" fill="#1d4ed8">P (Pa)</text>
      <text x="270" y="198" font-size="14" font-weight="600" fill="#1d4ed8">V (m³)</text>
      <polygon points="154,136 254,48 254,136" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="200,88 210,86 206,96" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="248,88 254,98 260,88" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="208,130 198,136 208,142" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="88" y1="48" x2="254" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="88" y1="136" x2="154" y2="136" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="154" y1="136" x2="154" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="254" y1="136" x2="254" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="48" y="53" font-size="13" font-weight="600" fill="#1d4ed8">300</text>
      <text x="48" y="141" font-size="13" font-weight="600" fill="#1d4ed8">100</text>
      <text x="150" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2</text>
      <text x="250" y="196" font-size="13" font-weight="600" fill="#1d4ed8">5</text>
      <text x="142" y="132" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="256" y="42" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="260" y="142" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      340,
      210
    ),
  },
  166: {
    imageName: 'thermo_q166_vp_circle_cycle.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="22" x2="88" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="88" y1="176" x2="306" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="20" y="88" font-size="14" font-weight="600" fill="#1d4ed8">V</text>
      <text x="10" y="106" font-size="12" font-weight="600" fill="#1d4ed8">(cm³)</text>
      <text x="196" y="210" font-size="13" font-weight="600" fill="#1d4ed8">P(kPa) →</text>
      <circle cx="216" cy="94" r="46" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="222,42 212,48 222,54" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="88" y1="48" x2="216" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="88" y1="94" x2="216" y2="94" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="88" y1="140" x2="216" y2="140" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="170" y1="94" x2="170" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="216" y1="94" x2="216" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="262" y1="94" x2="262" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="50" y="53" font-size="12" font-weight="600" fill="#1d4ed8">350</text>
      <text x="50" y="99" font-size="12" font-weight="600" fill="#1d4ed8">250</text>
      <text x="50" y="145" font-size="12" font-weight="600" fill="#1d4ed8">150</text>
      <text x="158" y="192" font-size="12" font-weight="600" fill="#1d4ed8">300</text>
      <text x="204" y="192" font-size="12" font-weight="600" fill="#1d4ed8">400</text>
      <text x="250" y="192" font-size="12" font-weight="600" fill="#1d4ed8">500</text>`,
      340,
      218
    ),
  },
  176: {
    imageName: 'thermo_q176_isothermal_ab_curve.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="78" y1="176" x2="306" y2="176" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="18" y="106" text-anchor="middle" transform="rotate(-90 18 106)" font-size="13" font-weight="600" fill="#1d4ed8">P(N/m²)</text>
      <text x="220" y="204" font-size="13" font-weight="600" fill="#1d4ed8">V(m³)</text>
      <path d="M 148 54 Q 178 106 236 122" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <polyline points="184,98 192,100 190,91" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="78" y1="54" x2="148" y2="54" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="122" x2="236" y2="122" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="148" y1="54" x2="148" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="236" y1="122" x2="236" y2="176" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="42" y="59" font-size="12" font-weight="600" fill="#1d4ed8">200</text>
      <text x="42" y="126" font-size="12" font-weight="600" fill="#1d4ed8">100</text>
      <text x="144" y="194" font-size="12" font-weight="600" fill="#1d4ed8">2</text>
      <text x="232" y="194" font-size="12" font-weight="600" fill="#1d4ed8">4</text>
      <text x="148" y="44" font-size="13" font-weight="700" fill="#0f172a">A(P₁, V₁)</text>
      <text x="242" y="126" font-size="13" font-weight="700" fill="#0f172a">B(P₂, V₂)</text>`,
      340,
      212
    ),
  },
  177: {
    imageName: 'thermo_q177_pv_circle_20_40.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="176" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="60" y1="164" x2="306" y2="164" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="86" y="38" font-size="14" font-weight="600" fill="#1d4ed8">P(kPa)</text>
      <text x="270" y="186" font-size="14" font-weight="600" fill="#1d4ed8">litre</text>
      <circle cx="196" cy="96" r="40" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="222,64 228,72 218,74" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="172,128 166,120 176,118" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="78" y1="56" x2="196" y2="56" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="96" x2="196" y2="96" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="156" y1="96" x2="156" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="236" y1="96" x2="236" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="50" y="61" font-size="13" font-weight="600" fill="#1d4ed8">40</text>
      <text x="50" y="100" font-size="13" font-weight="600" fill="#1d4ed8">20</text>
      <text x="148" y="184" font-size="13" font-weight="600" fill="#1d4ed8">20</text>
      <text x="228" y="184" font-size="13" font-weight="600" fill="#1d4ed8">40</text>`,
      336,
      200
    ),
  },
  184: {
    imageName: 'thermo_q184_pv_curves_a_and_b.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="50" y1="164" x2="296" y2="164" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="48" y="36" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="280" y="184" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <path d="M 88 54 Q 134 134 252 152" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 164 42 Q 192 112 252 152" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="122,102 128,110 118,111" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="184,82 190,90 179,90" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="108" y="130" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="196" y="76" font-size="14" font-weight="700" fill="#0f172a">B</text>`,
      324,
      198
    ),
  },
  193: {
    imageName: 'thermo_q193_two_carnot_series.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="64" y="16" width="108" height="28" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="118" y="35" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">300 K</text>
      <line x1="118" y1="44" x2="118" y2="60" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="118" cy="76" r="16" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="118" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">E₁</text>
      <line x1="118" y1="92" x2="118" y2="108" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="64" y="108" width="108" height="28" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="118" y="127" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">200 K</text>
      <line x1="118" y1="136" x2="118" y2="152" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="118" cy="168" r="16" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="118" y="173" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">E₁</text>
      <line x1="118" y1="184" x2="118" y2="200" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="64" y="200" width="108" height="28" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="118" y="219" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">100 K</text>
      <text x="188" y="219" font-size="13" font-weight="600" fill="#1d4ed8">2nd Case</text>`,
      280,
      240
    ),
  },
  207: {
    imageName: 'thermo_q207_three_carnot_series.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="74" y="14" width="108" height="22" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="192" y="30" font-size="14" font-weight="700" fill="#0f172a">T₁</text>
      <circle cx="128" cy="54" r="13" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="148" y="59" font-size="14" font-weight="700" fill="#0f172a">ε₁</text>
      <rect x="74" y="72" width="108" height="22" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="192" y="88" font-size="14" font-weight="700" fill="#0f172a">T₂</text>
      <circle cx="128" cy="112" r="13" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="148" y="117" font-size="14" font-weight="700" fill="#0f172a">ε₂</text>
      <rect x="74" y="130" width="108" height="22" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="192" y="146" font-size="14" font-weight="700" fill="#0f172a">T₃</text>
      <circle cx="128" cy="170" r="13" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="148" y="175" font-size="14" font-weight="700" fill="#0f172a">ε₃</text>
      <rect x="74" y="188" width="108" height="22" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="192" y="204" font-size="14" font-weight="700" fill="#0f172a">T₄</text>`,
      260,
      222
    ),
  },
  211: {
    imageName: 'thermo_q211_pv_rect_engine_efficiency.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="60" y1="164" x2="306" y2="164" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="48" y="64" font-size="15" font-weight="700" fill="#1d4ed8">P</text>
      <text x="200" y="200" font-size="15" font-weight="700" fill="#1d4ed8">V</text>
      <rect x="148" y="48" width="98" height="72" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="78" y1="48" x2="148" y2="48" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="78" y1="120" x2="148" y2="120" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="148" y1="120" x2="148" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <line x1="246" y1="120" x2="246" y2="164" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
      <polyline points="194,42 204,48 194,54" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="240,80 246,90 252,80" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="204,114 194,120 204,126" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="142,88 148,78 154,88" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="38" y="53" font-size="13" font-weight="600" fill="#1d4ed8">2 P₀</text>
      <text x="48" y="125" font-size="13" font-weight="600" fill="#1d4ed8">P₀</text>
      <text x="144" y="182" font-size="13" font-weight="600" fill="#1d4ed8">V₀</text>
      <text x="234" y="182" font-size="13" font-weight="600" fill="#1d4ed8">2 V₀</text>
      <text x="132" y="132" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="144" y="40" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="244" y="40" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="254" y="124" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      336,
      208
    ),
  },
  229: {
    imageName: 'thermo_q229_pv_rect_3p0_2v0.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="22" x2="78" y2="178" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="78" y1="178" x2="306" y2="178" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="148" y="48" width="98" height="72" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="194,42 204,48 194,54" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="240,80 246,90 252,80" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="204,114 194,120 204,126" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <polyline points="142,88 148,78 154,88" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <text x="38" y="53" font-size="13" font-weight="600" fill="#1d4ed8">3 P₀</text>
      <text x="38" y="88" font-size="13" font-weight="600" fill="#1d4ed8">2 P₀</text>
      <text x="48" y="125" font-size="13" font-weight="600" fill="#1d4ed8">P₀</text>
      <text x="144" y="196" font-size="13" font-weight="600" fill="#1d4ed8">V₀</text>
      <text x="234" y="196" font-size="13" font-weight="600" fill="#1d4ed8">2 V₀</text>
      <text x="144" y="136" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="144" y="40" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="244" y="40" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="244" y="136" font-size="13" font-weight="700" fill="#0f172a">D</text>`,
      336,
      208
    ),
  },
};
