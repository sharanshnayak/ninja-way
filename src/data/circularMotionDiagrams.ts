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

export const CM_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  2: {
    imageName: 'cm_q2_inclined_loop.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="40" y1="36" x2="215" y2="188" stroke="#1d4ed8" stroke-width="2.5"/>
      <circle cx="56" cy="40" r="6" fill="#2563eb"/>
      <path d="M 215 188 A 42 42 0 1 0 214.9 188" fill="none"/>
      <circle cx="256" cy="146" r="42" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
      <line x1="35" y1="188" x2="320" y2="188" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="38" y1="36" x2="38" y2="188" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="26" y="116" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">h</text>
      <circle cx="256" cy="146" r="2.5" fill="#0f172a"/>
      <line x1="256" y1="146" x2="298" y2="146" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="256" y1="146" x2="282" y2="178" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="278" y="169" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">R</text>
      <circle cx="256" cy="109" r="5" fill="#1d4ed8"/>
      <line x1="256" y1="115" x2="256" y2="133" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>`,
      350,
      215
    ),
  },
  5: {
    imageName: 'cm_q5_vertical_circle_slack.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="108" r="72" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="175" y1="108" x2="256" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="175" y1="108" x2="175" y2="180" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="175" y1="108" x2="237" y2="72" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="175" cy="180" r="5" fill="#2563eb"/>
      <circle cx="237" cy="72" r="5" fill="#2563eb"/>
      <path d="M 205 108 A 30 30 0 0 0 201 93" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="215" y="102" font-size="12" font-weight="700" fill="#dc2626">30°</text>
      <text x="164" y="148" font-size="13" font-weight="700" fill="#0f172a">r</text>
      <text x="175" y="200" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="162" y="104" font-size="12" font-weight="700" fill="#0f172a">O</text>`,
      350,
      215
    ),
  },
  6: {
    imageName: 'cm_q6_spinning_drum.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="180" y1="22" x2="180" y2="198" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <ellipse cx="180" cy="64" rx="74" ry="18" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <path d="M 106 64 L 106 168 A 74 18 0 0 0 254 168 L 254 64" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <path d="M 106 168 A 74 18 0 0 1 254 168" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="180" y1="64" x2="254" y2="64" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="217" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">R</text>
      <rect x="242" y="110" width="12" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="266" y="127" font-size="13" font-weight="700" fill="#0f172a">M</text>
      <path d="M 156 36 C 168 44 192 44 204 36" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      <text x="180" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ω</text>`,
      360,
      215
    ),
  },
  9: {
    imageName: 'cm_q9_vertical_plane_points.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="108" r="70" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="175" y1="38" x2="175" y2="178" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="108" x2="210" y2="169" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="108" x2="236" y2="73" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M 175 132 A 24 24 0 0 0 187 129" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <path d="M 191 135 A 32 32 0 0 0 203 92" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="175" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">D</text>
      <text x="175" y="196" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="220" y="180" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="244" y="72" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="158" y="113" font-size="14" font-weight="700" fill="#0f172a">O</text>
      <text x="180" y="148" font-size="11" font-weight="700" fill="#dc2626">30°</text>
      <text x="206" y="116" font-size="12" font-weight="700" fill="#0f172a">90°</text>`,
      350,
      215
    ),
  },
  10: {
    imageName: 'cm_q10_vertical_circle_ratio.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="170" cy="108" r="68" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="170" y1="40" x2="170" y2="176" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="170" y1="108" x2="229" y2="142" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="170" y1="108" x2="229" y2="74" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M 170 84 A 24 24 0 0 1 191 96" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <path d="M 170 132 A 24 24 0 0 0 191 120" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <line x1="170" y1="176" x2="205" y2="176" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="170" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">D</text>
      <text x="237" y="72" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="237" y="150" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="170" y="196" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="212" y="180" font-size="12" font-style="italic" font-weight="700" fill="#0f172a">v₀</text>
      <text x="152" y="112" font-size="14" font-weight="700" fill="#0f172a">O</text>
      <text x="176" y="78" font-size="11" font-weight="700" fill="#dc2626">60°</text>
      <text x="176" y="146" font-size="11" font-weight="700" fill="#dc2626">60°</text>`,
      350,
      215
    ),
  },
  14: {
    imageName: 'cm_q14_cyclist_quadrants.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="108" r="66" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="109" y1="108" x2="241" y2="108" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="42" x2="175" y2="174" stroke="#1d4ed8" stroke-width="1.6"/>
      <circle cx="175" cy="42" r="4" fill="#0f172a"/>
      <circle cx="241" cy="108" r="4" fill="#0f172a"/>
      <circle cx="175" cy="174" r="4" fill="#0f172a"/>
      <circle cx="109" cy="108" r="4" fill="#0f172a"/>
      <path d="M 220 55 L 228 63" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <path d="M 225 156 L 217 164" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <path d="M 122 152 L 115 144" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="175" y="29" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">P</text>
      <text x="255" y="113" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">Q</text>
      <text x="175" y="195" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">R</text>
      <text x="92" y="113" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">S</text>
      <text x="160" y="123" font-size="13" font-weight="700" fill="#0f172a">O</text>`,
      350,
      215
    ),
  },
  18: {
    imageName: 'cm_q18_vertical_circle_ke.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="110" r="68" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="175" y1="42" x2="175" y2="178" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="175" y1="110" x2="243" y2="110" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="175" y1="42" x2="118" y2="42" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="243" y1="110" x2="243" y2="68" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="175" y1="178" x2="232" y2="178" stroke="#0f172a" stroke-width="1.7" marker-end="url(#arr)"/>
      <line x1="175" y1="42" x2="175" y2="70" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrRed)"/>
      <line x1="175" y1="178" x2="175" y2="202" stroke="#dc2626" stroke-width="1.6" marker-end="url(#arrRed)"/>
      <text x="175" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="108" y="38" font-size="12" font-weight="700" fill="#0f172a">V_H</text>
      <text x="183" y="62" font-size="12" font-weight="700" fill="#dc2626">mg</text>
      <text x="160" y="114" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="252" y="114" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="251" y="75" font-size="12" font-weight="700" fill="#0f172a">V_m</text>
      <text x="184" y="148" font-size="12" font-weight="700" fill="#0f172a">L</text>
      <text x="160" y="188" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="238" y="182" font-size="12" font-weight="700" fill="#0f172a">V_L</text>
      <text x="183" y="200" font-size="12" font-weight="700" fill="#dc2626">mg</text>`,
      360,
      218
    ),
  },
  24: {
    imageName: 'cm_q24_avg_velocity_120.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="112" r="64" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="175" y1="112" x2="239" y2="112" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="112" x2="143" y2="57" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M 197 112 A 22 22 0 0 0 164 93" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="239" y1="112" x2="239" y2="66" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="143" y1="57" x2="104" y2="79" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="186" y="88" font-size="13" font-weight="700" fill="#dc2626">120°</text>
      <text x="249" y="116" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="142" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="248" y="75" font-size="13" font-weight="700" fill="#0f172a">V</text>
      <text x="93" y="83" font-size="13" font-weight="700" fill="#0f172a">V</text>`,
      350,
      205
    ),
  },
  35: {
    imageName: 'cm_q35_groove_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <ellipse cx="185" cy="48" rx="95" ry="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <rect x="150" y="34" width="22" height="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.5"/>
      <line x1="145" y1="41" x2="122" y2="41" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="108" y="44" font-size="12" font-weight="700" fill="#0f172a">v</text>
      <text x="292" y="52" font-size="11" fill="#475569">Groove</text>

      <!-- (A) N vs v parabolic -->
      <g transform="translate(20,96)">
        <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
        <line x1="16" y1="54" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="54" x2="72" y2="54" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <path d="M 16 54 Q 44 52 64 14" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="20" font-size="9" fill="#0f172a">N</text>
        <text x="64" y="65" font-size="9" fill="#0f172a">v</text>
      </g>
      <!-- (B) N vs v linear -->
      <g transform="translate(108,96)">
        <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
        <line x1="16" y1="54" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="54" x2="72" y2="54" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="54" x2="66" y2="14" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="20" font-size="9" fill="#0f172a">N</text>
        <text x="64" y="65" font-size="9" fill="#0f172a">v</text>
      </g>
      <!-- (C) N constant -->
      <g transform="translate(196,96)">
        <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
        <line x1="16" y1="54" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="54" x2="72" y2="54" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="26" x2="68" y2="26" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="20" font-size="9" fill="#0f172a">N</text>
        <text x="64" y="65" font-size="9" fill="#0f172a">v</text>
      </g>
      <!-- (D) N concave down -->
      <g transform="translate(284,96)">
        <text x="0" y="0" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
        <line x1="16" y1="54" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="54" x2="72" y2="54" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <path d="M 16 54 Q 24 22 66 16" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="20" font-size="9" fill="#0f172a">N</text>
        <text x="64" y="65" font-size="9" fill="#0f172a">v</text>
      </g>`,
      380,
      180
    ),
  },
  36: {
    imageName: 'cm_q36_arc_135_deg.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="108" r="64" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="175" y1="108" x2="239" y2="108" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="108" x2="130" y2="63" stroke="#1d4ed8" stroke-width="1.6"/>
      <path d="M 197 108 A 22 22 0 0 0 159 92" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="180" y="84" font-size="12" font-weight="700" fill="#dc2626">135°</text>
      <text x="247" y="112" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="116" y="58" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="171" y="124" font-size="13" font-weight="700" fill="#0f172a">O</text>`,
      350,
      200
    ),
  },
  39: {
    imageName: 'cm_q39_hemisphere_ratio_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <path d="M 110 28 A 70 70 0 0 0 250 28 Z" fill="none" stroke="#2563eb" stroke-width="2"/>
      <circle cx="180" cy="28" r="4" fill="#1d4ed8"/>
      <circle cx="110" cy="28" r="4.5" fill="#1d4ed8"/>
      <circle cx="119" cy="60" r="4.5" fill="#1d4ed8"/>
      <circle cx="151" cy="89" r="4.5" fill="#1d4ed8"/>
      <line x1="180" y1="28" x2="119" y2="60" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="180" y1="28" x2="151" y2="89" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3,3"/>
      <text x="186" y="22" font-size="11" font-weight="700" fill="#0f172a">O</text>
      <text x="96" y="31" font-size="11" font-weight="700" fill="#0f172a">P</text>
      <text x="102" y="65" font-size="11" font-weight="700" fill="#0f172a">Q</text>
      <text x="148" y="106" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="150" y="42" font-size="10" font-weight="700" fill="#dc2626">α</text>

      <!-- (A) hyperbola down -->
      <g transform="translate(18,125)">
        <text x="0" y="0" font-size="10" font-weight="700" fill="#0f172a">(A)</text>
        <line x1="16" y1="50" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="50" x2="72" y2="50" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <path d="M 22 14 Q 24 44 64 46" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="18" font-size="9" fill="#0f172a">A</text>
        <text x="64" y="61" font-size="9" fill="#0f172a">α</text>
      </g>
      <!-- (B) concave down increasing -->
      <g transform="translate(106,125)">
        <text x="0" y="0" font-size="10" font-weight="700" fill="#0f172a">(B)</text>
        <line x1="16" y1="50" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="50" x2="72" y2="50" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <path d="M 16 50 Q 26 22 66 20" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="18" font-size="9" fill="#0f172a">A</text>
        <text x="64" y="61" font-size="9" fill="#0f172a">α</text>
      </g>
      <!-- (C) horizontal constant -->
      <g transform="translate(194,125)">
        <text x="0" y="0" font-size="10" font-weight="700" fill="#0f172a">(C)</text>
        <line x1="16" y1="50" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="50" x2="72" y2="50" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="28" x2="66" y2="28" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="18" font-size="9" fill="#0f172a">A</text>
        <text x="64" y="61" font-size="9" fill="#0f172a">α</text>
      </g>
      <!-- (D) decreasing concave down -->
      <g transform="translate(282,125)">
        <text x="0" y="0" font-size="10" font-weight="700" fill="#0f172a">(D)</text>
        <line x1="16" y1="50" x2="16" y2="10" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <line x1="16" y1="50" x2="72" y2="50" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
        <path d="M 16 18 Q 52 18 62 50" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="7" y="18" font-size="9" fill="#0f172a">A</text>
        <text x="64" y="61" font-size="9" fill="#0f172a">α</text>
      </g>`,
      380,
      200
    ),
  },
  47: {
    imageName: 'cm_q47_radius_velocity_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) linear -->
      <g transform="translate(24,18)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="112" y2="20" stroke="#2563eb" stroke-width="2.2"/>
        <text x="23" y="22" font-size="11" font-style="italic" fill="#0f172a">r</text>
        <text x="122" y="86" font-size="11" font-style="italic" fill="#0f172a">v</text>
      </g>
      <!-- (B) 1/v^2 hyperbola -->
      <g transform="translate(200,18)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <path d="M 40 20 Q 48 64 118 70" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="23" y="22" font-size="11" font-style="italic" fill="#0f172a">r</text>
        <text x="122" y="86" font-size="11" font-style="italic" fill="#0f172a">v</text>
      </g>
      <!-- (C) v^2 parabola -->
      <g transform="translate(24,116)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <path d="M 34 74 Q 95 72 114 20" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="23" y="22" font-size="11" font-style="italic" fill="#0f172a">r</text>
        <text x="122" y="86" font-size="11" font-style="italic" fill="#0f172a">v</text>
      </g>
      <!-- (D) concave down -->
      <g transform="translate(200,116)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <path d="M 34 26 Q 108 24 114 74" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="23" y="22" font-size="11" font-style="italic" fill="#0f172a">r</text>
        <text x="122" y="86" font-size="11" font-style="italic" fill="#0f172a">v</text>
      </g>`,
      370,
      215
    ),
  },
  48: {
    imageName: 'cm_q48_racecar_flat_arc.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <path d="M 132 32 A 76 76 0 1 1 132 184" fill="none" stroke="#0f172a" stroke-width="2"/>
      <path d="M 150 56 A 52 52 0 1 1 150 160" fill="none" stroke="#64748b" stroke-width="1.4"/>
      <circle cx="150" cy="108" r="3" fill="#0f172a"/>
      <line x1="150" y1="108" x2="215" y2="62" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="188" y="96" font-size="13" font-weight="700" fill="#0f172a">R</text>
      <circle cx="176" cy="36" r="3.5" fill="#1d4ed8"/>
      <path d="M 162 40 L 146 47" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="174" y="24" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">v</text>`,
      340,
      205
    ),
  },
  53: {
    imageName: 'cm_q53_parabola_bead.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="175" y1="22" x2="175" y2="188" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="65" y1="154" x2="285" y2="154" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <path d="M 90 36 Q 175 272 260 36" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="175" y1="95" x2="227" y2="95" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <circle cx="227" cy="95" r="5.5" fill="#1d4ed8"/>
      <path d="M 163 44 C 169 50 181 50 187 44" fill="none" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="193" y="47" font-size="13" font-weight="700" fill="#0f172a">ω</text>
      <text x="184" y="26" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">y</text>
      <text x="290" y="158" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">x</text>
      <text x="181" y="169" font-size="12" font-weight="700" fill="#0f172a">O</text>
      <text x="236" y="99" font-size="13" font-weight="700" fill="#0f172a">P(a, b)</text>`,
      350,
      200
    ),
  },
  56: {
    imageName: 'cm_q56_rotating_ring_bead.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="175" y1="18" x2="175" y2="198" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="175" cy="108" r="68" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <ellipse cx="175" cy="144" rx="58" ry="11" fill="none" stroke="#64748b" stroke-width="1.4"/>
      <line x1="175" y1="108" x2="132" y2="55" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)"/>
      <circle cx="233" cy="144" r="5" fill="#1d4ed8"/>
      <line x1="175" y1="144" x2="233" y2="144" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arrRed)"/>
      <path d="M 162 28 C 169 34 181 34 188 28" fill="none" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="194" y="29" font-size="13" font-weight="700" fill="#0f172a">ω</text>
      <text x="181" y="54" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="181" y="189" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="181" y="114" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="150" y="92" font-size="12" font-weight="700" fill="#0f172a">r</text>
      <text x="198" y="159" font-size="11" font-weight="700" fill="#dc2626">r/2</text>
      <text x="243" y="149" font-size="13" font-weight="700" fill="#0f172a">P</text>`,
      350,
      210
    ),
  },
  60: {
    imageName: 'cm_q60_conical_pendulum.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="180" y1="22" x2="180" y2="165" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arr)"/>
      <line x1="180" y1="48" x2="108" y2="165" stroke="#0f172a" stroke-width="2.2"/>
      <ellipse cx="180" cy="165" rx="72" ry="18" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4,3"/>
      <line x1="180" y1="165" x2="108" y2="165" stroke="#0f172a" stroke-width="1.3" stroke-dasharray="3,3"/>
      <circle cx="108" cy="165" r="5" fill="#1d4ed8"/>
      <circle cx="180" cy="165" r="3.5" fill="#0f172a"/>
      <path d="M 180 80 A 32 32 0 0 1 163 75" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="186" y="29" font-size="13" font-weight="700" fill="#0f172a">Z</text>
      <text x="186" y="54" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="163" y="96" font-size="12" font-weight="700" fill="#dc2626">θ</text>
      <text x="186" y="168" font-size="13" font-weight="700" fill="#0f172a">C</text>`,
      350,
      205
    ),
  },
  62: {
    imageName: 'cm_q62_accel_vs_radius_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <!-- (A) constant -->
      <g transform="translate(24,18)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="34" x2="118" y2="34" stroke="#2563eb" stroke-width="2.2"/>
        <text x="22" y="42" font-size="11" font-style="italic" fill="#0f172a">a</text>
        <text x="80" y="88" font-size="11" font-style="italic" fill="#0f172a">r</text>
      </g>
      <!-- (B) linear -->
      <g transform="translate(200,18)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="106" y2="20" stroke="#2563eb" stroke-width="2.2"/>
        <text x="22" y="42" font-size="11" font-style="italic" fill="#0f172a">a</text>
        <text x="80" y="88" font-size="11" font-style="italic" fill="#0f172a">r</text>
      </g>
      <!-- (C) hyperbola a = v^2/r -->
      <g transform="translate(24,116)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <path d="M 40 20 Q 48 64 118 70" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="22" y="42" font-size="11" font-style="italic" fill="#0f172a">a</text>
        <text x="80" y="88" font-size="11" font-style="italic" fill="#0f172a">r</text>
      </g>
      <!-- (D) concave down -->
      <g transform="translate(200,116)">
        <text x="0" y="10" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
        <line x1="34" y1="74" x2="34" y2="14" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <line x1="34" y1="74" x2="128" y2="74" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
        <path d="M 34 74 Q 44 26 116 22" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="22" y="42" font-size="11" font-style="italic" fill="#0f172a">a</text>
        <text x="80" y="88" font-size="11" font-style="italic" fill="#0f172a">r</text>
      </g>`,
      370,
      215
    ),
  },
  63: {
    imageName: 'cm_q63_semicircular_track.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <path d="M 85 156 A 90 90 0 0 1 265 156 Z" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="175" y1="45" x2="175" y2="180" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,3"/>
      <line x1="175" y1="156" x2="218" y2="77" stroke="#1d4ed8" stroke-width="1.6"/>
      <line x1="175" y1="156" x2="246" y2="102" stroke="#dc2626" stroke-width="1.6"/>
      <path d="M 175 112 A 44 44 0 0 1 196 118" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <path d="M 216 156 A 41 41 0 0 0 208 131" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <circle cx="218" cy="77" r="4.5" fill="#1d4ed8"/>
      <circle cx="246" cy="102" r="4.5" fill="#dc2626"/>
      <text x="222" y="69" font-size="13" font-weight="700" fill="#0f172a">X</text>
      <text x="255" y="102" font-size="13" font-weight="700" fill="#0f172a">Y</text>
      <text x="169" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="184" y="106" font-size="12" font-weight="700" fill="#1d4ed8">θ</text>
      <text x="220" y="146" font-size="12" font-weight="700" fill="#dc2626">φ</text>`,
      350,
      210
    ),
  },
  67: {
    imageName: 'cm_q67_swept_arc.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="90" y1="175" x2="90" y2="28" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="90" y1="175" x2="265" y2="175" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <path d="M 90 50 A 125 125 0 0 1 215 175" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="90" y1="175" x2="180" y2="88" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <circle cx="180" cy="88" r="4" fill="#1d4ed8"/>
      <text x="90" y="20" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">y</text>
      <text x="76" y="54" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="215" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="275" y="179" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">x</text>
      <text x="76" y="191" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">O</text>
      <text x="188" y="84" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">P(x, y)</text>
      <text x="122" y="132" font-size="12" font-weight="700" fill="#1d4ed8" transform="rotate(-44 122 132)">20 m</text>`,
      340,
      205
    ),
  },
  70: {
    imageName: 'cm_q70_conical_pendulum_tension.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="120" y1="22" x2="230" y2="22" stroke="#0f172a" stroke-width="2.2"/>
      <rect x="120" y="14" width="110" height="8" fill="url(#hatch)"/>
      <line x1="175" y1="22" x2="175" y2="170" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
      <line x1="175" y1="22" x2="250" y2="155" stroke="#1d4ed8" stroke-width="2.2"/>
      <ellipse cx="175" cy="155" rx="75" ry="20" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="175" y1="155" x2="250" y2="155" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <circle cx="250" cy="155" r="5" fill="#1d4ed8"/>
      <line x1="250" y1="155" x2="215" y2="93" stroke="#dc2626" stroke-width="2" marker-end="url(#arrRed)"/>
      <path d="M 175 62 A 40 40 0 0 0 194 57" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <text x="180" y="54" font-size="12" font-weight="700" fill="#0f172a">θ</text>
      <text x="220" y="74" font-size="13" font-weight="700" fill="#0f172a">L</text>
      <text x="204" y="102" font-size="13" font-weight="700" fill="#dc2626">T</text>
      <text x="212" y="194" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">R</text>`,
      350,
      208
    ),
  },
  75: {
    imageName: 'cm_q75_park_sector_opqo.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="175" cy="108" r="66" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="175" y1="108" x2="241" y2="108" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="175" y1="108" x2="175" y2="42" stroke="#1d4ed8" stroke-width="1.8"/>
      <circle cx="175" cy="108" r="4" fill="#1d4ed8"/>
      <path d="M 200 108 L 214 108" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <path d="M 225 65 L 216 56" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <path d="M 175 70 L 175 86" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="158" y="114" font-size="14" font-weight="700" fill="#0f172a">O</text>
      <text x="249" y="113" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="175" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Q</text>`,
      350,
      195
    ),
  },
  78: {
    imageName: 'cm_q78_hemisphere_block_slide.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <path d="M 70 154 A 86 86 0 0 1 242 154" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="50" y1="154" x2="310" y2="154" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="136" y="46" width="40" height="22" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 183 54 Q 198 62 204 75" fill="none" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="156" y1="68" x2="156" y2="154" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="156" y1="154" x2="225" y2="104" stroke="#1d4ed8" stroke-width="1.7"/>
      <line x1="225" y1="104" x2="225" y2="180" stroke="#64748b" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="156" y1="68" x2="296" y2="68" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="225" y1="104" x2="296" y2="104" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="274" y1="68" x2="274" y2="104" stroke="#0f172a" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <line x1="274" y1="104" x2="274" y2="154" stroke="#0f172a" stroke-width="1.3" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <path d="M 192 154 A 36 36 0 0 0 185 133" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="142" y="114" font-size="13" font-weight="700" fill="#0f172a">R</text>
      <text x="150" y="171" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="197" y="147" font-size="12" font-weight="700" fill="#dc2626">θ</text>
      <text x="231" y="99" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="282" y="90" font-size="12" font-weight="700" fill="#0f172a">(R − h)</text>
      <text x="282" y="134" font-size="13" font-weight="700" fill="#0f172a">h</text>`,
      360,
      200
    ),
  },
};
