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
  <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
  </pattern>
</defs>
`;

export const COM_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  2: {
    imageName: 'com_q2_triangle_masses.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="180" y1="42" x2="55" y2="178" stroke="#0f172a" stroke-width="2"/>
      <line x1="180" y1="42" x2="305" y2="178" stroke="#0f172a" stroke-width="2"/>
      <line x1="55" y1="178" x2="305" y2="178" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
      <line x1="180" y1="42" x2="180" y2="178" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,4"/>
      <circle cx="180" cy="42" r="7" fill="#0f172a"/>
      <circle cx="55" cy="178" r="6" fill="#0f172a"/>
      <circle cx="305" cy="178" r="6" fill="#0f172a"/>
      <circle cx="180" cy="110" r="3.5" fill="#dc2626"/>
      <path d="M 164 59 A 24 24 0 0 0 196 59" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="180" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">15 kg</text>
      <text x="180" y="79" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">120°</text>
      <text x="102" y="102" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">10 m</text>
      <text x="258" y="102" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">10 m</text>
      <text x="193" y="114" font-size="13" font-weight="700" fill="#dc2626">P</text>
      <text x="55" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2 kg</text>
      <text x="305" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">3 kg</text>`,
      360,
      215
    ),
  },
  3: {
    imageName: 'com_q3_pulley.svg',
    image: svgDataUri(
      `
      <line x1="120" y1="22" x2="240" y2="22" stroke="#0f172a" stroke-width="3"/>
      <line x1="180" y1="22" x2="180" y2="65" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="180" cy="70" r="24" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="180" cy="70" r="4" fill="#0f172a"/>
      <line x1="156" y1="70" x2="156" y2="150" stroke="#0f172a" stroke-width="2"/>
      <line x1="204" y1="70" x2="204" y2="150" stroke="#0f172a" stroke-width="2"/>
      <rect x="138" y="150" width="36" height="32" rx="3" fill="#bbf7d0" stroke="#0f172a" stroke-width="2"/>
      <rect x="188" y="150" width="32" height="28" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
      <line x1="120" y1="150" x2="240" y2="150" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="156" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2 kg</text>
      <text x="204" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">1 kg</text>`,
      360,
      215
    ),
  },
  6: {
    imageName: 'com_q6_pendulum_loop.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="125" y1="28" x2="125" y2="178" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
      <line x1="125" y1="28" x2="50" y2="103" stroke="#2563eb" stroke-width="2"/>
      <circle cx="125" cy="28" r="3.5" fill="#0f172a"/>
      <text x="133" y="31" font-size="13" font-weight="700" fill="#0f172a">P</text>
      <path d="M 103 50 A 30 30 0 0 0 125 58" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="100" y="72" font-size="12" font-weight="600" fill="#dc2626">60°</text>
      <text x="72" y="60" font-size="12" font-weight="600" fill="#0f172a">1 m</text>
      <circle cx="50" cy="103" r="10" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <text x="50" y="107" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">m</text>
      <text x="32" y="107" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <line x1="40" y1="184" x2="265" y2="184" stroke="#0f172a" stroke-width="2"/>
      <circle cx="125" cy="174" r="10" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <text x="125" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">m</text>
      <text x="104" y="178" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <circle cx="255" cy="142" r="42" fill="none" stroke="#2563eb" stroke-width="2"/>
      <circle cx="255" cy="142" r="2.5" fill="#0f172a"/>
      <line x1="255" y1="142" x2="297" y2="142" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="275" y="156" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <circle cx="213" cy="142" r="3.5" fill="#dc2626"/>
      <text x="197" y="146" font-size="13" font-weight="700" fill="#dc2626">Q</text>`,
      360,
      205
    ),
  },
  8: {
    imageName: 'com_q8_bent_rod.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="75" y1="185" x2="75" y2="25" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="75" y1="185" x2="260" y2="185" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <path d="M 75 55 L 85 55 L 85 175 L 185 175 L 185 185 L 75 185 Z" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <text x="64" y="30" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">y</text>
      <text x="266" y="190" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">x</text>
      <text x="48" y="122" font-size="14" font-weight="700" fill="#0f172a">3L</text>
      <text x="130" y="205" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2L</text>`,
      320,
      215
    ),
  },
  9: {
    imageName: 'com_q9_spring_blocks.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="25" y1="145" x2="335" y2="145" stroke="#0f172a" stroke-width="2"/>
      <rect x="45" y="95" width="54" height="50" fill="#e0f2fe" stroke="#2563eb" stroke-width="2"/>
      <text x="72" y="125" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">A</text>
      <text x="72" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">m₁ = 10 kg</text>
      <line x1="104" y1="120" x2="142" y2="120" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="123" y="109" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#2563eb">v</text>
      <path d="M 162 120 L 170 105 L 180 135 L 190 105 L 200 135 L 210 105 L 220 135 L 230 105 L 238 120 L 250 120" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="202" y="168" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">k = 3000 N/m</text>
      <rect x="250" y="95" width="54" height="50" fill="#e0f2fe" stroke="#2563eb" stroke-width="2"/>
      <text x="277" y="125" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">B</text>
      <text x="277" y="82" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">m₂ = 5 kg</text>`,
      360,
      190
    ),
  },
  10: {
    imageName: 'com_q10_three_spheres.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="25" y1="115" x2="335" y2="115" stroke="#94a3b8" stroke-width="1.5"/>
      <circle cx="75" cy="95" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="175" cy="95" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="275" cy="95" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="95" y1="95" x2="128" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="195" y1="95" x2="225" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="295" y1="95" x2="328" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="75" y="62" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">A</text>
      <text x="175" y="62" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">B</text>
      <text x="275" y="62" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">C</text>
      <text x="75" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">v_A = 5 m/s</text>
      <text x="175" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">v_B = 2 m/s</text>
      <text x="275" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">v_C = 4 m/s</text>`,
      360,
      165
    ),
  },
  11: {
    imageName: 'com_q11_pendulum_collision.svg',
    image: svgDataUri(
      `
      <line x1="95" y1="25" x2="95" y2="170" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="95" y1="35" x2="205" y2="115" stroke="#2563eb" stroke-width="2"/>
      <path d="M 95 72 A 37 37 0 0 0 125 57" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="118" y="80" font-size="13" font-weight="600" fill="#dc2626">60°</text>
      <circle cx="212" cy="120" r="11" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <text x="234" y="122" font-size="14" font-weight="700" fill="#0f172a">A (m)</text>
      <line x1="50" y1="170" x2="265" y2="170" stroke="#0f172a" stroke-width="2"/>
      <circle cx="95" cy="160" r="9" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
      <text x="108" y="162" font-size="13" font-weight="700" fill="#0f172a">B (m/2)</text>
      <text x="155" y="65" font-size="13" font-weight="600" fill="#0f172a">R</text>`,
      320,
      195
    ),
  },
  12: {
    imageName: 'com_q12_variable_plate.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="170" x2="65" y2="22" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="65" y1="170" x2="245" y2="170" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="65" y="55" width="135" height="115" fill="#e0f2fe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2"/>
      <text x="74" y="32" font-size="14" font-weight="700" fill="#0f172a">y</text>
      <text x="252" y="175" font-size="14" font-weight="700" fill="#0f172a">x</text>
      <text x="48" y="182" font-size="14" font-weight="700" fill="#0f172a">O</text>
      <text x="132" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">a</text>
      <text x="212" y="116" font-size="14" font-weight="700" fill="#0f172a">b</text>
      <text x="132" y="210" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">fig - x</text>`,
      300,
      220
    ),
  },
  23: {
    imageName: 'com_q23_impulse_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <g transform="translate(20,10)">
        <line x1="35" y1="80" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="35" y1="80" x2="135" y2="80" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <polygon points="35,80 75,30 115,80" fill="#bfdbfe" fill-opacity="0.5" stroke="#dc2626" stroke-width="2"/>
        <text x="8" y="18" font-size="11" font-weight="700" fill="#0f172a">F(N)</text>
        <text x="12" y="34" font-size="11" font-weight="600" fill="#0f172a">0.5</text>
        <text x="24" y="88" font-size="11" fill="#0f172a">0</text>
        <text x="110" y="94" font-size="11" font-weight="600" fill="#0f172a">1.0</text>
        <text x="136" y="84" font-size="11" font-weight="700" fill="#0f172a">t(s)</text>
        <text x="75" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Fig (a)</text>
      </g>
      <g transform="translate(185,10)">
        <line x1="35" y1="80" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="35" y1="80" x2="135" y2="80" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <rect x="35" y="30" width="80" height="50" fill="#bfdbfe" fill-opacity="0.5" stroke="#dc2626" stroke-width="2"/>
        <text x="8" y="18" font-size="11" font-weight="700" fill="#0f172a">F(N)</text>
        <text x="12" y="34" font-size="11" font-weight="600" fill="#0f172a">0.5</text>
        <text x="24" y="88" font-size="11" fill="#0f172a">0</text>
        <text x="110" y="94" font-size="11" font-weight="600" fill="#0f172a">2.0</text>
        <text x="136" y="84" font-size="11" font-weight="700" fill="#0f172a">t(s)</text>
        <text x="75" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Fig (b)</text>
      </g>
      <g transform="translate(20,122)">
        <line x1="35" y1="80" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="35" y1="80" x2="135" y2="80" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <polygon points="35,80 75,20 115,80" fill="#bfdbfe" fill-opacity="0.5" stroke="#dc2626" stroke-width="2"/>
        <text x="8" y="18" font-size="11" font-weight="700" fill="#0f172a">F(N)</text>
        <text x="5" y="25" font-size="11" font-weight="600" fill="#0f172a">0.75</text>
        <text x="24" y="88" font-size="11" fill="#0f172a">0</text>
        <text x="110" y="94" font-size="11" font-weight="600" fill="#0f172a">1.0</text>
        <text x="136" y="84" font-size="11" font-weight="700" fill="#0f172a">t(s)</text>
        <text x="75" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Fig (c)</text>
      </g>
      <g transform="translate(185,122)">
        <line x1="35" y1="80" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="35" y1="80" x2="135" y2="80" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <polygon points="35,80 75,30 115,80" fill="#bfdbfe" fill-opacity="0.5" stroke="#dc2626" stroke-width="2"/>
        <text x="8" y="18" font-size="11" font-weight="700" fill="#0f172a">F(N)</text>
        <text x="12" y="34" font-size="11" font-weight="600" fill="#0f172a">0.5</text>
        <text x="24" y="88" font-size="11" fill="#0f172a">0</text>
        <text x="110" y="94" font-size="11" font-weight="600" fill="#0f172a">2.0</text>
        <text x="136" y="84" font-size="11" font-weight="700" fill="#0f172a">t(s)</text>
        <text x="75" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Fig (d)</text>
      </g>`,
      360,
      240
    ),
  },
  26: {
    imageName: 'com_q26_quadrant_track.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="30" x2="65" y2="165" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="65" y1="35" x2="185" y2="35" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrBlue)" marker-start="url(#arrBlue)"/>
      <line x1="185" y1="30" x2="185" y2="155" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
      <text x="125" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">20 cm</text>
      <path d="M 65 35 A 120 120 0 0 0 185 155" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="165" y1="155" x2="310" y2="155" stroke="#0f172a" stroke-width="2"/>
      <circle cx="65" cy="40" r="6" fill="#2563eb"/>
      <text x="48" y="45" font-size="13" font-weight="700" fill="#0f172a">P</text>
      <circle cx="185" cy="148" r="6" fill="#dc2626"/>
      <text x="195" y="145" font-size="13" font-weight="700" fill="#0f172a">Q</text>
      <line x1="210" y1="145" x2="245" y2="145" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="252" y="149" font-size="13" font-weight="700" fill="#0f172a">v = ?</text>`,
      340,
      185
    ),
  },
  27: {
    imageName: 'com_q27_momentum_time.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="55" y1="175" x2="55" y2="20" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="55" y1="175" x2="315" y2="175" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <polyline points="55,175 95,85 245,55 280,175" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="95" y1="85" x2="95" y2="175" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="245" y1="55" x2="245" y2="175" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="40" y="28" font-size="14" font-weight="700" fill="#0f172a">p</text>
      <text x="322" y="180" font-size="14" font-weight="700" fill="#0f172a">t</text>
      <text x="95" y="192" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">t₁</text>
      <text x="245" y="192" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">t₂</text>
      <text x="280" y="192" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">t₃</text>
      <circle cx="80" cy="118" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="80" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">a</text>
      <circle cx="170" cy="70" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="170" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">b</text>
      <circle cx="272" cy="115" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="272" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">c</text>`,
      350,
      205
    ),
  },
  33: {
    imageName: 'com_q33_spring_blocks.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="35" y="55" width="76" height="44" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <text x="73" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">250 g</text>
      <path d="M 111 77 L 122 77 L 130 60 L 140 94 L 150 60 L 160 94 L 170 60 L 180 94 L 190 60 L 200 94 L 208 77 L 220 77" fill="none" stroke="#2563eb" stroke-width="2"/>
      <rect x="220" y="55" width="76" height="44" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <text x="258" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">250 g</text>
      <line x1="35" y1="42" x2="10" y2="42" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
      <text x="18" y="34" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">v</text>
      <line x1="296" y1="42" x2="322" y2="42" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
      <text x="312" y="34" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">v</text>`,
      340,
      125
    ),
  },
  43: {
    imageName: 'com_q43_three_blocks.svg',
    image: svgDataUri(
      `
      <line x1="30" y1="120" x2="310" y2="120" stroke="#0f172a" stroke-width="2"/>
      <rect x="55" y="75" width="44" height="45" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="77" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="77" y="103" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <rect x="135" y="75" width="52" height="45" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="161" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="161" y="103" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2m</text>
      <rect x="215" y="75" width="52" height="45" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="241" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <text x="241" y="103" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2m</text>`,
      340,
      145
    ),
  },
  44: {
    imageName: 'com_q44_wall_collisions.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <g transform="translate(10,0)">
        <line x1="120" y1="25" x2="120" y2="165" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="20" y1="95" x2="135" y2="95" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="40" y1="95" x2="115" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
        <text x="72" y="82" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">u</text>
        <text x="128" y="28" font-size="12" font-weight="700" fill="#0f172a">Y</text>
        <text x="128" y="168" font-size="12" font-weight="700" fill="#0f172a">Y'</text>
        <text x="10" y="99" font-size="12" font-weight="700" fill="#0f172a">X'</text>
        <text x="140" y="99" font-size="12" font-weight="700" fill="#0f172a">X</text>
        <text x="75" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ball (a)</text>
      </g>
      <g transform="translate(175,0)">
        <line x1="120" y1="25" x2="120" y2="165" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="20" y1="95" x2="135" y2="95" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="65" y1="40" x2="120" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
        <line x1="120" y1="95" x2="65" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#arr)"/>
        <text x="78" y="87" font-size="12" font-weight="700" fill="#0f172a">45°</text>
        <text x="128" y="28" font-size="12" font-weight="700" fill="#0f172a">Y</text>
        <text x="128" y="168" font-size="12" font-weight="700" fill="#0f172a">Y'</text>
        <text x="10" y="99" font-size="12" font-weight="700" fill="#0f172a">X'</text>
        <text x="140" y="99" font-size="12" font-weight="700" fill="#0f172a">X</text>
        <text x="75" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ball (b)</text>
      </g>`,
      350,
      200
    ),
  },
  47: {
    imageName: 'com_q47_three_blocks_spring.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="25" y1="115" x2="335" y2="115" stroke="#0f172a" stroke-width="2"/>
      <rect x="40" y="80" width="44" height="35" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="62" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="62" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <line x1="90" y1="97" x2="122" y2="97" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="106" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">v</text>
      <rect x="135" y="80" width="44" height="35" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="157" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="157" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <path d="M 179 97 L 188 97 L 194 84 L 202 110 L 210 84 L 218 110 L 226 84 L 234 110 L 242 97 L 252 97" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="215" y="74" text-anchor="middle" font-size="12" font-weight="600" fill="#0f172a">K</text>
      <rect x="252" y="80" width="44" height="35" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="274" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="274" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>`,
      350,
      140
    ),
  },
  48: {
    imageName: 'com_q48_ballistic_pendulum.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="25" x2="230" y2="25" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="85" y1="25" x2="85" y2="145" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="165" y1="25" x2="165" y2="145" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="85" y1="25" x2="145" y2="122" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="165" y1="25" x2="225" y2="122" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="75" y="145" width="100" height="32" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="125" y="166" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">M</text>
      <rect x="135" y="122" width="100" height="32" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="255" y1="138" x2="255" y2="162" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="266" y="154" font-size="13" font-weight="700" fill="#0f172a">h</text>
      <circle cx="42" cy="161" r="4" fill="#dc2626"/>
      <line x1="48" y1="161" x2="72" y2="161" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="38" y="150" font-size="12" font-weight="700" fill="#0f172a">m, v</text>`,
      310,
      195
    ),
  },
  50: {
    imageName: 'com_q50_disc_hole.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="20" x2="65" y2="205" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      <line x1="45" y1="115" x2="265" y2="115" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      <circle cx="145" cy="115" r="80" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <circle cx="185" cy="115" r="40" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <line x1="145" y1="115" x2="100" y2="115" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="185" y1="115" x2="213" y2="87" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="48" y="28" font-size="13" font-weight="700" fill="#2563eb">Y-axis</text>
      <text x="245" y="133" font-size="13" font-weight="700" fill="#2563eb">X-axis</text>
      <text x="48" y="128" font-size="14" font-weight="700" fill="#2563eb">O</text>
      <text x="108" y="130" font-size="13" font-weight="700" fill="#0f172a">a</text>
      <text x="195" y="112" font-size="13" font-weight="700" fill="#0f172a">a/2</text>`,
      310,
      220
    ),
  },
  53: {
    imageName: 'com_q53_blocks_chain.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="20" y1="108" x2="340" y2="108" stroke="#0f172a" stroke-width="2"/>
      <rect x="30" y="72" width="36" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <line x1="48" y1="62" x2="88" y2="62" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="92" y="66" font-size="13" font-weight="700" fill="#0f172a">v</text>
      <text x="48" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <rect x="92" y="72" width="36" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <text x="110" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <rect x="150" y="72" width="36" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <text x="168" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2m</text>
      <rect x="210" y="72" width="36" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <text x="228" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">4m</text>
      <rect x="274" y="72" width="36" height="36" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <text x="292" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">8m</text>`,
      355,
      145
    ),
  },
  59: {
    imageName: 'com_q59_sphere_cavity.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="150" cy="110" r="82" fill="url(#hatch)" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="176" cy="110" r="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="150" y1="110" x2="150" y2="28" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="176" y1="110" x2="176" y2="54" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="120" cy="110" r="3" fill="#dc2626"/>
      <circle cx="150" cy="110" r="3" fill="#0f172a"/>
      <circle cx="176" cy="110" r="3" fill="#0f172a"/>
      <text x="158" y="55" font-size="13" font-weight="700" fill="#0f172a">R</text>
      <text x="183" y="84" font-size="13" font-weight="700" fill="#0f172a">1</text>
      <text x="110" y="127" font-size="13" font-weight="700" fill="#dc2626">G</text>
      <text x="146" y="127" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="172" y="127" font-size="13" font-weight="700" fill="#0f172a">O</text>`,
      300,
      220
    ),
  },
  61: {
    imageName: 'com_q61_flag_lamina.svg',
    image: svgDataUri(
      `
      <polygon points="85,175 145,175 145,75 205,75 205,35 85,35" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
      <text x="72" y="25" font-size="13" font-weight="700" fill="#0f172a">(0, 3)</text>
      <text x="200" y="25" font-size="13" font-weight="700" fill="#0f172a">(2, 3)</text>
      <text x="212" y="80" font-size="13" font-weight="700" fill="#0f172a">(2, 2)</text>
      <text x="150" y="92" font-size="13" font-weight="700" fill="#0f172a">(1, 2)</text>
      <text x="145" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(1, 0)</text>
      <text x="78" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(0, 0)</text>`,
      290,
      210
    ),
  },
  62: {
    imageName: 'com_q62_right_triangle.svg',
    image: svgDataUri(
      `
      <polygon points="95,45 95,165 215,165" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="95" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">2.5 kg</text>
      <text x="64" y="110" font-size="13" font-weight="600" fill="#0f172a">4 cm</text>
      <text x="166" y="102" font-size="13" font-weight="600" fill="#0f172a">5 cm</text>
      <text x="155" y="186" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">3 cm</text>
      <text x="72" y="182" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1.0 kg</text>
      <text x="235" y="170" font-size="14" font-weight="700" fill="#0f172a">1.5 kg</text>`,
      310,
      200
    ),
  },
  63: {
    imageName: 'com_q63_equilateral_triangle.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="95" y1="165" x2="95" y2="20" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="75" y1="165" x2="265" y2="165" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <polygon points="95,165 215,165 155,61" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="155" y1="61" x2="155" y2="165" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4,3"/>
      <circle cx="95" cy="165" r="4" fill="#0f172a"/>
      <circle cx="215" cy="165" r="4" fill="#0f172a"/>
      <circle cx="155" cy="61" r="4" fill="#0f172a"/>
      <text x="82" y="28" font-size="13" font-weight="700" fill="#0f172a">Y</text>
      <text x="272" y="170" font-size="13" font-weight="700" fill="#0f172a">X</text>
      <text x="155" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₃ = 150 g</text>
      <text x="48" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">50 g = m₁</text>
      <text x="226" y="154" font-size="12" font-weight="700" fill="#0f172a">m₂ = 100 g</text>
      <text x="115" y="156" font-size="11" font-weight="600" fill="#dc2626">60°</text>
      <text x="155" y="182" text-anchor="middle" font-size="11" fill="#0f172a">0.5 m</text>
      <text x="215" y="182" text-anchor="middle" font-size="11" fill="#0f172a">1 m</text>`,
      310,
      200
    ),
  },
  65: {
    imageName: 'com_q65_2d_collision.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="160" y1="20" x2="160" y2="200" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="40" y1="110" x2="280" y2="110" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5,4"/>
      <line x1="90" y1="68" x2="156" y2="107" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="102" y1="168" x2="156" y2="114" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="160" y1="110" x2="230" y2="68" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="160" y1="110" x2="215" y2="165" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <circle cx="84" cy="64" r="6" fill="#0f172a"/>
      <circle cx="96" cy="174" r="8" fill="#0f172a"/>
      <circle cx="238" cy="63" r="8" fill="#0f172a"/>
      <circle cx="222" cy="172" r="6" fill="#0f172a"/>
      <text x="72" y="52" font-size="13" font-weight="700" fill="#0f172a">M</text>
      <text x="122" y="75" font-size="12" font-weight="700" fill="#0f172a">10 m/s</text>
      <text x="115" y="105" font-size="11" font-weight="600" fill="#dc2626">30°</text>
      <text x="120" y="130" font-size="11" font-weight="600" fill="#dc2626">45°</text>
      <text x="75" y="192" font-size="13" font-weight="700" fill="#0f172a">2M</text>
      <text x="132" y="168" font-size="12" font-weight="700" fill="#0f172a">5 m/s</text>
      <text x="242" y="50" font-size="13" font-weight="700" fill="#0f172a">2M</text>
      <text x="200" y="72" font-size="12" font-weight="700" fill="#2563eb">v₁</text>
      <text x="195" y="103" font-size="11" font-weight="600" fill="#dc2626">30°</text>
      <text x="184" y="132" font-size="11" font-weight="600" fill="#dc2626">45°</text>
      <text x="234" y="182" font-size="13" font-weight="700" fill="#0f172a">M</text>
      <text x="198" y="164" font-size="12" font-weight="700" fill="#2563eb">v₂</text>`,
      320,
      215
    ),
  },
  69: {
    imageName: 'com_q69_momentum_height_graphs.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <g transform="translate(15,10)">
        <line x1="40" y1="88" x2="40" y2="10" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="20" y1="49" x2="130" y2="49" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <path d="M 40 20 Q 95 49 40 78" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
        <text x="45" y="18" font-size="11" font-weight="700" fill="#0f172a">p</text>
        <text x="128" y="61" font-size="11" font-weight="700" fill="#0f172a">h</text>
        <text x="30" y="60" font-size="10" fill="#0f172a">O</text>
        <polygon points="62,28 56,22 65,24" fill="#2563eb"/>
        <polygon points="62,70 65,74 56,76" fill="#2563eb"/>
      </g>
      <g transform="translate(175,10)">
        <line x1="40" y1="88" x2="40" y2="10" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="20" y1="49" x2="130" y2="49" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <polyline points="40,18 90,49 40,80" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
        <text x="45" y="18" font-size="11" font-weight="700" fill="#0f172a">p</text>
        <text x="128" y="61" font-size="11" font-weight="700" fill="#0f172a">h</text>
        <text x="30" y="60" font-size="10" fill="#0f172a">O</text>
      </g>
      <g transform="translate(15,112)">
        <line x1="40" y1="88" x2="40" y2="10" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="20" y1="49" x2="130" y2="49" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <polyline points="40,18 90,49 40,80" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
        <text x="45" y="18" font-size="11" font-weight="700" fill="#0f172a">p</text>
        <text x="128" y="61" font-size="11" font-weight="700" fill="#0f172a">h</text>
        <text x="30" y="60" font-size="10" fill="#0f172a">O</text>
      </g>
      <g transform="translate(175,112)">
        <line x1="40" y1="88" x2="40" y2="10" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <line x1="20" y1="49" x2="130" y2="49" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
        <path d="M 40 18 Q 105 49 40 80" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <polygon points="73,32 66,27 69,36" fill="#2563eb"/>
        <polygon points="62,67 70,63 67,71" fill="#2563eb"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
        <text x="45" y="18" font-size="11" font-weight="700" fill="#0f172a">p</text>
        <text x="128" y="61" font-size="11" font-weight="700" fill="#0f172a">h</text>
        <text x="30" y="60" font-size="10" fill="#0f172a">O</text>
      </g>`,
      340,
      215
    ),
  },
  70: {
    imageName: 'com_q70_rectangle_cutout.svg',
    image: svgDataUri(
      `
      <rect x="65" y="45" width="180" height="120" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <rect x="155" y="45" width="90" height="60" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="155" y1="45" x2="155" y2="165" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="5,4"/>
      <line x1="65" y1="105" x2="245" y2="105" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="5,4"/>
      <text x="52" y="52" font-size="13" font-weight="700" fill="#0f172a">A</text>
      <text x="65" y="34" text-anchor="middle" font-size="12" fill="#0f172a">(0, b)</text>
      <text x="155" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">H</text>
      <text x="252" y="52" font-size="13" font-weight="700" fill="#0f172a">B</text>
      <text x="245" y="34" text-anchor="middle" font-size="12" fill="#0f172a">(a, b)</text>
      <text x="50" y="110" font-size="13" font-weight="700" fill="#0f172a">E</text>
      <text x="160" y="122" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="163" y="88" font-size="12" font-weight="700" fill="#0f172a">(a/2, b/2)</text>
      <text x="252" y="110" font-size="13" font-weight="700" fill="#0f172a">G</text>
      <text x="52" y="172" font-size="13" font-weight="700" fill="#0f172a">D</text>
      <text x="65" y="188" text-anchor="middle" font-size="12" fill="#0f172a">(0, 0)</text>
      <text x="155" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">F</text>
      <text x="252" y="172" font-size="13" font-weight="700" fill="#0f172a">C</text>
      <text x="245" y="188" text-anchor="middle" font-size="12" fill="#0f172a">(a, 0)</text>`,
      320,
      205
    ),
  },
  72: {
    imageName: 'com_q72_square_accelerations.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="150" y1="195" x2="150" y2="20" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="65" y1="115" x2="245" y2="115" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <rect x="95" y="60" width="110" height="110" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="95" y1="170" x2="55" y2="170" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="58" y="190" font-size="13" font-weight="700" fill="#2563eb">a⃗</text>
      <text x="95" y="188" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <line x1="95" y1="60" x2="95" y2="25" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="103" y="34" font-size="13" font-weight="700" fill="#2563eb">a⃗</text>
      <text x="80" y="65" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <line x1="205" y1="60" x2="242" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="242" y="54" font-size="13" font-weight="700" fill="#2563eb">a⃗</text>
      <text x="212" y="78" font-size="14" font-weight="700" fill="#0f172a">C</text>
      <line x1="205" y1="170" x2="205" y2="205" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="212" y="205" font-size="13" font-weight="700" fill="#2563eb">a⃗</text>
      <text x="215" y="168" font-size="14" font-weight="700" fill="#0f172a">D</text>
      <text x="157" y="26" font-size="14" font-weight="700" fill="#0f172a">Y</text>
      <text x="252" y="120" font-size="14" font-weight="700" fill="#0f172a">X</text>`,
      300,
      220
    ),
  },
  74: {
    imageName: 'com_q74_asymmetric_bar.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="55" y1="155" x2="55" y2="25" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="55" y1="155" x2="305" y2="155" stroke="#64748b" stroke-width="1.5" marker-end="url(#arr)"/>
      <polyline points="55,80 195,80 195,155 265,155" fill="none" stroke="#0f172a" stroke-width="4"/>
      <circle cx="125" cy="155" r="3.5" fill="#0f172a"/>
      <circle cx="195" cy="155" r="3.5" fill="#0f172a"/>
      <circle cx="265" cy="155" r="3.5" fill="#0f172a"/>
      <text x="36" y="122" font-size="15" font-weight="700" fill="#0f172a">L</text>
      <text x="125" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">L</text>
      <text x="195" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">2L</text>
      <text x="265" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">3L</text>`,
      330,
      195
    ),
  },
  79: {
    imageName: 'com_q79_three_blocks.svg',
    image: svgDataUri(
      `
      <line x1="25" y1="125" x2="315" y2="125" stroke="#0f172a" stroke-width="2"/>
      <rect x="55" y="75" width="48" height="50" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <text x="79" y="64" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">A</text>
      <text x="79" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">m</text>
      <rect x="145" y="75" width="48" height="50" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <text x="169" y="64" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">B</text>
      <text x="169" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">m</text>
      <rect x="235" y="75" width="48" height="50" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <text x="259" y="64" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">C</text>
      <text x="259" y="106" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">M</text>`,
      340,
      150
    ),
  },
  83: {
    imageName: 'com_q83_inelastic_angle.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="150" y1="205" x2="150" y2="22" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="40" y1="115" x2="265" y2="115" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="110" y1="184" x2="150" y2="115" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="205" y1="170" x2="150" y2="115" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="150" y1="115" x2="195" y2="38" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arr)"/>
      <text x="145" y="16" font-size="14" font-weight="700" fill="#0f172a">Y</text>
      <text x="272" y="120" font-size="14" font-weight="700" fill="#0f172a">X</text>
      <text x="95" y="182" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="212" y="176" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="200" y="38" font-size="14" font-weight="700" fill="#dc2626">C</text>
      <text x="128" y="148" font-size="11" font-weight="600" fill="#0f172a">30°</text>
      <text x="163" y="148" font-size="11" font-weight="600" fill="#0f172a">45°</text>
      <text x="184" y="106" font-size="13" font-weight="700" fill="#dc2626">θ</text>`,
      310,
      220
    ),
  },
  84: {
    imageName: 'com_q84_bent_wire.svg',
    image: svgDataUri(
      `
      <polyline points="135,45 55,155 275,155" fill="none" stroke="#2563eb" stroke-width="3"/>
      <path d="M 85 155 A 30 30 0 0 0 72 131" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="86" y="142" font-size="14" font-weight="700" fill="#dc2626">60°</text>
      <text x="135" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">A</text>
      <text x="38" y="162" font-size="16" font-weight="700" fill="#0f172a">B</text>
      <text x="285" y="162" font-size="16" font-weight="700" fill="#0f172a">C</text>`,
      320,
      185
    ),
  },
  85: {
    imageName: 'com_q85_beads_rod.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="65" y1="25" x2="65" y2="145" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="275" y1="25" x2="275" y2="145" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="40" y1="145" x2="300" y2="145" stroke="#0f172a" stroke-width="2"/>
      <line x1="65" y1="55" x2="275" y2="55" stroke="#0f172a" stroke-width="2"/>
      <circle cx="95" cy="55" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="122" cy="55" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="185" cy="55" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="215" cy="55" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="245" cy="55" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="95" y1="42" x2="122" y2="42" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      <text x="108" y="34" text-anchor="middle" font-size="12" font-style="italic" font-weight="700" fill="#2563eb">v</text>
      <line x1="68" y1="95" x2="272" y2="95" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
      <text x="170" y="99" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" fill-opacity="1"> L </text>`,
      340,
      165
    ),
  },
  90: {
    imageName: 'com_q90_three_masses_p.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="165" y1="165" x2="165" y2="25" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="40" y1="105" x2="280" y2="105" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="40" y1="105" x2="125" y2="105" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrBlue)"/>
      <line x1="230" y1="40" x2="172" y2="98" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrBlue)"/>
      <line x1="230" y1="170" x2="172" y2="112" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrBlue)"/>
      <text x="152" y="30" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">y</text>
      <text x="286" y="109" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">x</text>
      <text x="152" y="122" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="58" y="125" font-size="13" font-weight="700" fill="#0f172a">m, 3u</text>
      <text x="234" y="42" font-size="13" font-weight="700" fill="#0f172a">2m, 2u</text>
      <text x="234" y="176" font-size="13" font-weight="700" fill="#0f172a">3m, u</text>
      <text x="195" y="96" font-size="11" font-weight="600" fill="#dc2626">60°</text>
      <text x="195" y="122" font-size="11" font-weight="600" fill="#dc2626">60°</text>`,
      320,
      195
    ),
  },
  101: {
    imageName: 'com_q101_spring_blocks.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="20" y1="120" x2="335" y2="120" stroke="#0f172a" stroke-width="2"/>
      <rect x="65" y="70" width="52" height="50" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>
      <text x="91" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m₁</text>
      <line x1="65" y1="95" x2="25" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="22" y="84" font-size="13" font-weight="700" fill="#0f172a">v₁</text>
      <path d="M 117 95 L 130 95 L 138 78 L 148 112 L 158 78 L 168 112 L 178 78 L 188 112 L 198 78 L 208 112 L 216 95 L 228 95" fill="none" stroke="#2563eb" stroke-width="2"/>
      <rect x="228" y="70" width="52" height="50" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>
      <text x="254" y="58" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m₂</text>
      <line x1="280" y1="95" x2="320" y2="95" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="315" y="84" font-size="13" font-weight="700" fill="#0f172a">v₂</text>`,
      355,
      145
    ),
  },
  103: {
    imageName: 'com_q103_xt_sawtooth.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="48" y1="155" x2="48" y2="20" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="48" y1="155" x2="335" y2="155" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <polyline points="48,155 80,65 112,155 144,65 176,155 208,65 240,155 272,65 304,155" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="48" y1="65" x2="272" y2="65" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
      <text x="35" y="70" font-size="12" font-weight="700" fill="#0f172a">2</text>
      <text x="10" y="115" font-size="12" font-weight="700" fill="#0f172a">X (m)</text>
      <text x="48" y="172" text-anchor="middle" font-size="11" fill="#0f172a">0</text>
      <text x="80" y="172" text-anchor="middle" font-size="11" fill="#0f172a">2</text>
      <text x="112" y="172" text-anchor="middle" font-size="11" fill="#0f172a">4</text>
      <text x="144" y="172" text-anchor="middle" font-size="11" fill="#0f172a">6</text>
      <text x="176" y="172" text-anchor="middle" font-size="11" fill="#0f172a">8</text>
      <text x="208" y="172" text-anchor="middle" font-size="11" fill="#0f172a">10</text>
      <text x="240" y="172" text-anchor="middle" font-size="11" fill="#0f172a">12</text>
      <text x="272" y="172" text-anchor="middle" font-size="11" fill="#0f172a">14</text>
      <text x="304" y="172" text-anchor="middle" font-size="11" fill="#0f172a">16</text>
      <text x="176" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">t(s) →</text>`,
      355,
      205
    ),
  },
  105: {
    imageName: 'com_q105_xcm_vs_n.svg',
    image: svgDataUri(
      `
      <g transform="translate(10,10)">
        <line x1="35" y1="88" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="25" y1="80" x2="145" y2="80" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="35" y1="26" x2="140" y2="26" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <path d="M 35 53 Q 65 29 140 27" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(A)</text>
        <text x="40" y="16" font-size="10" font-weight="700" fill="#0f172a">X_CM</text>
        <text x="20" y="30" font-size="10" fill="#0f172a">L</text>
        <text x="12" y="56" font-size="10" fill="#0f172a">L/2</text>
        <text x="148" y="84" font-size="10" font-weight="700" fill="#0f172a">n</text>
      </g>
      <g transform="translate(175,10)">
        <line x1="35" y1="88" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="25" y1="80" x2="145" y2="80" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="35" y1="53" x2="140" y2="53" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(B)</text>
        <text x="40" y="16" font-size="10" font-weight="700" fill="#0f172a">X_CM</text>
        <text x="12" y="56" font-size="10" fill="#0f172a">L/2</text>
        <text x="148" y="84" font-size="10" font-weight="700" fill="#0f172a">n</text>
      </g>
      <g transform="translate(10,115)">
        <line x1="35" y1="88" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="25" y1="80" x2="145" y2="80" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="35" y1="53" x2="140" y2="53" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <path d="M 35 28 Q 70 50 140 52" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(C)</text>
        <text x="40" y="16" font-size="10" font-weight="700" fill="#0f172a">X_CM</text>
        <text x="20" y="30" font-size="10" fill="#0f172a">L</text>
        <text x="12" y="56" font-size="10" fill="#0f172a">L/2</text>
        <text x="148" y="84" font-size="10" font-weight="700" fill="#0f172a">n</text>
      </g>
      <g transform="translate(175,115)">
        <line x1="35" y1="88" x2="35" y2="12" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="25" y1="80" x2="145" y2="80" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="35" y1="26" x2="140" y2="26" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
        <path d="M 35 53 Q 110 49 132 18" fill="none" stroke="#2563eb" stroke-width="2"/>
        <text x="8" y="20" font-size="11" font-weight="700" fill="#0f172a">(D)</text>
        <text x="40" y="16" font-size="10" font-weight="700" fill="#0f172a">X_CM</text>
        <text x="20" y="30" font-size="10" fill="#0f172a">L</text>
        <text x="12" y="56" font-size="10" fill="#0f172a">L/2</text>
        <text x="148" y="84" font-size="10" font-weight="700" fill="#0f172a">n</text>
      </g>`,
      350,
      220
    ),
  },
  111: {
    imageName: 'com_q111_block_wall_spring.svg',
    image: svgDataUri(
      `
      <polyline points="35,140 275,140 275,30" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="65" y="95" width="60" height="45" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <text x="95" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">M</text>
      <path d="M 125 117 L 155 117 L 163 102 L 173 132 L 183 102 L 193 132 L 203 102 L 213 132 L 223 102 L 233 132 L 241 117 L 275 117" fill="none" stroke="#0f172a" stroke-width="2"/>`,
      315,
      165
    ),
  },
  112: {
    imageName: 'com_q112_inelastic_perpendicular.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="38" cy="55" r="5" fill="#0f172a"/>
      <line x1="43" y1="55" x2="88" y2="55" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <text x="64" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <circle cx="145" cy="55" r="5" fill="#0f172a"/>
      <text x="145" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <text x="85" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">Before collision</text>
      <circle cx="220" cy="95" r="5" fill="#0f172a"/>
      <line x1="220" y1="90" x2="220" y2="35" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="234" y="65" font-size="14" font-weight="700" fill="#2563eb">v/√3</text>
      <text x="278" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#475569">After collision</text>`,
      340,
      135
    ),
  },
  113: {
    imageName: 'com_q113_t_shaped_object.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <rect x="65" y="38" width="120" height="10" fill="none" stroke="#0f172a" stroke-width="2"/>
      <rect x="120" y="48" width="10" height="145" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="65" y1="24" x2="185" y2="24" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="125" y="18" text-anchor="middle" font-size="13" font-style="italic" font-weight="700" fill="#0f172a">L</text>
      <line x1="215" y1="48" x2="215" y2="193" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="224" y="124" font-size="13" font-weight="700" fill="#0f172a">2L</text>
      <line x1="55" y1="128" x2="115" y2="128" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="64" y="145" font-size="14" font-weight="700" fill="#2563eb">F⃗</text>
      <text x="105" y="122" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="58" y="64" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="186" y="64" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="136" y="200" font-size="14" font-weight="700" fill="#0f172a">C</text>`,
      280,
      215
    ),
  },
  117: {
    imageName: 'com_q117_notched_plate.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="60" y1="175" x2="60" y2="25" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="60" y1="175" x2="295" y2="175" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <polygon points="60,175 240,175 240,55 180,55 180,115 120,115 120,55 60,55" fill="#bfdbfe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.2"/>
      <text x="36" y="182" font-size="11" font-weight="700" fill="#0f172a">(0, 0)</text>
      <text x="240" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(3, 0)</text>
      <text x="246" y="52" font-size="11" font-weight="700" fill="#0f172a">(3, 2)</text>
      <text x="180" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(2, 2)</text>
      <text x="184" y="128" font-size="11" font-weight="700" fill="#0f172a">(2, 1)</text>
      <text x="115" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">(1, 1)</text>
      <text x="120" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">(1, 2)</text>
      <text x="35" y="58" font-size="11" font-weight="700" fill="#0f172a">(0, 2)</text>`,
      320,
      208
    ),
  },
  129: {
    imageName: 'com_q129_pendulum_bullet.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="150" y1="30" x2="150" y2="145" stroke="#0f172a" stroke-width="2"/>
      <circle cx="150" cy="155" r="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <text x="150" y="184" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1 kg</text>
      <circle cx="48" cy="155" r="4" fill="#0f172a"/>
      <line x1="54" y1="155" x2="128" y2="155" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <text x="90" y="145" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">v</text>
      <text x="48" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">10 g</text>
      <line x1="220" y1="30" x2="220" y2="155" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="232" y="96" font-size="14" font-weight="700" fill="#0f172a">0.5 m</text>`,
      300,
      200
    ),
  },
  132: {
    imageName: 'com_q132_projectile_impulse.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="45" y1="125" x2="275" y2="125" stroke="#0f172a" stroke-width="2"/>
      <path d="M 65 125 Q 160 20 255 125" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="65" y1="125" x2="108" y2="82" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="255" y1="125" x2="212" y2="82" stroke="#0f172a" stroke-width="1.5"/>
      <text x="65" y="144" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A</text>
      <text x="255" y="144" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">B</text>
      <text x="100" y="118" font-size="12" font-weight="600" fill="#dc2626">45°</text>
      <text x="206" y="118" font-size="12" font-weight="600" fill="#dc2626">45°</text>`,
      320,
      160
    ),
  },
  133: {
    imageName: 'com_q133_piece1_piece2.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <line x1="120" y1="175" x2="120" y2="25" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="40" y1="125" x2="270" y2="125" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="120" y1="125" x2="218" y2="180" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <circle cx="120" cy="48" r="4" fill="#dc2626"/>
      <circle cx="222" cy="182" r="4" fill="#2563eb"/>
      <text x="60" y="34" font-size="13" font-weight="700" fill="#0f172a">y-axis</text>
      <text x="275" y="130" font-size="13" font-weight="700" fill="#0f172a">x-axis</text>
      <text x="132" y="42" font-size="12" font-weight="700" fill="#0f172a">Piece-1</text>
      <text x="132" y="68" font-size="12" font-weight="700" fill="#dc2626">v₁ = 10 m/s</text>
      <text x="172" y="148" font-size="12" font-weight="600" fill="#dc2626">30°</text>
      <text x="232" y="186" font-size="13" font-weight="700" fill="#2563eb">v₂</text>`,
      330,
      205
    ),
  },
  134: {
    imageName: 'com_q134_quarter_disc.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="150" cy="110" r="78" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <path d="M 150 110 L 228 110 A 78 78 0 0 0 150 32 Z" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="150" y1="200" x2="150" y2="18" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="60" y1="110" x2="245" y2="110" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="150" y1="110" x2="215" y2="68" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="4,3"/>
      <text x="156" y="25" font-size="13" font-weight="700" fill="#0f172a">Y</text>
      <text x="248" y="114" font-size="13" font-weight="700" fill="#0f172a">X</text>
      <text x="174" y="65" font-size="14" font-weight="700" fill="#0f172a">a</text>
      <text x="180" y="102" font-size="12" font-weight="600" fill="#dc2626">θ</text>`,
      310,
      215
    ),
  },
  135: {
    imageName: 'com_q135_after_collision_theta.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <text x="135" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">After Collision</text>
      <line x1="120" y1="190" x2="120" y2="38" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="40" y1="125" x2="245" y2="125" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <line x1="120" y1="125" x2="168" y2="182" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <circle cx="120" cy="64" r="4" fill="#0f172a"/>
      <circle cx="152" cy="162" r="4" fill="#0f172a"/>
      <text x="128" y="48" font-size="13" font-weight="700" fill="#0f172a">Y</text>
      <text x="252" y="129" font-size="13" font-weight="700" fill="#0f172a">X axis</text>
      <text x="158" y="142" font-size="13" font-weight="700" fill="#dc2626">θ</text>`,
      310,
      205
    ),
  },
  140: {
    imageName: 'com_q140_disk_square_hole.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="145" cy="110" r="80" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="145" y1="110" x2="88" y2="53" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="115" y="74" font-size="14" font-weight="700" fill="#0f172a">a</text>
      <rect x="165" y="90" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <line x1="145" y1="110" x2="265" y2="110" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="5,4"/>
      <circle cx="145" cy="110" r="3" fill="#0f172a"/>
      <circle cx="185" cy="110" r="3" fill="#0f172a"/>
      <text x="131" y="114" font-size="13" font-weight="700" fill="#0f172a">O</text>
      <text x="160" y="126" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <text x="185" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">l = a/2</text>`,
      310,
      215
    ),
  },
  141: {
    imageName: 'com_q141_elastic_oblique_10m.svg',
    image: svgDataUri(
      `${ARROW_DEFS}
      <circle cx="48" cy="105" r="6" fill="#0f172a"/>
      <line x1="56" y1="105" x2="155" y2="105" stroke="#0f172a" stroke-width="2" marker-end="url(#arr)"/>
      <circle cx="170" cy="105" r="8" fill="#0f172a"/>
      <line x1="178" y1="105" x2="285" y2="105" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="170" y1="105" x2="245" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <line x1="170" y1="105" x2="245" y2="162" stroke="#2563eb" stroke-width="2" marker-end="url(#arrBlue)"/>
      <circle cx="250" cy="44" r="6" fill="#0f172a"/>
      <circle cx="250" cy="166" r="8" fill="#0f172a"/>
      <text x="48" y="128" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <text x="115" y="126" font-size="14" font-weight="700" fill="#0f172a">uî</text>
      <text x="162" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">10 m</text>
      <text x="235" y="42" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <text x="242" y="190" font-size="14" font-weight="700" fill="#0f172a">10 m</text>
      <text x="215" y="96" font-size="12" font-weight="700" fill="#dc2626">θ₁</text>
      <text x="215" y="124" font-size="12" font-weight="700" fill="#dc2626">θ₂</text>`,
      320,
      205
    ),
  },
};
