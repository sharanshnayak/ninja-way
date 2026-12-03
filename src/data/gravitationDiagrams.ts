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
  <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
  </marker>
  <pattern id="hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
  </pattern>
</defs>
`;

export const GRAVITATION_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  9: {
    imageName: 'grav_q9_square_masses.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="120" y="38" width="120" height="120" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
      <circle cx="120" cy="38" r="5" fill="#1d4ed8"/>
      <circle cx="240" cy="38" r="5" fill="#1d4ed8"/>
      <circle cx="120" cy="158" r="5" fill="#1d4ed8"/>
      <circle cx="240" cy="158" r="5" fill="#1d4ed8"/>
      <circle cx="180" cy="98" r="2.5" fill="#dc2626"/>
      <text x="100" y="36" text-anchor="end" font-size="14" font-weight="700" fill="#1e3a8a">4M</text>
      <text x="252" y="36" text-anchor="start" font-size="14" font-weight="700" fill="#1e3a8a">3M</text>
      <text x="104" y="166" text-anchor="end" font-size="14" font-weight="700" fill="#1e3a8a">M</text>
      <text x="252" y="166" text-anchor="start" font-size="14" font-weight="700" fill="#1e3a8a">2M</text>`,
      360,
      195
    ),
  },
  17: {
    imageName: 'grav_q17_sphere_cavity.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="110" cy="100" r="72" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <circle cx="158" cy="100" r="24" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="110" cy="100" r="3" fill="#0f172a"/>
      <circle cx="254" cy="100" r="4" fill="#1d4ed8"/>
      <line x1="110" y1="100" x2="250" y2="100" stroke="#2563eb" stroke-width="1.6"/>
      <text x="95" y="104" font-size="15" font-weight="700" fill="#0f172a">O</text>
      <text x="95" y="55" font-size="15" font-weight="700" fill="#0f172a">M</text>
      <text x="254" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">P</text>
      <text x="254" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">m</text>
      <line x1="110" y1="186" x2="254" y2="186" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="166" y="176" width="32" height="18" fill="#ffffff"/>
      <text x="182" y="190" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">2R</text>
      <text x="158" y="68" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">r = R/3</text>`,
      340,
      208
    ),
  },
  93: {
    imageName: 'grav_q93_square_five_masses.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="115" y="34" width="120" height="120" fill="none" stroke="#2563eb" stroke-width="2"/>
      <circle cx="115" cy="34" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="235" cy="34" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="115" cy="154" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="235" cy="154" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="175" cy="94" r="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/>
      <text x="175" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M</text>
      <text x="115" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
      <text x="235" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
      <text x="115" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
      <text x="235" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">m</text>
      <line x1="125" y1="168" x2="225" y2="168" stroke="#0f172a" stroke-width="1.2" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <rect x="167" y="160" width="16" height="14" fill="#ffffff"/>
      <text x="175" y="171" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">d</text>`,
      350,
      190
    ),
  },
  96: {
    imageName: 'grav_q96_g_vs_r_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="40" y1="95" x2="185" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="45" y1="100" x2="45" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="32" y="45" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="35" y="106" font-size="10" fill="#0f172a">0</text>
      <text x="108" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="165" y="108" font-size="11" fill="#0f172a">r</text>
      <line x1="108" y1="30" x2="108" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="45" y1="95" x2="108" y2="30" stroke="#2563eb" stroke-width="2"/>
      <path d="M 108 30 Q 124 80, 178 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (B) -->
      <text x="204" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="230" y1="95" x2="375" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="235" y1="100" x2="235" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="222" y="45" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="225" y="106" font-size="10" fill="#0f172a">0</text>
      <text x="298" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="355" y="108" font-size="11" fill="#0f172a">r</text>
      <line x1="298" y1="36" x2="298" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="235" y1="36" x2="298" y2="36" stroke="#2563eb" stroke-width="2"/>
      <path d="M 298 36 Q 314 80, 368 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (C) -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="40" y1="210" x2="185" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="45" y1="215" x2="45" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="32" y="160" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="35" y="221" font-size="10" fill="#0f172a">0</text>
      <text x="165" y="222" font-size="11" fill="#0f172a">r</text>
      <path d="M 52 138 Q 70 194, 175 204" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (D) -->
      <text x="204" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="230" y1="210" x2="375" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="235" y1="215" x2="235" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="222" y="160" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="225" y="221" font-size="10" fill="#0f172a">0</text>
      <text x="298" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="355" y="222" font-size="11" fill="#0f172a">r</text>
      <line x1="298" y1="145" x2="298" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 235 210 Q 278 202, 298 145" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 298 145 Q 316 196, 368 204" fill="none" stroke="#2563eb" stroke-width="2"/>`,
      395,
      235
    ),
  },
  100: {
    imageName: 'grav_q100_four_masses_circle.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="170" cy="105" r="74" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="170" y1="25" x2="170" y2="185" stroke="#2563eb" stroke-width="1"/>
      <line x1="90" y1="105" x2="250" y2="105" stroke="#2563eb" stroke-width="1"/>
      <line x1="118" y1="53" x2="222" y2="157" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="222" y1="53" x2="118" y2="157" stroke="#2563eb" stroke-width="1.5"/>
      <circle cx="118" cy="53" r="4" fill="#1e3a8a"/>
      <circle cx="222" cy="53" r="4" fill="#1e3a8a"/>
      <circle cx="118" cy="157" r="4" fill="#1e3a8a"/>
      <circle cx="222" cy="157" r="4" fill="#1e3a8a"/>
      <text x="104" y="45" font-size="14" font-weight="700" fill="#1e3a8a">M</text>
      <text x="228" y="45" font-size="14" font-weight="700" fill="#1e3a8a">M</text>
      <text x="104" y="174" font-size="14" font-weight="700" fill="#1e3a8a">M</text>
      <text x="228" y="174" font-size="14" font-weight="700" fill="#1e3a8a">M</text>
      <text x="148" y="72" font-size="12" font-weight="600" fill="#1e3a8a">R</text>
      <text x="184" y="72" font-size="12" font-weight="600" fill="#1e3a8a">R</text>
      <text x="144" y="148" font-size="12" font-weight="600" fill="#1e3a8a">R</text>
      <text x="192" y="132" font-size="12" font-weight="600" fill="#1e3a8a">R</text>
      <text x="170" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">90°</text>`,
      340,
      205
    ),
  },
  112: {
    imageName: 'grav_q112_weight_earth_mars.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="65" y1="205" x2="65" y2="18" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="40" y1="168" x2="325" y2="168" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="315" y="185" text-anchor="end" font-size="12" font-weight="600" fill="#0f172a">time</text>
      <line x1="255" y1="128" x2="305" y2="128" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="4,3"/>
      <line x1="42" y1="128" x2="255" y2="128" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/>
      <circle cx="65" cy="36" r="2.5" fill="#0f172a"/>
      <circle cx="255" cy="128" r="2.5" fill="#0f172a"/>
      <text x="56" y="40" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">1000 N</text>
      <text x="72" y="40" font-size="11" font-weight="700" fill="#0f172a">A</text>
      <text x="258" y="120" font-size="11" font-weight="700" fill="#0f172a">B</text>
      <text x="56" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">400 N</text>
      <text x="28" y="114" font-size="11" font-weight="700" fill="#0f172a">Weight</text>
      <!-- (a) straight line -->
      <line x1="65" y1="36" x2="255" y2="128" stroke="#2563eb" stroke-width="1.6"/>
      <text x="165" y="74" font-size="11" font-weight="600" fill="#1e3a8a">(a)</text>
      <!-- (b) mild sag -->
      <path d="M 65 36 Q 130 112, 255 128" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <text x="148" y="106" font-size="11" font-weight="600" fill="#0f172a">(b)</text>
      <!-- (c) touches 0 at neutralization point -->
      <path d="M 65 36 C 95 152, 130 168, 175 168 C 210 168, 232 146, 255 128" fill="none" stroke="#16a34a" stroke-width="1.8"/>
      <text x="155" y="160" font-size="11" font-weight="700" fill="#16a34a">(c)</text>
      <!-- (d) goes negative -->
      <path d="M 65 36 C 90 168, 130 205, 165 196 C 205 186, 232 150, 255 128" fill="none" stroke="#dc2626" stroke-width="1.4"/>
      <text x="145" y="192" font-size="11" font-weight="600" fill="#dc2626">(d)</text>`,
      340,
      215
    ),
  },
  119: {
    imageName: 'grav_q119_ring_and_sphere.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Ring -->
      <ellipse cx="95" cy="95" rx="22" ry="52" fill="none" stroke="#0f172a" stroke-width="2"/>
      <circle cx="95" cy="95" r="2.5" fill="#0f172a"/>
      <line x1="95" y1="95" x2="95" y2="43" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="103" y="72" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <text x="95" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m</text>
      <text x="84" y="102" font-size="12" font-weight="700" fill="#0f172a">X</text>
      <!-- Sphere -->
      <circle cx="235" cy="95" r="52" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <circle cx="235" cy="95" r="2.5" fill="#0f172a"/>
      <line x1="235" y1="95" x2="235" y2="43" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="243" y="72" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <text x="235" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">M</text>
      <text x="243" y="102" font-size="12" font-weight="700" fill="#0f172a">Y</text>
      <!-- Line joining centers -->
      <line x1="95" y1="95" x2="235" y2="95" stroke="#2563eb" stroke-width="1.6"/>
      <text x="165" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">√8 R</text>`,
      330,
      172
    ),
  },
  120: {
    imageName: 'grav_q120_sphere_cavity_ratio.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="98" cy="95" r="64" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <circle cx="130" cy="95" r="32" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="98" cy="95" r="2.8" fill="#0f172a"/>
      <circle cx="130" cy="95" r="2.8" fill="#0f172a"/>
      <circle cx="290" cy="95" r="3.5" fill="#0f172a"/>
      <line x1="98" y1="95" x2="286" y2="95" stroke="#0f172a" stroke-width="1.5"/>
      <text x="86" y="99" font-size="12" font-weight="700" fill="#0f172a">O</text>
      <text x="130" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">B</text>
      <text x="290" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">A</text>
      <text x="290" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m</text>
      <text x="98" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M</text>
      <line x1="162" y1="112" x2="290" y2="112" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <rect x="212" y="103" width="28" height="16" fill="#ffffff"/>
      <text x="226" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2R</text>`,
      340,
      178
    ),
  },
  121: {
    imageName: 'grav_q121_two_orbits_earth.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="170" cy="95" r="70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="170" cy="95" r="44" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="170" cy="95" r="5" fill="#0f172a"/>
      <circle cx="214" cy="95" r="3.5" fill="#2563eb"/>
      <circle cx="240" cy="95" r="3.5" fill="#dc2626"/>
      <text x="170" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E</text>
      <text x="223" y="99" font-size="12" font-weight="700" fill="#2563eb">A</text>
      <text x="250" y="99" font-size="12" font-weight="700" fill="#dc2626">B</text>`,
      340,
      190
    ),
  },
  139: {
    imageName: 'grav_q139_grav_field_two_spheres.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="65" y1="165" x2="285" y2="165" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <line x1="65" y1="165" x2="65" y2="20" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr)"/>
      <!-- y ticks -->
      <line x1="60" y1="135" x2="70" y2="135" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="60" y1="105" x2="70" y2="105" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="60" y1="75" x2="70" y2="75" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="60" y1="45" x2="70" y2="45" stroke="#0f172a" stroke-width="1.4"/>
      <text x="53" y="139" text-anchor="end" font-size="11" fill="#0f172a">1</text>
      <text x="53" y="109" text-anchor="end" font-size="11" fill="#0f172a">2</text>
      <text x="53" y="79" text-anchor="end" font-size="11" fill="#0f172a">3</text>
      <text x="53" y="49" text-anchor="end" font-size="11" fill="#0f172a">4</text>
      <text x="65" y="182" text-anchor="middle" font-size="11" fill="#0f172a">0</text>
      <!-- x ticks -->
      <line x1="100" y1="160" x2="100" y2="170" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="135" y1="160" x2="135" y2="170" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="170" y1="160" x2="170" y2="170" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="205" y1="160" x2="205" y2="170" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="240" y1="160" x2="240" y2="170" stroke="#0f172a" stroke-width="1.4"/>
      <text x="100" y="182" text-anchor="middle" font-size="11" fill="#0f172a">1</text>
      <text x="135" y="182" text-anchor="middle" font-size="11" fill="#0f172a">2</text>
      <text x="170" y="182" text-anchor="middle" font-size="11" fill="#0f172a">3</text>
      <text x="205" y="182" text-anchor="middle" font-size="11" fill="#0f172a">4</text>
      <text x="240" y="182" text-anchor="middle" font-size="11" fill="#0f172a">5</text>
      <text x="290" y="182" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">radius r</text>
      <text x="30" y="95" text-anchor="middle" transform="rotate(-90 30 95)" font-size="12" font-weight="700" fill="#0f172a">Gravitational field E</text>
      <!-- Sphere (1): peak at (1, 2) => (100, 105) -->
      <line x1="65" y1="165" x2="100" y2="105" stroke="#2563eb" stroke-width="2"/>
      <path d="M 100 105 Q 130 148, 240 162" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="114" y="128" font-size="11" font-weight="700" fill="#2563eb">(1)</text>
      <!-- Sphere (2): peak at (2, 3) => (135, 75) -->
      <line x1="65" y1="165" x2="135" y2="75" stroke="#dc2626" stroke-width="2"/>
      <path d="M 135 75 Q 165 135, 240 151" fill="none" stroke="#dc2626" stroke-width="2"/>
      <text x="135" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(2)</text>`,
      320,
      200
    ),
  },
  148: {
    imageName: 'grav_q148_square_in_circle.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="170" cy="95" r="70" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polygon points="170,25 240,95 170,165 100,95" fill="none" stroke="#0f172a" stroke-width="2"/>
      <circle cx="170" cy="25" r="4" fill="#2563eb"/>
      <circle cx="240" cy="95" r="4" fill="#2563eb"/>
      <circle cx="170" cy="165" r="4" fill="#2563eb"/>
      <circle cx="100" cy="95" r="4" fill="#2563eb"/>
      <text x="138" y="54" font-size="14" font-weight="700" fill="#0f172a">a</text>
      <text x="178" y="20" font-size="12" font-weight="700" fill="#1e3a8a">M</text>
      <text x="248" y="99" font-size="12" font-weight="700" fill="#1e3a8a">M</text>
      <text x="178" y="176" font-size="12" font-weight="700" fill="#1e3a8a">M</text>
      <text x="86" y="99" font-size="12" font-weight="700" fill="#1e3a8a">M</text>`,
      340,
      192
    ),
  },
  161: {
    imageName: 'grav_q161_accel_rho_k_over_r.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="40" y1="95" x2="180" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="50" y1="105" x2="50" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="38" y="42" font-size="11" font-weight="700" fill="#0f172a">a</text>
      <text x="105" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="165" y="108" font-size="11" fill="#0f172a">r</text>
      <line x1="105" y1="35" x2="105" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="50" y1="95" x2="105" y2="35" stroke="#2563eb" stroke-width="2"/>
      <path d="M 105 35 Q 125 80, 172 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (B) -->
      <text x="204" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="230" y1="95" x2="370" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="240" y1="105" x2="240" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="228" y="42" font-size="11" font-weight="700" fill="#0f172a">a</text>
      <text x="295" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="355" y="108" font-size="11" fill="#0f172a">r</text>
      <line x1="295" y1="45" x2="295" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="240" y1="45" x2="295" y2="45" stroke="#2563eb" stroke-width="2"/>
      <path d="M 295 45 Q 315 80, 362 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (C) -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="40" y1="210" x2="180" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="50" y1="220" x2="50" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="38" y="158" font-size="11" font-weight="700" fill="#0f172a">a</text>
      <text x="105" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="165" y="222" font-size="11" fill="#0f172a">r</text>
      <line x1="105" y1="150" x2="105" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 50 210 Q 86 202, 105 150" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 105 150 Q 125 196, 172 204" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (D) -->
      <text x="204" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="230" y1="210" x2="370" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="240" y1="220" x2="240" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="228" y="158" font-size="11" font-weight="700" fill="#0f172a">a</text>
      <text x="295" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="355" y="222" font-size="11" fill="#0f172a">r</text>
      <line x1="295" y1="164" x2="295" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 240 150 Q 268 162, 295 164" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 295 164 Q 318 198, 362 205" fill="none" stroke="#2563eb" stroke-width="2"/>`,
      395,
      235
    ),
  },
  163: {
    imageName: 'grav_q163_g_vs_distance_d.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="45" y1="95" x2="180" y2="95" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="45" y1="95" x2="45" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="53" y="34" font-size="12" font-weight="700" fill="#0f172a">g</text>
      <text x="45" y="110" text-anchor="middle" font-size="11" fill="#0f172a">O</text>
      <text x="108" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="166" y="88" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <line x1="108" y1="30" x2="108" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="45" y1="95" x2="108" y2="30" stroke="#2563eb" stroke-width="2"/>
      <path d="M 108 30 Q 124 80, 174 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (B) -->
      <text x="204" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="235" y1="95" x2="370" y2="95" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="235" y1="95" x2="235" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="243" y="34" font-size="12" font-weight="700" fill="#0f172a">g</text>
      <text x="235" y="110" text-anchor="middle" font-size="11" fill="#0f172a">O</text>
      <text x="298" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="356" y="88" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <line x1="298" y1="30" x2="298" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 235 95 Q 278 85, 298 30" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 298 30 Q 316 80, 364 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (C) -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="45" y1="210" x2="180" y2="210" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="45" y1="210" x2="45" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="53" y="150" font-size="12" font-weight="700" fill="#0f172a">g</text>
      <text x="45" y="224" text-anchor="middle" font-size="11" fill="#0f172a">O</text>
      <text x="166" y="202" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <path d="M 45 210 Q 95 204, 112 146" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="112" y1="146" x2="174" y2="146" stroke="#2563eb" stroke-width="2"/>

      <!-- (D) -->
      <text x="204" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="235" y1="210" x2="370" y2="210" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="235" y1="210" x2="235" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="243" y="150" font-size="12" font-weight="700" fill="#0f172a">g</text>
      <text x="235" y="224" text-anchor="middle" font-size="11" fill="#0f172a">O</text>
      <text x="298" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <text x="356" y="202" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <line x1="298" y1="146" x2="298" y2="210" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="235" y1="210" x2="298" y2="146" stroke="#2563eb" stroke-width="2"/>
      <line x1="298" y1="146" x2="348" y2="210" stroke="#2563eb" stroke-width="2"/>`,
      395,
      235
    ),
  },
  164: {
    imageName: 'grav_q164_elliptical_orbit.svg',
    image: svgDataUri(
      `${DEFS}
      <ellipse cx="170" cy="95" rx="102" ry="54" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="95" x2="272" y2="95" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="170" y1="41" x2="170" y2="149" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="170" y1="41" x2="122" y2="95" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
      <line x1="170" y1="149" x2="122" y2="95" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
      <circle cx="122" cy="95" r="4" fill="#dc2626"/>
      <text x="112" y="114" font-size="14" font-weight="700" fill="#0f172a">S</text>
      <text x="52" y="100" font-size="14" font-weight="700" fill="#0f172a">d</text>
      <text x="278" y="100" font-size="14" font-weight="700" fill="#0f172a">b</text>
      <text x="170" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">c</text>
      <text x="170" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">a</text>`,
      340,
      188
    ),
  },
  166: {
    imageName: 'grav_q166_grav_potential_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="45" y1="68" x2="178" y2="68" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="55" y1="98" x2="55" y2="20" stroke="#0f172a" stroke-width="1.4"/>
      <text x="28" y="34" font-size="11" font-weight="700" fill="#0f172a">V(r)</text>
      <text x="115" y="79" font-size="11" fill="#0f172a">r</text>
      <path d="M 55 34 Q 88 38, 108 55 Q 130 66, 174 67" fill="none" stroke="#2563eb" stroke-width="1.8"/>

      <!-- (B) -->
      <text x="204" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="235" y1="45" x2="368" y2="45" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="245" y1="108" x2="245" y2="18" stroke="#0f172a" stroke-width="1.4"/>
      <text x="218" y="34" font-size="11" font-weight="700" fill="#0f172a">V(r)</text>
      <text x="295" y="40" font-size="11" fill="#0f172a">r</text>
      <path d="M 245 102 Q 275 100, 294 68 Q 314 48, 364 46" fill="none" stroke="#2563eb" stroke-width="1.8"/>

      <!-- (C) -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="45" y1="158" x2="178" y2="158" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="55" y1="220" x2="55" y2="132" stroke="#0f172a" stroke-width="1.4"/>
      <text x="28" y="148" font-size="11" font-weight="700" fill="#0f172a">V(r)</text>
      <text x="115" y="153" font-size="11" fill="#0f172a">r</text>
      <line x1="55" y1="204" x2="104" y2="204" stroke="#2563eb" stroke-width="1.8"/>
      <path d="M 104 204 Q 124 164, 174 160" fill="none" stroke="#2563eb" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="204" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="235" y1="196" x2="368" y2="196" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="245" y1="220" x2="245" y2="132" stroke="#0f172a" stroke-width="1.4"/>
      <text x="218" y="148" font-size="11" font-weight="700" fill="#0f172a">V(r)</text>
      <text x="348" y="208" font-size="11" fill="#0f172a">r</text>
      <path d="M 245 144 Q 275 148, 294 176 Q 314 193, 364 195" fill="none" stroke="#2563eb" stroke-width="1.8"/>`,
      395,
      235
    ),
  },
  168: {
    imageName: 'grav_q168_sphere_cavity_potential.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="170" cy="100" r="70" fill="#e0f2fe" stroke="#2563eb" stroke-width="2.2"/>
      <circle cx="205" cy="100" r="35" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <circle cx="170" cy="100" r="2.8" fill="#0f172a"/>
      <circle cx="205" cy="100" r="2.8" fill="#dc2626"/>
      <line x1="170" y1="100" x2="112" y2="62" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="136" y="74" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <line x1="205" y1="100" x2="229" y2="75" stroke="#dc2626" stroke-width="1.4" marker-end="url(#arrRed)"/>
      <text x="220" y="96" font-size="11" font-weight="700" fill="#dc2626">R/2</text>`,
      340,
      200
    ),
  },
  170: {
    imageName: 'grav_q170_two_planets_approach.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="70" cy="65" r="14" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="290" cy="65" r="18" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <text x="70" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m₁</text>
      <text x="290" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">m₂</text>
      <line x1="94" y1="65" x2="144" y2="65" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="158" y="69" font-size="13" font-weight="700" fill="#0f172a">v₁</text>
      <line x1="262" y1="65" x2="212" y2="65" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="192" y="69" font-size="13" font-weight="700" fill="#0f172a">v₂</text>
      <line x1="70" y1="102" x2="290" y2="102" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <rect x="172" y="94" width="16" height="16" fill="#ffffff"/>
      <text x="180" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">d</text>`,
      360,
      130
    ),
  },
  171: {
    imageName: 'grav_q171_carved_sphere_force.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="105" cy="75" r="46" fill="url(#hatch)" stroke="#0f172a" stroke-width="2"/>
      <circle cx="128" cy="75" r="23" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="105" cy="75" r="2.5" fill="#0f172a"/>
      <circle cx="243" cy="75" r="23" fill="url(#hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="243" cy="75" r="2.5" fill="#0f172a"/>
      <line x1="105" y1="142" x2="243" y2="142" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <rect x="160" y="132" width="28" height="18" fill="#ffffff"/>
      <text x="174" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">3R</text>`,
      340,
      170
    ),
  },
  172: {
    imageName: 'grav_q172_mangalyaan_transfer.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Mars orbit -->
      <circle cx="170" cy="112" r="76" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Earth orbit -->
      <circle cx="170" cy="112" r="50" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      <!-- Transfer ellipse EOM: foci at Sun (170,112), aphelion M (94,112), perihelion E (220,112) => center (157,112), rx=63 -->
      <path d="M 220 112 A 63 59 0 0 0 94 112" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="94" y1="112" x2="246" y2="112" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="170" cy="112" r="4" fill="#dc2626"/>
      <text x="170" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Sun</text>
      <text x="132" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">aₘ</text>
      <text x="195" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">aₑ</text>
      <text x="82" y="116" font-size="12" font-weight="700" fill="#0f172a">M</text>
      <text x="226" y="124" font-size="12" font-weight="700" fill="#0f172a">E</text>
      <text x="157" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">O</text>
      <text x="170" y="26" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Mars' orbit</text>
      <text x="170" y="152" text-anchor="middle" font-size="10" font-weight="600" fill="#0f172a">Earth's orbit</text>
      <text x="170" y="204" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Mars' orbit</text>`,
      340,
      218
    ),
  },
  176: {
    imageName: 'grav_q176_far_field_cavity.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="115" cy="95" r="56" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
      <circle cx="87" cy="95" r="28" fill="url(#hatch)" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="115" y1="95" x2="296" y2="95" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrBlue)"/>
      <circle cx="115" cy="95" r="2.8" fill="#0f172a"/>
      <circle cx="298" cy="95" r="3.5" fill="#0f172a"/>
      <text x="308" y="99" font-size="13" font-weight="700" fill="#0f172a">P</text>
      <text x="87" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <text x="142" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">R</text>
      <text x="68" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="#1e3a8a">Removed Part</text>
      <text x="215" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="#1e3a8a">Mass of complete sphere = M</text>
      <line x1="115" y1="166" x2="298" y2="166" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="200" y="157" width="14" height="16" fill="#ffffff"/>
      <text x="207" y="169" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">x</text>`,
      340,
      188
    ),
  },
  181: {
    imageName: 'grav_q181_g_vs_r_aieee.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) concave-up inside -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="45" y1="95" x2="180" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="50" y1="100" x2="50" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="37" y="45" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="108" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Rₑ</text>
      <text x="140" y="109" font-size="11" fill="#0f172a">r</text>
      <line x1="108" y1="30" x2="108" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M 50 95 Q 88 86, 108 30" fill="none" stroke="#2563eb" stroke-width="2"/>
      <path d="M 108 30 Q 124 80, 174 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (B) linear inside, 1/r^2 outside -->
      <text x="204" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="235" y1="95" x2="370" y2="95" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="240" y1="100" x2="240" y2="16" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="227" y="45" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="298" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Rₑ</text>
      <text x="330" y="109" font-size="11" fill="#0f172a">r</text>
      <line x1="298" y1="30" x2="298" y2="95" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="240" y1="95" x2="298" y2="30" stroke="#2563eb" stroke-width="2"/>
      <path d="M 298 30 Q 314 80, 364 90" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (C) inverse decay only -->
      <text x="14" y="138" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="45" y1="210" x2="180" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="50" y1="215" x2="50" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="37" y="160" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="140" y="224" font-size="11" fill="#0f172a">r</text>
      <path d="M 55 138 Q 74 196, 174 205" fill="none" stroke="#2563eb" stroke-width="2"/>

      <!-- (D) linear forever -->
      <text x="204" y="138" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="235" y1="210" x2="370" y2="210" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <line x1="240" y1="215" x2="240" y2="132" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      <text x="227" y="160" font-size="11" font-weight="700" fill="#0f172a">g</text>
      <text x="330" y="224" font-size="11" fill="#0f172a">r</text>
      <line x1="240" y1="210" x2="352" y2="142" stroke="#2563eb" stroke-width="2"/>`,
      395,
      235
    ),
  },
  211: {
    imageName: 'grav_q211_square_split_mass.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="115" y="34" width="120" height="120" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="115" cy="34" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="235" cy="34" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="115" cy="154" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="235" cy="154" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      <text x="115" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m</text>
      <text x="235" y="21" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M − m</text>
      <text x="115" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">M − m</text>
      <text x="235" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m</text>
      <text x="95" y="98" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">d</text>
      <text x="175" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">d</text>`,
      350,
      192
    ),
  },
  212: {
    imageName: 'grav_q212_two_planets_8R.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="80" cy="70" r="24" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="80" cy="70" r="2.5" fill="#0f172a"/>
      <line x1="80" y1="70" x2="97" y2="53" stroke="#0f172a" stroke-width="1.4"/>
      <text x="65" y="74" font-size="13" font-weight="700" fill="#0f172a">M</text>
      <text x="93" y="68" font-size="11" font-weight="700" fill="#0f172a">R</text>
      <circle cx="272" cy="70" r="46" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="272" cy="70" r="2.5" fill="#0f172a"/>
      <line x1="272" y1="70" x2="305" y2="38" stroke="#0f172a" stroke-width="1.4"/>
      <text x="242" y="75" font-size="13" font-weight="700" fill="#0f172a">9M</text>
      <text x="294" y="62" font-size="11" font-weight="700" fill="#0f172a">2R</text>
      <line x1="80" y1="138" x2="272" y2="138" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <rect x="162" y="128" width="28" height="18" fill="#ffffff"/>
      <text x="176" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">8R</text>`,
      360,
      166
    ),
  },
  215: {
    imageName: 'grav_q215_earth_points_ABC.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="165" cy="145" r="56" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <circle cx="165" cy="145" r="3" fill="#0f172a"/>
      <circle cx="165" cy="120" r="2.5" fill="#2563eb"/>
      <circle cx="165" cy="89" r="2.5" fill="#0f172a"/>
      <circle cx="165" cy="24" r="3" fill="#dc2626"/>
      <line x1="165" y1="145" x2="165" y2="24" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="165" y1="145" x2="128" y2="186" stroke="#0f172a" stroke-width="1.4" marker-start="url(#arr)" marker-end="url(#arr)"/>
      <text x="174" y="149" font-size="12" font-weight="700" fill="#0f172a">O</text>
      <text x="174" y="124" font-size="12" font-weight="700" fill="#2563eb">A</text>
      <text x="174" y="88" font-size="12" font-weight="700" fill="#0f172a">B</text>
      <text x="174" y="28" font-size="12" font-weight="700" fill="#dc2626">C</text>
      <text x="122" y="148" font-size="12" font-weight="600" fill="#0f172a">Earth</text>
      <text x="148" y="176" font-size="10" font-weight="700" fill="#0f172a">R = 6400 km</text>
      <text x="195" y="60" font-size="11" font-weight="700" fill="#0f172a">3200 km</text>`,
      330,
      215
    ),
  },
};
