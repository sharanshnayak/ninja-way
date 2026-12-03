function svgDataUri(body: string, width = 360, height = 220): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="background:#ffffff;font-family:Inter,Arial,sans-serif">${body}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ARROW_DEFS = `
<defs>
  <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
  </marker>
  <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
  </marker>
  <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
  </marker>
  <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
  </pattern>
</defs>
`;

export const LOM_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  1: {
    imageName: 'lom_q1_atwood_ground.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="16" width="130" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="56" stroke="#0f172a" stroke-width="2"/>
      <circle cx="180" cy="56" r="22" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <circle cx="180" cy="56" r="3" fill="#0f172a"/>
      <line x1="158" y1="56" x2="158" y2="112" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="202" y1="56" x2="202" y2="176" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="142" y="112" width="32" height="26" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="158" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">6 kg</text>
      <rect x="186" y="176" width="32" height="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <text x="202" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2 kg</text>
      <rect x="95" y="198" width="170" height="10" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="158" y1="138" x2="158" y2="196" stroke="#dc2626" stroke-width="1.3" marker-start="url(#arrRed)" marker-end="url(#arrRed)"/>
      <text x="134" y="171" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">6 m</text>`,
      360,
      220
    ),
  },
  2: {
    imageName: 'lom_q2_accelerating_cube.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="90" y="48" width="140" height="135" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <rect x="140" y="24" width="38" height="24" fill="#60a5fa" stroke="#0f172a" stroke-width="1.6"/>
      <text x="159" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">P</text>
      <text x="159" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">2 kg</text>
      <circle cx="233" cy="45" r="8" fill="#fbbf24" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="178" y1="36" x2="233" y2="37" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="241" y1="45" x2="241" y2="96" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="230" y="96" width="30" height="32" fill="#93c5fd" stroke="#0f172a" stroke-width="1.6"/>
      <text x="245" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Q</text>
      <text x="245" y="141" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">1.5 kg</text>
      <text x="106" y="172" font-size="13" font-weight="700" fill="#0f172a">S</text>
      <line x1="245" y1="168" x2="315" y2="168" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="280" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a = g/2</text>
      <line x1="55" y1="183" x2="305" y2="183" stroke="#0f172a" stroke-width="2"/>`,
      360,
      210
    ),
  },
  3: {
    imageName: 'lom_q3_three_masses_pulley.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="14" width="130" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="180" y1="22" x2="180" y2="54" stroke="#0f172a" stroke-width="2"/>
      <circle cx="180" cy="54" r="22" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <line x1="158" y1="54" x2="158" y2="122" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="202" y1="54" x2="202" y2="122" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="145" y="96" font-size="11" font-weight="700" fill="#dc2626">T₁</text>
      <text x="215" y="96" font-size="11" font-weight="700" fill="#dc2626">T₁</text>
      <circle cx="158" cy="130" r="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="135" y="135" font-size="12" font-weight="700" fill="#0f172a">m₁</text>
      <circle cx="202" cy="130" r="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="225" y="135" font-size="12" font-weight="700" fill="#0f172a">m₂</text>
      <line x1="202" y1="140" x2="202" y2="176" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="215" y="162" font-size="11" font-weight="700" fill="#dc2626">T₂</text>
      <circle cx="202" cy="186" r="10" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
      <text x="225" y="191" font-size="12" font-weight="700" fill="#0f172a">m₃</text>`,
      360,
      215
    ),
  },
  4: {
    imageName: 'lom_q4_wedge_xy.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="75,38 75,182 285,182" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <g transform="translate(88,46) rotate(34.5)">
        <rect x="0" y="-22" width="32" height="22" fill="#86efac" stroke="#0f172a" stroke-width="1.6"/>
        <text x="16" y="-7" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">X</text>
      </g>
      <text x="135" y="152" font-size="16" font-weight="700" fill="#0f172a">Y</text>
      <path d="M 244 182 A 40 40 0 0 0 253 160" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="220" y="173" font-size="12" font-weight="700" fill="#dc2626">37°</text>
      <line x1="158" y1="94" x2="256" y2="94" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <text x="292" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">f = 24 N</text>
      <line x1="40" y1="182" x2="320" y2="182" stroke="#0f172a" stroke-width="2"/>`,
      360,
      210
    ),
  },
  7: {
    imageName: 'lom_q7_moving_incline_left.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="80,178 265,178 265,42" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(232,66) rotate(-36)">
        <rect x="-20" y="-20" width="26" height="20" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="-7" y="-6" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">m</text>
      </g>
      <line x1="205" y1="125" x2="128" y2="125" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="155" y="117" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">a₀</text>
      <path d="M 118 178 A 38 38 0 0 0 110 156" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="128" y="170" font-size="12" font-weight="700" fill="#dc2626">θ</text>
      <line x1="80" y1="194" x2="265" y2="194" stroke="#0f172a" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="172" y="210" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">L</text>`,
      360,
      220
    ),
  },
  9: {
    imageName: 'lom_q9_vt_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) -->
      <text x="16" y="24" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="42" y1="92" x2="42" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="92" x2="148" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="92" x2="132" y2="26" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="25" font-size="10" font-style="italic" fill="#0f172a">v</text>
      <text x="142" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (B) -->
      <text x="184" y="24" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="210" y1="92" x2="210" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="92" x2="316" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <path d="M 212 22 Q 225 84 310 88" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="25" font-size="10" font-style="italic" fill="#0f172a">v</text>
      <text x="310" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (C) -->
      <text x="16" y="130" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="42" y1="198" x2="42" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="198" x2="148" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <path d="M 42 198 Q 108 194 128 128" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="131" font-size="10" font-style="italic" fill="#0f172a">v</text>
      <text x="142" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (D) -->
      <text x="184" y="130" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="210" y1="198" x2="210" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="198" x2="316" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <path d="M 210 198 Q 222 138 308 134" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="131" font-size="10" font-style="italic" fill="#0f172a">v</text>
      <text x="310" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>`,
      340,
      220
    ),
  },
  17: {
    imageName: 'lom_q17_two_strings_ceiling.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="65" y="18" width="230" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="100" y1="26" x2="180" y2="122" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="260" y1="26" x2="180" y2="122" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="105" y1="122" x2="255" y2="122" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <path d="M 152 122 A 28 28 0 0 1 162 100" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="132" y="114" font-size="12" font-weight="700" fill="#dc2626">60°</text>
      <path d="M 208 122 A 28 28 0 0 0 204 107" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="215" y="114" font-size="12" font-weight="700" fill="#dc2626">30°</text>
      <text x="118" y="68" font-size="14" font-weight="700" fill="#1d4ed8">T₁</text>
      <text x="234" y="68" font-size="14" font-weight="700" fill="#1d4ed8">T₂</text>
      <line x1="180" y1="122" x2="180" y2="178" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="171" y="142" width="18" height="16" fill="#93c5fd" stroke="#0f172a" stroke-width="1.4"/>
      <text x="195" y="182" font-size="14" font-weight="700" fill="#0f172a">mg</text>`,
      360,
      205
    ),
  },
  20: {
    imageName: 'lom_q20_rope_horizontal_force.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="105" y="16" width="150" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="215" y1="24" x2="180" y2="92" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="180" y1="92" x2="180" y2="164" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="180" y1="92" x2="105" y2="92" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="112" y="84" font-size="13" font-weight="700" fill="#dc2626">F</text>
      <text x="210" y="65" font-size="12" font-weight="700" fill="#1d4ed8">T₁</text>
      <text x="190" y="138" font-size="12" font-weight="700" fill="#1d4ed8">T₂</text>
      <text x="176" y="45" font-size="11" font-weight="700" fill="#0f172a">45°</text>
      <rect x="160" y="164" width="40" height="26" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="180" y="181" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1 kg</text>`,
      360,
      205
    ),
  },
  30: {
    imageName: 'lom_q30_at_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) -->
      <text x="16" y="24" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="42" y1="92" x2="42" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="92" x2="148" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="42" x2="138" y2="42" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="25" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="142" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (B) -->
      <text x="184" y="24" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="210" y1="92" x2="210" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="92" x2="316" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="92" x2="305" y2="24" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="25" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="310" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (C) -->
      <text x="16" y="130" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="42" y1="198" x2="42" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="198" x2="148" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <path d="M 42 198 Q 105 194 134 128" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="131" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="142" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (D) -->
      <text x="184" y="130" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="210" y1="198" x2="210" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="198" x2="316" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="198" x2="248" y2="198" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="248" y1="198" x2="305" y2="130" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="131" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="310" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>`,
      340,
      220
    ),
  },
  33: {
    imageName: 'lom_q33_trolley_block.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="40" y1="112" x2="245" y2="112" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="245" y1="112" x2="245" y2="205" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="108" y="64" width="66" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="141" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">20 kg</text>
      <circle cx="122" cy="106" r="6" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
      <circle cx="160" cy="106" r="6" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
      <circle cx="245" cy="104" r="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="174" y1="92" x2="245" y2="94" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="255" y1="104" x2="255" y2="146" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="242" y="146" width="26" height="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="288" y="161" font-size="12" font-weight="700" fill="#0f172a">6 kg</text>
      <line x1="255" y1="168" x2="255" y2="198" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrRed)"/>
      <text x="285" y="192" font-size="12" font-weight="700" fill="#dc2626">60 N</text>
      <line x1="110" y1="108" x2="62" y2="108" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrRed)"/>
      <text x="48" y="108" font-size="12" font-weight="700" fill="#dc2626">fₖ</text>`,
      360,
      215
    ),
  },
  34: {
    imageName: 'lom_q34_rough_incline_5kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="55,182 285,182 285,48" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(132,138) rotate(-30.2)">
        <rect x="0" y="-26" width="44" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="22" y="-9" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">5 kg</text>
      </g>
      <text x="200" y="75" font-size="13" font-weight="700" fill="#dc2626">μ = 0.1</text>
      <path d="M 105 182 A 50 50 0 0 0 98 157" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="115" y="174" font-size="13" font-weight="700" fill="#1d4ed8">30°</text>`,
      360,
      205
    ),
  },
  35: {
    imageName: 'lom_q35_atwood_g_by_8.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="16" width="130" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="62" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="180" cy="62" r="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="156" y1="62" x2="156" y2="146" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="204" y1="62" x2="204" y2="162" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="145" y="146" width="22" height="18" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="128" y="159" font-size="12" font-weight="700" fill="#0f172a">m₁</text>
      <rect x="190" y="162" width="28" height="22" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="228" y="177" font-size="12" font-weight="700" fill="#0f172a">m₂</text>`,
      360,
      205
    ),
  },
  36: {
    imageName: 'lom_q36_double_incline_rough.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="55,182 295,182 152,58" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="152" cy="52" r="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="152" y1="43" x2="96" y2="112" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="158" y1="45" x2="225" y2="108" stroke="#1d4ed8" stroke-width="1.4"/>
      <g transform="translate(88,128) rotate(-52)">
        <rect x="0" y="-22" width="34" height="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="17" y="-7" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M</text>
      </g>
      <g transform="translate(218,106) rotate(41)">
        <rect x="0" y="-20" width="30" height="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="15" y="-6" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m</text>
      </g>
      <text x="84" y="174" font-size="12" font-weight="700" fill="#dc2626">53°</text>
      <text x="248" y="174" font-size="12" font-weight="700" fill="#dc2626">37°</text>`,
      360,
      205
    ),
  },
  38: {
    imageName: 'lom_q38_three_blocks_80N.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="30" y1="138" x2="330" y2="138" stroke="#64748b" stroke-width="2"/>
      <rect x="44" y="100" width="52" height="38" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="70" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A</text>
      <text x="70" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">5 kg</text>
      <line x1="96" y1="119" x2="132" y2="119" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="114" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">T₁</text>
      <rect x="132" y="100" width="52" height="38" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="158" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">B</text>
      <text x="158" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">3 kg</text>
      <line x1="184" y1="119" x2="220" y2="119" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="202" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">T₂</text>
      <rect x="220" y="100" width="52" height="38" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="246" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">C</text>
      <text x="246" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2 kg</text>
      <line x1="272" y1="119" x2="326" y2="119" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="302" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">F = 80 N</text>`,
      360,
      180
    ),
  },
  39: {
    imageName: 'lom_q39_movable_pulley_incline.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="48,186 195,186 195,70" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(88,152) rotate(-38)">
        <rect x="0" y="-24" width="38" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="19" y="-8" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2 kg</text>
      </g>
      <text x="88" y="180" font-size="12" font-weight="700" fill="#dc2626">30°</text>
      <circle cx="200" cy="64" r="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="218" y="18" width="90" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="118" y1="114" x2="193" y2="57" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="210" y1="64" x2="232" y2="132" stroke="#1d4ed8" stroke-width="1.6"/>
      <circle cx="244" cy="132" r="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="256" y1="132" x2="256" y2="26" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="244" y1="144" x2="244" y2="165" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="228" y="165" width="36" height="24" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="285" y="181" font-size="12" font-weight="700" fill="#0f172a">4 kg</text>`,
      360,
      205
    ),
  },
  45: {
    imageName: 'lom_q45_pull_30_deg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="40" y1="145" x2="310" y2="145" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="55" y="145" width="240" height="12" fill="url(#hatch)"/>
      <rect x="110" y="98" width="76" height="47" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="148" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">10 kg</text>
      <line x1="186" y1="120" x2="268" y2="120" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="186" y1="120" x2="268" y2="72" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arrBlue)"/>
      <path d="M 226 120 A 40 40 0 0 0 220 100" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="234" y="114" font-size="13" font-weight="700" fill="#dc2626">30°</text>
      <text x="275" y="72" font-size="14" font-weight="700" fill="#1d4ed8">F</text>`,
      360,
      190
    ),
  },
  48: {
    imageName: 'lom_q48_garden_roller_push.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="40" y1="158" x2="315" y2="158" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="50" y="158" width="250" height="12" fill="url(#hatch)"/>
      <circle cx="178" cy="118" r="40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="115" y1="118" x2="245" y2="118" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="118" y1="84" x2="174" y2="116" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arrBlue)"/>
      <text x="115" y="76" font-size="13" font-weight="700" fill="#1d4ed8">F = 200 N</text>
      <path d="M 212 118 A 34 34 0 0 1 207 135" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="178" y1="118" x2="232" y2="149" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3,2"/>
      <text x="218" y="135" font-size="12" font-weight="700" fill="#dc2626">30°</text>`,
      360,
      195
    ),
  },
  49: {
    imageName: 'lom_q49_wall_string_sqrt3kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="65" y="20" width="12" height="165" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="77" y1="45" x2="165" y2="152" stroke="#1d4ed8" stroke-width="2"/>
      <text x="108" y="78" font-size="13" font-weight="700" fill="#1d4ed8">T</text>
      <path d="M 77 82 A 37 37 0 0 0 100 74" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="83" y="96" font-size="11" font-weight="700" fill="#dc2626">30°</text>
      <line x1="165" y1="152" x2="245" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="255" y="156" font-size="13" font-weight="700" fill="#dc2626">F</text>
      <rect x="148" y="152" width="38" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="167" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">√3 kg</text>`,
      350,
      205
    ),
  },
  53: {
    imageName: 'lom_q53_rough_incline_45.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="55" y1="180" x2="265" y2="180" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
      <line x1="75" y1="180" x2="235" y2="38" stroke="#1d4ed8" stroke-width="2.2"/>
      <g transform="translate(132,128) rotate(-41.5)">
        <rect x="0" y="-26" width="38" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      </g>
      <path d="M 118 180 A 43 43 0 0 0 107 152" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="128" y="172" font-size="14" font-weight="700" fill="#dc2626">45°</text>`,
      340,
      205
    ),
  },
  54: {
    imageName: 'lom_q54_double_incline_4kg_1kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="48,180 302,180 148,46" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="148" cy="40" r="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="148" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">P</text>
      <line x1="142" y1="36" x2="90" y2="108" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="154" y1="36" x2="236" y2="108" stroke="#1d4ed8" stroke-width="1.5"/>
      <g transform="translate(76,128) rotate(-53)">
        <rect x="0" y="-22" width="34" height="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      </g>
      <text x="52" y="120" font-size="12" font-weight="700" fill="#0f172a">4 kg</text>
      <g transform="translate(232,102) rotate(41)">
        <rect x="0" y="-20" width="30" height="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      </g>
      <text x="274" y="114" font-size="12" font-weight="700" fill="#0f172a">1 kg</text>
      <text x="74" y="173" font-size="12" font-weight="700" fill="#dc2626">60°</text>
      <text x="255" y="173" font-size="12" font-weight="700" fill="#dc2626">30°</text>`,
      360,
      205
    ),
  },
  57: {
    imageName: 'lom_q57_incline_m1_m2.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="52,175 268,175 268,54" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="272" cy="48" r="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <g transform="translate(116,138) rotate(-29.2)">
        <rect x="0" y="-26" width="44" height="26" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>
      </g>
      <text x="130" y="92" font-size="14" font-weight="700" fill="#0f172a">m₁</text>
      <line x1="158" y1="100" x2="264" y2="42" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="282" y1="48" x2="282" y2="112" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="270" y="112" width="24" height="24" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="304" y="128" font-size="14" font-weight="700" fill="#0f172a">m₂</text>
      <text x="96" y="168" font-size="13" font-weight="700" fill="#dc2626">θ</text>`,
      360,
      200
    ),
  },
  58: {
    imageName: 'lom_q58_chain_over_pulley.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="105" y="14" width="150" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="180" y1="22" x2="180" y2="54" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="180" cy="54" r="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="160" y1="54" x2="160" y2="132" stroke="#1d4ed8" stroke-width="4" stroke-dasharray="6,3"/>
      <line x1="200" y1="54" x2="200" y2="178" stroke="#1d4ed8" stroke-width="4" stroke-dasharray="6,3"/>
      <line x1="138" y1="54" x2="138" y2="132" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="122" y="96" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">l</text>
      <line x1="222" y1="54" x2="222" y2="178" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="234" y="122" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">L − l</text>`,
      360,
      205
    ),
  },
  63: {
    imageName: 'lom_q63_atwood_M1_M2.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="16" width="130" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="58" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="180" cy="58" r="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="158" y1="58" x2="158" y2="136" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="202" y1="58" x2="202" y2="164" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="148" y="136" width="20" height="18" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="124" y="149" font-size="12" font-weight="700" fill="#0f172a">M₁</text>
      <rect x="190" y="164" width="24" height="22" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="224" y="179" font-size="12" font-weight="700" fill="#0f172a">M₂</text>`,
      360,
      205
    ),
  },
  64: {
    imageName: 'lom_q64_three_masses_100kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="32" y1="182" x2="328" y2="182" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="118" y="96" width="118" height="86" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="177" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">M = 100 kg</text>
      <rect x="160" y="64" width="44" height="32" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="182" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₁ = 10 kg</text>
      <circle cx="244" cy="86" r="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="204" y1="76" x2="244" y2="76" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="254" y1="86" x2="254" y2="118" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="242" y="118" width="26" height="28" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="276" y="136" font-size="12" font-weight="700" fill="#0f172a">m₂ = 20 kg</text>
      <line x1="56" y1="138" x2="114" y2="138" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrRed)"/>
      <text x="82" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">F</text>`,
      360,
      205
    ),
  },
  66: {
    imageName: 'lom_q66_four_forces_fbd.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="180" cy="108" r="24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="180" y1="84" x2="180" y2="28" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="190" y="38" font-size="12" font-weight="700" fill="#0f172a">7 N (y)</text>
      <line x1="180" y1="132" x2="180" y2="188" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="190" y="185" font-size="12" font-weight="700" fill="#0f172a">8 N</text>
      <line x1="204" y1="108" x2="270" y2="108" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="278" y="112" font-size="12" font-weight="700" fill="#0f172a">5 N (x)</text>
      <line x1="156" y1="108" x2="90" y2="108" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="64" y="112" font-size="12" font-weight="700" fill="#0f172a">6 N</text>`,
      360,
      210
    ),
  },
  67: {
    imageName: 'lom_q67_block_against_wall.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="214" y="18" width="16" height="172" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="242" y="50" font-size="13" font-weight="700" fill="#0f172a">wall</text>
      <rect x="172" y="84" width="42" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="193" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2 kg</text>
      <line x1="112" y1="106" x2="168" y2="106" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="128" y="96" font-size="12" font-weight="700" fill="#dc2626">50 N</text>
      <line x1="193" y1="84" x2="193" y2="30" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="180" y="42" font-size="13" font-weight="700" fill="#1d4ed8">F</text>`,
      340,
      205
    ),
  },
  68: {
    imageName: 'lom_q68_40kg_4kg_pulley.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="108" x2="235" y2="108" stroke="#1d4ed8" stroke-width="2.2"/>
      <rect x="48" y="108" width="187" height="12" fill="url(#hatch)"/>
      <rect x="90" y="70" width="60" height="38" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="120" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">40 kg</text>
      <circle cx="242" cy="100" r="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="150" y1="90" x2="242" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="252" y1="100" x2="252" y2="148" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="240" y="148" width="24" height="24" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="275" y="164" font-size="12" font-weight="700" fill="#0f172a">4 kg</text>`,
      340,
      195
    ),
  },
  70: {
    imageName: 'lom_q70_water_jet_2kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="145" x2="295" y2="145" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="48" y="145" width="247" height="12" fill="url(#hatch)"/>
      <rect x="148" y="78" width="66" height="67" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="181" y="116" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2 kg</text>
      <rect x="52" y="104" width="32" height="14" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="84" y1="111" x2="146" y2="111" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrBlue)"/>
      <line x1="84" y1="106" x2="146" y2="94" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="84" y1="116" x2="146" y2="128" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="214" y1="112" x2="262" y2="112" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="276" y="116" font-size="13" font-weight="700" fill="#dc2626">a = ?</text>`,
      340,
      185
    ),
  },
  71: {
    imageName: 'lom_q71_two_blocks_2kg_8kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="164" x2="312" y2="164" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="55" y="164" width="250" height="12" fill="url(#hatch)"/>
      <rect x="128" y="102" width="104" height="62" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="112" y="138" font-size="14" font-weight="700" fill="#0f172a">M</text>
      <rect x="158" y="64" width="44" height="38" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="180" y="54" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <line x1="232" y1="133" x2="300" y2="133" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="275" y="122" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      360,
      195
    ),
  },
  72: {
    imageName: 'lom_q72_four_masses_constraint.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="95" y="14" width="170" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="165" y1="22" x2="165" y2="42" stroke="#1d4ed8" stroke-width="1.8"/>
      <circle cx="165" cy="42" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="152" y1="42" x2="152" y2="80" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="178" y1="42" x2="178" y2="96" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="132" y="80" width="16" height="16" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="116" y="92" font-size="11" font-weight="700" fill="#0f172a">m₁</text>
      <circle cx="152" cy="70" r="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="190" cy="96" r="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="190" y1="22" x2="190" y2="84" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="166" y="118" width="16" height="16" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="148" y="130" font-size="11" font-weight="700" fill="#0f172a">m₂</text>
      <line x1="178" y1="96" x2="178" y2="118" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="202" y1="96" x2="202" y2="146" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="214" cy="146" r="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="194" y="164" width="14" height="14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="176" y="175" font-size="11" font-weight="700" fill="#0f172a">m₃</text>
      <line x1="226" y1="146" x2="226" y2="184" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="219" y="184" width="14" height="14" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="242" y="195" font-size="11" font-weight="700" fill="#0f172a">m₄</text>`,
      360,
      210
    ),
  },
  76: {
    imageName: 'lom_q76_wedge_sliding_backward.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="105,36 105,176 268,176" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(132,58) rotate(40.7)">
        <rect x="0" y="-18" width="30" height="18" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="15" y="-5" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">m</text>
      </g>
      <text x="128" y="128" font-size="15" font-weight="700" fill="#0f172a">M</text>
      <text x="218" y="168" font-size="13" font-weight="700" fill="#dc2626">30°</text>
      <line x1="105" y1="108" x2="55" y2="108" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="45" y1="176" x2="315" y2="176" stroke="#1d4ed8" stroke-width="2"/>`,
      360,
      200
    ),
  },
  77: {
    imageName: 'lom_q77_profile_and_fx_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- Top profile -->
      <polygon points="75,78 175,18 275,78" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="115" y="73" font-size="11" font-weight="700" fill="#dc2626">θ</text>
      <text x="232" y="73" font-size="11" font-weight="700" fill="#dc2626">θ</text>
      <line x1="75" y1="90" x2="275" y2="90" stroke="#0f172a" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="175" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">D</text>
      <!-- (A) -->
      <text x="10" y="122" font-size="10" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="25" y1="170" x2="25" y2="120" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="20" y1="158" x2="80" y2="158" stroke="#0f172a" stroke-width="1.2"/>
      <polyline points="25,158 50,130 75,158" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <!-- (B) -->
      <text x="92" y="122" font-size="10" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="108" y1="178" x2="108" y2="120" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="103" y1="145" x2="165" y2="145" stroke="#0f172a" stroke-width="1.2"/>
      <polyline points="108,145 135,172 162,145" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <!-- (C) -->
      <text x="178" y="122" font-size="10" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="194" y1="180" x2="194" y2="120" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="188" y1="150" x2="252" y2="150" stroke="#0f172a" stroke-width="1.2"/>
      <polyline points="194,132 218,132 218,168 242,168 242,150" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="218" y="192" text-anchor="middle" font-size="9" fill="#0f172a">+2N / −2N</text>
      <!-- (D) -->
      <text x="266" y="122" font-size="10" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="282" y1="180" x2="282" y2="120" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="276" y1="150" x2="342" y2="150" stroke="#0f172a" stroke-width="1.2"/>
      <polyline points="282,168 306,168 306,132 330,132 330,150" fill="none" stroke="#2563eb" stroke-width="1.8"/>`,
      355,
      205
    ),
  },
  79: {
    imageName: 'lom_q79_boxes_8kg_2kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="95" y="16" width="170" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="185" y1="24" x2="185" y2="52" stroke="#0f172a" stroke-width="2"/>
      <circle cx="185" cy="52" r="18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <line x1="138" y1="24" x2="138" y2="92" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="167" y1="52" x2="167" y2="92" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="152" cy="92" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="152" y1="106" x2="152" y2="120" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="136" y="120" width="32" height="24" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <text x="176" y="136" font-size="11" font-weight="700" fill="#0f172a">8 kg</text>
      <line x1="203" y1="52" x2="203" y2="168" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="189" y="168" width="28" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="228" y="185" font-size="11" font-weight="700" fill="#0f172a">2 kg</text>
      <rect x="95" y="192" width="170" height="10" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="152" y1="144" x2="152" y2="190" stroke="#dc2626" stroke-width="1.3" marker-start="url(#arrRed)" marker-end="url(#arrRed)"/>
      <text x="122" y="171" font-size="11" font-weight="700" fill="#dc2626">20 cm</text>`,
      360,
      215
    ),
  },
  82: {
    imageName: 'lom_q82_steel_block_cylinders.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="40" y1="162" x2="145" y2="162" stroke="#0f172a" stroke-width="2"/>
      <rect x="48" y="162" width="90" height="10" fill="url(#hatch)"/>
      <rect x="64" y="142" width="60" height="20" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="185" y1="162" x2="310" y2="162" stroke="#0f172a" stroke-width="2"/>
      <rect x="195" y="162" width="105" height="10" fill="url(#hatch)"/>
      <rect x="212" y="140" width="70" height="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="222" y="92" width="20" height="48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <text x="232" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">1</text>
      <rect x="252" y="92" width="20" height="48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <text x="262" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2</text>
      <rect x="214" y="66" width="66" height="26" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="247" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">3</text>
      <line x1="247" y1="162" x2="247" y2="188" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrRed)"/>
      <text x="247" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">a = 0.2 m/s²</text>`,
      360,
      215
    ),
  },
  83: {
    imageName: 'lom_q83_block_force_theta.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="50" y1="158" x2="295" y2="158" stroke="#0f172a" stroke-width="2"/>
      <rect x="108" y="102" width="68" height="56" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="142" y1="130" x2="215" y2="130" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="142" y1="130" x2="212" y2="74" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <text x="220" y="75" font-size="14" font-weight="700" fill="#0f172a">F</text>
      <path d="M 186 130 A 44 44 0 0 0 176 102" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="193" y="122" font-size="12" font-weight="700" fill="#dc2626">θ</text>`,
      340,
      185
    ),
  },
  84: {
    imageName: 'lom_q84_two_masses_spring.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="95" y1="95" x2="45" y2="95" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <text x="65" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">F</text>
      <circle cx="118" cy="95" r="9" fill="#0f172a"/>
      <text x="118" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <path d="M 127 95 C 135 80 143 110 151 95 C 159 80 167 110 175 95 C 183 80 191 110 199 95 C 207 80 215 110 223 95 C 231 80 239 110 247 95" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="256" cy="95" r="9" fill="#0f172a"/>
      <text x="256" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>`,
      340,
      165
    ),
  },
  90: {
    imageName: 'lom_q90_push_vs_pull_block.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- Case A Push -->
      <line x1="25" y1="126" x2="165" y2="126" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="65" y="88" width="52" height="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="48" y1="84" x2="128" y2="126" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <line x1="72" y1="108" x2="132" y2="108" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
      <text x="115" y="104" font-size="10" font-weight="700" fill="#dc2626">30°</text>
      <text x="122" y="142" font-size="10" font-weight="700" fill="#0f172a">F = 20 N</text>
      <text x="91" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(A) Push</text>
      <!-- Case B Pull -->
      <line x1="190" y1="126" x2="335" y2="126" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="235" y="88" width="52" height="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="262" y1="107" x2="322" y2="68" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="262" y1="107" x2="322" y2="107" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
      <text x="294" y="102" font-size="10" font-weight="700" fill="#2563eb">30°</text>
      <text x="315" y="60" font-size="10" font-weight="700" fill="#2563eb">F = 20 N</text>
      <text x="261" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(B) Pull</text>`,
      360,
      180
    ),
  },
  93: {
    imageName: 'lom_q93_blocks_A_B_table.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="145" x2="302" y2="145" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="65" y1="145" x2="65" y2="195" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="285" y1="145" x2="285" y2="195" stroke="#0f172a" stroke-width="2.4"/>
      <rect x="135" y="105" width="76" height="40" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="173" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <rect x="150" y="68" width="46" height="37" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <text x="173" y="92" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <line x1="211" y1="125" x2="268" y2="125" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="278" y="130" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      350,
      205
    ),
  },
  95: {
    imageName: 'lom_q95_rough_incline_2N_10N.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="176" x2="310" y2="176" stroke="#0f172a" stroke-width="2"/>
      <line x1="48" y1="176" x2="275" y2="54" stroke="#0f172a" stroke-width="2"/>
      <g transform="translate(132,126) rotate(-28.5)">
        <rect x="0" y="-26" width="40" height="26" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      </g>
      <line x1="124" y1="116" x2="88" y2="136" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrRed)"/>
      <text x="80" y="132" font-size="12" font-weight="700" fill="#dc2626">2 N</text>
      <line x1="178" y1="88" x2="218" y2="66" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#arrBlue)"/>
      <text x="224" y="62" font-size="12" font-weight="700" fill="#2563eb">10 N</text>
      <text x="108" y="168" font-size="13" font-weight="700" fill="#0f172a">30°</text>`,
      350,
      195
    ),
  },
  97: {
    imageName: 'lom_q97_10kg_45deg_P.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="55" y1="178" x2="295" y2="178" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="55" y1="178" x2="245" y2="28" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(115,126) rotate(-38.3)">
        <rect x="0" y="-26" width="52" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="26" y="-8" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">10 kg</text>
      </g>
      <line x1="108" y1="120" x2="72" y2="148" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrRed)"/>
      <text x="64" y="142" font-size="12" font-weight="700" fill="#dc2626">3 N</text>
      <line x1="162" y1="78" x2="202" y2="46" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="210" y="45" font-size="13" font-weight="700" fill="#1d4ed8">P</text>
      <text x="102" y="170" font-size="13" font-weight="700" fill="#0f172a">45°</text>`,
      350,
      195
    ),
  },
  98: {
    imageName: 'lom_q98_stop_motion_m_on_m2.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="52" y1="108" x2="224" y2="108" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="224" y1="108" x2="224" y2="195" stroke="#0f172a" stroke-width="2.2"/>
      <rect x="76" y="76" width="58" height="32" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="105" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₂</text>
      <rect x="85" y="48" width="40" height="28" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <text x="105" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m</text>
      <circle cx="232" cy="100" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="134" y1="92" x2="232" y2="91" stroke="#0f172a" stroke-width="1.8"/>
      <text x="172" y="84" font-size="12" font-weight="700" fill="#dc2626">T</text>
      <line x1="241" y1="100" x2="241" y2="148" stroke="#0f172a" stroke-width="1.8"/>
      <text x="252" y="132" font-size="12" font-weight="700" fill="#dc2626">T</text>
      <rect x="228" y="148" width="26" height="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <text x="241" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₁</text>`,
      340,
      205
    ),
  },
  104: {
    imageName: 'lom_q104_two_blocks_wall.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="220" y="24" width="16" height="156" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="142" y="76" width="38" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="161" y="103" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <rect x="180" y="76" width="40" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="200" y="103" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <line x1="72" y1="98" x2="138" y2="98" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="98" y="88" font-size="14" font-weight="700" fill="#1d4ed8">F</text>`,
      330,
      195
    ),
  },
  110: {
    imageName: 'lom_q110_at_force_kt_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) -->
      <text x="16" y="24" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="42" y1="92" x2="42" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="92" x2="148" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <path d="M 42 92 Q 95 90 132 24" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="25" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="142" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (B) -->
      <text x="184" y="24" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="210" y1="92" x2="210" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="92" x2="316" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="92" x2="245" y2="92" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="245" y1="92" x2="245" y2="66" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="2,2"/>
      <line x1="245" y1="66" x2="305" y2="24" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="25" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="310" y="103" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (C) -->
      <text x="16" y="130" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="42" y1="198" x2="42" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="198" x2="148" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="42" y1="198" x2="82" y2="198" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="82" y1="198" x2="134" y2="132" stroke="#2563eb" stroke-width="2"/>
      <text x="33" y="131" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="142" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>
      <!-- (D) -->
      <text x="184" y="130" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="210" y1="198" x2="210" y2="122" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="198" x2="316" y2="198" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="210" y1="198" x2="245" y2="198" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="245" y1="198" x2="245" y2="152" stroke="#2563eb" stroke-width="2"/>
      <line x1="245" y1="152" x2="310" y2="152" stroke="#2563eb" stroke-width="2"/>
      <text x="201" y="131" font-size="10" font-style="italic" fill="#0f172a">a</text>
      <text x="310" y="209" font-size="10" font-style="italic" fill="#0f172a">t</text>`,
      340,
      220
    ),
  },
  111: {
    imageName: 'lom_q111_wire_pulley_stress.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="16" width="130" height="8" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="58" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="180" cy="58" r="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="158" y1="58" x2="158" y2="128" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="202" y1="58" x2="202" y2="158" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="146" y="128" width="24" height="20" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="132" y="142" font-size="12" font-weight="700" fill="#0f172a">m</text>
      <rect x="188" y="158" width="28" height="24" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="174" y="176" font-size="12" font-weight="700" fill="#0f172a">M</text>
      <text x="144" y="114" font-size="11" font-weight="700" fill="#dc2626">T</text>
      <text x="212" y="138" font-size="11" font-weight="700" fill="#dc2626">T</text>`,
      350,
      205
    ),
  },
  112: {
    imageName: 'lom_q112_two_blocks_metal_rod.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="180" y1="58" x2="180" y2="20" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="195" y="34" font-size="13" font-weight="700" fill="#1d4ed8">480 N</text>
      <rect x="156" y="58" width="48" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="180" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M₁</text>
      <rect x="174" y="84" width="12" height="72" fill="#cbd5e1" stroke="#1d4ed8" stroke-width="1.6"/>
      <rect x="158" y="156" width="44" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="180" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M₂</text>`,
      340,
      195
    ),
  },
  114: {
    imageName: 'lom_q114_sphere_against_wall.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="92" y="18" width="12" height="175" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="144" cy="148" r="40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="104" y1="36" x2="144" y2="148" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="104" y1="36" x2="131" y2="110" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="109" y1="34" x2="137" y2="108" stroke="#1d4ed8" stroke-width="1.2" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <text x="145" y="76" font-size="12" font-weight="700" fill="#1d4ed8">8 cm</text>
      <text x="152" y="152" font-size="11" font-weight="700" fill="#0f172a">r = 5 cm</text>`,
      340,
      205
    ),
  },
  117: {
    imageName: 'lom_q117_hemisphere_insect.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <path d="M 95 70 A 85 85 0 0 0 265 70" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
      <line x1="180" y1="70" x2="180" y2="155" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="180" y1="70" x2="120" y2="130" stroke="#1d4ed8" stroke-width="2"/>
      <path d="M 180 105 A 35 35 0 0 1 155 95" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="164" y="122" font-size="14" font-weight="700" fill="#dc2626">α</text>
      <circle cx="120" cy="130" r="5" fill="#dc2626"/>`,
      360,
      180
    ),
  },
  120: {
    imageName: 'lom_q120_vt_exp_decay_force.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="10" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="44" y1="92" x2="44" y2="16" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="44" y1="92" x2="152" y2="92" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="44" y1="30" x2="145" y2="30" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="20" y="34" font-size="9" font-weight="700" fill="#0f172a">F₀/mb</text>
      <path d="M 44 92 Q 95 28 145 90" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <!-- (B) -->
      <text x="182" y="22" font-size="10" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="212" y1="92" x2="212" y2="16" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="212" y1="92" x2="320" y2="92" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="212" y1="30" x2="315" y2="30" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="188" y="34" font-size="9" font-weight="700" fill="#0f172a">F₀/mb</text>
      <path d="M 212 92 Q 228 36 312 32" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <!-- (C) -->
      <text x="14" y="128" font-size="10" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="44" y1="198" x2="44" y2="122" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="44" y1="198" x2="152" y2="198" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="44" y1="138" x2="145" y2="138" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="20" y="142" font-size="9" font-weight="700" fill="#0f172a">F₀/mb</text>
      <path d="M 44 198 Q 95 120 148 142" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <!-- (D) -->
      <text x="182" y="128" font-size="10" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="212" y1="198" x2="212" y2="122" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="212" y1="198" x2="320" y2="198" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="212" y1="138" x2="315" y2="138" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>
      <text x="188" y="142" font-size="9" font-weight="700" fill="#0f172a">F₀/mb</text>
      <path d="M 212 198 Q 258 124 300 198" fill="none" stroke="#2563eb" stroke-width="1.8"/>`,
      345,
      215
    ),
  },
  121: {
    imageName: 'lom_q121_two_inclines_vertical_rel.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="45,42 45,172 135,172" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <g transform="translate(50,48) rotate(55.3)">
        <rect x="0" y="-14" width="22" height="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
        <text x="11" y="-3" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">A</text>
      </g>
      <text x="95" y="164" font-size="12" font-weight="700" fill="#dc2626">60°</text>
      <polygon points="180,98 180,172 308,172" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <g transform="translate(186,102) rotate(30)">
        <rect x="0" y="-14" width="22" height="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
        <text x="11" y="-3" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">B</text>
      </g>
      <text x="260" y="164" font-size="12" font-weight="700" fill="#dc2626">30°</text>`,
      350,
      195
    ),
  },
  126: {
    imageName: 'lom_q126_wedge_alpha_accel_a.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="85,38 85,172 245,172" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
      <g transform="translate(132,78) rotate(40)">
        <rect x="0" y="-22" width="32" height="22" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      </g>
      <text x="200" y="164" font-size="14" font-weight="700" fill="#dc2626">α</text>
      <line x1="205" y1="120" x2="275" y2="120" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <text x="285" y="124" font-size="14" font-weight="700" fill="#0f172a">a</text>`,
      340,
      195
    ),
  },
  127: {
    imageName: 'lom_q127_atwood_5kg_4_8kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="115" y="16" width="130" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="180" y1="24" x2="180" y2="54" stroke="#0f172a" stroke-width="2"/>
      <circle cx="180" cy="54" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <line x1="160" y1="54" x2="160" y2="118" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="200" y1="54" x2="200" y2="144" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="148" y="118" width="24" height="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="160" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₁</text>
      <rect x="188" y="144" width="24" height="28" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
      <text x="200" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₂</text>`,
      360,
      205
    ),
  },
  134: {
    imageName: 'lom_q134_triangle_forces_abc.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="108" y1="44" x2="108" y2="152" stroke="#0f172a" stroke-width="2.2" marker-mid="url(#arr)"/>
      <line x1="108" y1="152" x2="232" y2="152" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="232" y1="152" x2="108" y2="44" stroke="#0f172a" stroke-width="2.2"/>
      <polyline points="103,94 108,106 113,94" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="164,147 176,152 164,157" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="175,92 165,94 169,104" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="108" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="96" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="242" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>`,
      340,
      190
    ),
  },
  135: {
    imageName: 'lom_q135_10N_block_wall.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="225" y="24" width="16" height="156" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="135" y="72" width="90" height="58" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <line x1="65" y1="101" x2="132" y2="101" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrRed)"/>
      <text x="95" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">10 N</text>`,
      330,
      195
    ),
  },
  139: {
    imageName: 'lom_q139_three_blocks_cba.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="35" y1="128" x2="320" y2="128" stroke="#0f172a" stroke-width="2"/>
      <rect x="45" y="128" width="265" height="12" fill="url(#hatch)"/>
      <rect x="65" y="90" width="44" height="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="87" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <line x1="109" y1="109" x2="142" y2="109" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="142" y="90" width="44" height="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="164" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <line x1="186" y1="109" x2="219" y2="109" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="219" y="90" width="44" height="38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="241" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <line x1="263" y1="109" x2="310" y2="109" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="320" y="113" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      350,
      170
    ),
  },
  140: {
    imageName: 'lom_q140_man_rope_hook_c.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="175" y="16" width="85" height="8" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="215" y1="24" x2="215" y2="62" stroke="#0f172a" stroke-width="2"/>
      <circle cx="215" cy="62" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="244" y="58" font-size="13" font-weight="700" fill="#0f172a">P</text>
      <line x1="200" y1="48" x2="102" y2="148" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="76" y="148" width="52" height="34" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="92" y="138" font-size="12" font-weight="700" fill="#0f172a">C</text>
      <line x1="235" y1="62" x2="235" y2="188" stroke="#0f172a" stroke-width="2"/>
      <circle cx="222" cy="112" r="6" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="222" y1="118" x2="222" y2="145" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="222" y1="126" x2="235" y2="118" stroke="#1d4ed8" stroke-width="1.6"/>`,
      340,
      205
    ),
  },
  142: {
    imageName: 'lom_q142_three_stacked_blocks.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="35" y1="176" x2="325" y2="176" stroke="#0f172a" stroke-width="2"/>
      <rect x="135" y="138" width="110" height="38" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <text x="190" y="162" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C (8 kg)</text>
      <rect x="152" y="100" width="76" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <text x="190" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B (6 kg)</text>
      <rect x="166" y="64" width="48" height="36" fill="#eff6ff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="190" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A (4 kg)</text>
      <circle cx="282" cy="136" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="228" y1="122" x2="282" y2="122" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="245" y1="150" x2="282" y2="150" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="135" y1="157" x2="68" y2="157" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrRed)"/>
      <text x="54" y="161" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      360,
      200
    ),
  },
  143: {
    imageName: 'lom_q143_three_blocks_ropes_123.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="180" cy="36" r="20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="180" y1="56" x2="180" y2="76" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="168" y="69" font-size="10" font-weight="700" fill="#dc2626">T₁</text>
      <rect x="148" y="76" width="64" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="180" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">M₁ (4 kg)</text>
      <line x1="180" y1="100" x2="180" y2="120" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="168" y="114" font-size="10" font-weight="700" fill="#dc2626">T₂</text>
      <rect x="148" y="120" width="64" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="180" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">M₂ (6 kg)</text>
      <line x1="180" y1="144" x2="180" y2="164" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="168" y="158" font-size="10" font-weight="700" fill="#dc2626">T₃</text>
      <rect x="148" y="164" width="64" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="180" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">M₃ (10 kg)</text>
      <line x1="236" y1="168" x2="236" y2="108" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrRed)"/>
      <text x="275" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a = 2 m/s²</text>`,
      350,
      205
    ),
  },
  144: {
    imageName: 'lom_q144_double_ramp_10m.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="56,166 156,56 296,166" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="156" y1="56" x2="156" y2="166" stroke="#dc2626" stroke-width="1.6" marker-start="url(#arrRed)" marker-end="url(#arrRed)"/>
      <text x="182" y="116" font-size="14" font-weight="700" fill="#dc2626">10 m</text>
      <text x="156" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="45" y="176" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="305" y="176" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="86" y="158" font-size="12" font-weight="700" fill="#1d4ed8">45°</text>
      <text x="252" y="158" font-size="12" font-weight="700" fill="#1d4ed8">30°</text>`,
      350,
      195
    ),
  },
  145: {
    imageName: 'lom_q145_four_forces_point_P.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="180" y1="26" x2="180" y2="188" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="180" y1="108" x2="90" y2="42" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="72" y="42" font-size="12" font-weight="700" fill="#1d4ed8">2 N</text>
      <line x1="180" y1="108" x2="255" y2="38" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="262" y="44" font-size="12" font-weight="700" fill="#1d4ed8">1 N</text>
      <line x1="180" y1="108" x2="275" y2="108" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="284" y="112" font-size="13" font-weight="700" fill="#dc2626">F₁</text>
      <line x1="180" y1="108" x2="180" y2="182" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="190" y="182" font-size="13" font-weight="700" fill="#dc2626">F₂</text>
      <text x="155" y="82" font-size="10" font-weight="700" fill="#0f172a">45°</text>
      <text x="190" y="82" font-size="10" font-weight="700" fill="#0f172a">45°</text>
      <text x="210" y="102" font-size="10" font-weight="700" fill="#0f172a">45°</text>
      <text x="164" y="116" font-size="12" font-weight="700" fill="#0f172a">P</text>`,
      360,
      205
    ),
  },
  146: {
    imageName: 'lom_q146_ice_slab_4M_M.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="92" y="92" width="160" height="32" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <text x="172" y="113" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">ice slab</text>
      <rect x="135" y="56" width="66" height="36" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="168" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">4M</text>
      <line x1="135" y1="74" x2="66" y2="74" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="45" y="78" font-size="13" font-weight="700" fill="#dc2626">2Mg</text>
      <circle cx="268" cy="84" r="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="201" y1="74" x2="268" y2="74" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="278" y1="84" x2="278" y2="142" stroke="#1d4ed8" stroke-width="1.8"/>
      <rect x="264" y="142" width="28" height="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="278" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">M</text>`,
      350,
      190
    ),
  },
  148: {
    imageName: 'lom_q148_ten_balls_table.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polyline points="42,70 250,70 250,185" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="56" y1="60" x2="260" y2="60" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="260" y1="60" x2="260" y2="178" stroke="#1d4ed8" stroke-width="1.6"/>
      <circle cx="62" cy="60" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="110" cy="60" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="158" cy="60" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="206" cy="60" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="68" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="90" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="112" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="134" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="156" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="260" cy="178" r="7" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="64" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">10ᵗʰ ball</text>
      <text x="295" y="182" font-size="11" font-weight="700" fill="#0f172a">1ˢᵗ ball</text>`,
      340,
      205
    ),
  },
  149: {
    imageName: 'lom_q149_200g_60deg_F.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <polygon points="88,180 265,180 218,38" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <g transform="translate(154,108) rotate(-59.5)">
        <rect x="0" y="-22" width="38" height="22" fill="url(#hatch)" stroke="#1d4ed8" stroke-width="1.8"/>
      </g>
      <text x="155" y="46" font-size="13" font-weight="700" fill="#0f172a">200 g</text>
      <line x1="88" y1="100" x2="146" y2="100" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="72" y="104" font-size="13" font-weight="700" fill="#dc2626">F</text>
      <text x="122" y="170" font-size="13" font-weight="700" fill="#1d4ed8">60°</text>`,
      340,
      200
    ),
  },
  154: {
    imageName: 'lom_q154_1kg_on_2kg_table.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="78" y1="146" x2="292" y2="146" stroke="#0f172a" stroke-width="2"/>
      <rect x="85" y="146" width="198" height="12" fill="url(#hatch)"/>
      <rect x="140" y="112" width="72" height="34" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="176" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2 kg</text>
      <rect x="152" y="82" width="48" height="30" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <text x="176" y="101" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">1 kg</text>
      <text x="234" y="96" font-size="12" font-weight="700" fill="#dc2626">μ = 0.5</text>
      <line x1="212" y1="129" x2="262" y2="129" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="272" y="134" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      350,
      180
    ),
  },
  157: {
    imageName: 'lom_q157_boy_on_plank_pulleys.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="184" x2="315" y2="184" stroke="#0f172a" stroke-width="2"/>
      <rect x="65" y="22" width="235" height="12" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="142" cy="64" r="16" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="242" cy="64" r="16" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="242" cy="148" r="16" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="86" y="148" width="96" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="182" y1="166" x2="242" y2="166" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="142" y1="48" x2="242" y2="48" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="258" y1="64" x2="258" y2="148" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="128" y1="60" x2="108" y2="108" stroke="#1d4ed8" stroke-width="1.8"/>
      <circle cx="98" cy="112" r="5" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="98" y1="117" x2="98" y2="148" stroke="#dc2626" stroke-width="1.8"/>
      <text x="115" y="75" font-size="11" font-weight="700" fill="#dc2626">T</text>
      <text x="192" y="42" font-size="11" font-weight="700" fill="#dc2626">T</text>
      <text x="270" y="110" font-size="11" font-weight="700" fill="#dc2626">T</text>`,
      350,
      205
    ),
  },
  159: {
    imageName: 'lom_q159_0_5kg_on_4_5kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="145" x2="285" y2="145" stroke="#0f172a" stroke-width="2"/>
      <rect x="72" y="145" width="198" height="12" fill="url(#hatch)"/>
      <rect x="128" y="112" width="76" height="33" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="166" y="133" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">M</text>
      <rect x="145" y="84" width="42" height="28" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <text x="166" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <line x1="204" y1="128" x2="258" y2="128" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <text x="242" y="118" font-size="14" font-weight="700" fill="#dc2626">F</text>`,
      350,
      180
    ),
  },
  163: {
    imageName: 'lom_q163_push_60deg_sqrt3kg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="36" y1="158" x2="315" y2="158" stroke="#0f172a" stroke-width="2"/>
      <rect x="128" y="96" width="74" height="62" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="165" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m = √3 kg</text>
      <text x="72" y="131" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">μ = 1/(3√3)</text>
      <line x1="242" y1="60" x2="205" y2="104" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="254" y1="78" x2="205" y2="126" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      <line x1="264" y1="98" x2="205" y2="148" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <text x="245" y="148" font-size="12" font-weight="700" fill="#dc2626">60°</text>`,
      350,
      185
    ),
  },
};
