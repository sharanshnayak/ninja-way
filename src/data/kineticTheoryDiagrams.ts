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
  <pattern id="wallHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="6" stroke="#475569" stroke-width="1.2"/>
  </pattern>
</defs>
`;

export const KINETIC_THEORY_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  17: {
    imageName: 'ktg_q17_mean_sq_vel_vs_temp.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="12" y="20" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="60" y1="14" x2="60" y2="104" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="60" y1="104" x2="170" y2="104" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="42" y="60" text-anchor="middle" transform="rotate(-90 42 60)" font-size="9" fill="#1d4ed8">Mean Squared</text>
      <text x="52" y="60" text-anchor="middle" transform="rotate(-90 52 60)" font-size="9" fill="#1d4ed8">Velocity</text>
      <text x="116" y="116" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <path d="M 60 104 C 84 94, 90 36, 106 36 C 122 36, 128 96, 162 100" fill="none" stroke="#1d4ed8" stroke-width="1.7"/>

      <!-- (B) -->
      <text x="192" y="20" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="240" y1="14" x2="240" y2="104" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="240" y1="104" x2="350" y2="104" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="222" y="60" text-anchor="middle" transform="rotate(-90 222 60)" font-size="9" fill="#1d4ed8">Mean Squared</text>
      <text x="232" y="60" text-anchor="middle" transform="rotate(-90 232 60)" font-size="9" fill="#1d4ed8">Velocity</text>
      <text x="296" y="116" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <path d="M 240 104 Q 272 52 340 24" fill="none" stroke="#1d4ed8" stroke-width="1.7"/>

      <!-- (C) -->
      <text x="12" y="140" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="60" y1="134" x2="60" y2="224" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="60" y1="224" x2="170" y2="224" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="42" y="180" text-anchor="middle" transform="rotate(-90 42 180)" font-size="9" fill="#1d4ed8">Mean Squared</text>
      <text x="52" y="180" text-anchor="middle" transform="rotate(-90 52 180)" font-size="9" fill="#1d4ed8">Velocity</text>
      <text x="116" y="236" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <line x1="60" y1="224" x2="154" y2="144" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="192" y="140" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="240" y1="134" x2="240" y2="224" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)"/>
      <line x1="240" y1="224" x2="350" y2="224" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>
      <text x="222" y="180" text-anchor="middle" transform="rotate(-90 222 180)" font-size="9" fill="#1d4ed8">Mean Squared</text>
      <text x="232" y="180" text-anchor="middle" transform="rotate(-90 232 180)" font-size="9" fill="#1d4ed8">Velocity</text>
      <text x="296" y="236" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Temperature</text>
      <path d="M 240 224 Q 302 214 334 142" fill="none" stroke="#1d4ed8" stroke-width="1.7"/>`,
      370,
      248
    ),
  },
  27: {
    imageName: 'ktg_q27_pt_density_lines.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="72" y1="18" x2="72" y2="176" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="56" y1="164" x2="288" y2="164" stroke="#2563eb" stroke-width="1.6"/>
      <text x="48" y="96" font-size="22" font-weight="700" fill="#1d4ed8">P</text>
      <text x="166" y="192" font-size="22" font-weight="700" fill="#1d4ed8">T</text>
      <line x1="72" y1="164" x2="188" y2="26" stroke="#2563eb" stroke-width="2"/>
      <line x1="72" y1="164" x2="228" y2="62" stroke="#2563eb" stroke-width="2"/>
      <line x1="72" y1="164" x2="258" y2="108" stroke="#2563eb" stroke-width="2"/>
      <text x="194" y="34" font-size="18" font-weight="700" fill="#1d4ed8">ρ₁</text>
      <text x="234" y="68" font-size="18" font-weight="700" fill="#1d4ed8">ρ₂</text>
      <text x="264" y="114" font-size="18" font-weight="700" fill="#1d4ed8">ρ₃</text>`,
      320,
      208
    ),
  },
  50: {
    imageName: 'ktg_q50_pressure_vs_celsius_abc.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="168" y1="22" x2="168" y2="166" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="28" y1="138" x2="320" y2="138" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="48" y1="138" x2="292" y2="28" stroke="#2563eb" stroke-width="1.7"/>
      <line x1="48" y1="138" x2="292" y2="68" stroke="#2563eb" stroke-width="1.7"/>
      <line x1="48" y1="138" x2="292" y2="104" stroke="#2563eb" stroke-width="1.7"/>
      <circle cx="48" cy="138" r="3" fill="#1d4ed8"/>
      <text x="48" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">K</text>
      <text x="174" y="156" font-size="14" font-weight="700" fill="#1d4ed8">0°C</text>
      <text x="174" y="34" font-size="14" font-weight="700" fill="#1d4ed8">P(atm)</text>
      <text x="302" y="34" font-size="14" font-weight="700" fill="#1d4ed8">Gas A</text>
      <text x="302" y="72" font-size="14" font-weight="700" fill="#1d4ed8">Gas B</text>
      <text x="302" y="108" font-size="14" font-weight="700" fill="#1d4ed8">Gas C</text>
      <text x="275" y="160" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">Temperature (°C)</text>`,
      365,
      176
    ),
  },
  71: {
    imageName: 'ktg_q71_volume_vs_temp_p1_p2.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="178" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="56" y1="164" x2="280" y2="164" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="68" y1="164" x2="212" y2="34" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="164" x2="248" y2="78" stroke="#2563eb" stroke-width="2"/>
      <text x="216" y="42" font-size="16" font-weight="700" fill="#1d4ed8">P₂</text>
      <text x="252" y="84" font-size="16" font-weight="700" fill="#1d4ed8">P₁</text>
      <text x="54" y="180" font-size="14" font-weight="700" fill="#0f172a">O</text>
      <text x="42" y="96" text-anchor="middle" transform="rotate(-90 42 96)" font-size="13" font-weight="600" fill="#0f172a">Volume (V) →</text>
      <text x="174" y="188" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">Temperature (T) →</text>`,
      310,
      204
    ),
  },
  85: {
    imageName: 'ktg_q85_pv_vs_t_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="62" y1="18" x2="62" y2="108" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)"/>
      <line x1="62" y1="108" x2="156" y2="108" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="68" y="22" font-size="12" font-weight="700" fill="#0f172a">PV</text>
      <text x="160" y="112" font-size="12" font-weight="700" fill="#0f172a">T</text>
      <line x1="76" y1="36" x2="140" y2="96" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="240" y1="18" x2="240" y2="108" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)"/>
      <line x1="240" y1="108" x2="334" y2="108" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="246" y="22" font-size="12" font-weight="700" fill="#0f172a">PV</text>
      <text x="338" y="112" font-size="12" font-weight="700" fill="#0f172a">T</text>
      <line x1="252" y1="68" x2="322" y2="68" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (C) -->
      <text x="14" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="62" y1="138" x2="62" y2="228" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)"/>
      <line x1="62" y1="228" x2="156" y2="228" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="68" y="142" font-size="12" font-weight="700" fill="#0f172a">PV</text>
      <text x="160" y="232" font-size="12" font-weight="700" fill="#0f172a">T</text>
      <line x1="76" y1="216" x2="140" y2="152" stroke="#0f172a" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="192" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="240" y1="138" x2="240" y2="228" stroke="#0f172a" stroke-width="1.5" marker-start="url(#arr)"/>
      <line x1="240" y1="228" x2="334" y2="228" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="246" y="142" font-size="12" font-weight="700" fill="#0f172a">PV</text>
      <text x="338" y="232" font-size="12" font-weight="700" fill="#0f172a">T</text>
      <path d="M 250 152 Q 260 210 326 218" fill="none" stroke="#0f172a" stroke-width="1.8"/>`,
      365,
      244
    ),
  },
  103: {
    imageName: 'ktg_q103_triatomic_triangle.svg',
    image: svgDataUri(
      `${DEFS}
      <polygon points="150,32 68,162 232,162" fill="none" stroke="#0f172a" stroke-width="2.4"/>
      <circle cx="150" cy="32" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <circle cx="68" cy="162" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <circle cx="232" cy="162" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>`,
      300,
      195
    ),
  },
  109: {
    imageName: 'ktg_q109_mean_free_time_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="64" y1="18" x2="64" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="52" y1="102" x2="158" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <text x="52" y="42" font-size="12" font-weight="700" fill="#0f172a">t</text>
      <line x1="64" y1="102" x2="146" y2="30" stroke="#0f172a" stroke-width="1.8"/>
      <text x="112" y="117" text-anchor="middle" font-size="11" fill="#0f172a">1/T</text>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="242" y1="18" x2="242" y2="112" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="230" y1="102" x2="336" y2="102" stroke="#0f172a" stroke-width="1.4"/>
      <text x="230" y="42" font-size="12" font-weight="700" fill="#0f172a">t</text>
      <line x1="242" y1="102" x2="324" y2="30" stroke="#0f172a" stroke-width="1.8"/>
      <text x="290" y="117" text-anchor="middle" font-size="11" fill="#0f172a">1/√T</text>

      <!-- (C) -->
      <text x="14" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="64" y1="138" x2="64" y2="232" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="52" y1="222" x2="158" y2="222" stroke="#0f172a" stroke-width="1.4"/>
      <text x="52" y="162" font-size="12" font-weight="700" fill="#0f172a">t</text>
      <line x1="64" y1="150" x2="142" y2="222" stroke="#0f172a" stroke-width="1.8"/>
      <text x="112" y="237" text-anchor="middle" font-size="11" fill="#0f172a">√T</text>

      <!-- (D) -->
      <text x="192" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="242" y1="138" x2="242" y2="232" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="230" y1="222" x2="336" y2="222" stroke="#0f172a" stroke-width="1.4"/>
      <text x="230" y="162" font-size="12" font-weight="700" fill="#0f172a">t</text>
      <line x1="242" y1="222" x2="324" y2="150" stroke="#0f172a" stroke-width="1.8"/>
      <text x="290" y="237" text-anchor="middle" font-size="11" fill="#0f172a">T</text>`,
      365,
      250
    ),
  },
  132: {
    imageName: 'ktg_q132_pressure_vs_density.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (A) -->
      <text x="14" y="22" font-size="12" font-weight="700" fill="#0f172a">(A)</text>
      <line x1="68" y1="18" x2="68" y2="110" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="48" y1="100" x2="162" y2="100" stroke="#2563eb" stroke-width="1.4"/>
      <text x="56" y="34" font-size="13" font-weight="700" fill="#1d4ed8">P</text>
      <text x="54" y="114" font-size="12" fill="#1d4ed8">O</text>
      <text x="142" y="114" font-size="13" font-weight="700" fill="#1d4ed8">ρ</text>
      <path d="M 78 26 Q 86 84 152 92" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (B) -->
      <text x="192" y="22" font-size="12" font-weight="700" fill="#0f172a">(B)</text>
      <line x1="246" y1="18" x2="246" y2="110" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="226" y1="100" x2="340" y2="100" stroke="#2563eb" stroke-width="1.4"/>
      <text x="234" y="34" font-size="13" font-weight="700" fill="#1d4ed8">P</text>
      <text x="232" y="114" font-size="12" fill="#1d4ed8">O</text>
      <text x="320" y="114" font-size="13" font-weight="700" fill="#1d4ed8">ρ</text>
      <path d="M 248 98 Q 264 42 332 34" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (C) -->
      <text x="14" y="142" font-size="12" font-weight="700" fill="#0f172a">(C)</text>
      <line x1="68" y1="138" x2="68" y2="230" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="48" y1="220" x2="162" y2="220" stroke="#2563eb" stroke-width="1.4"/>
      <text x="56" y="154" font-size="13" font-weight="700" fill="#1d4ed8">P</text>
      <text x="54" y="234" font-size="12" fill="#1d4ed8">O</text>
      <text x="142" y="234" font-size="13" font-weight="700" fill="#1d4ed8">ρ</text>
      <line x1="76" y1="148" x2="148" y2="220" stroke="#1d4ed8" stroke-width="1.8"/>

      <!-- (D) -->
      <text x="192" y="142" font-size="12" font-weight="700" fill="#0f172a">(D)</text>
      <line x1="246" y1="138" x2="246" y2="230" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="226" y1="220" x2="340" y2="220" stroke="#2563eb" stroke-width="1.4"/>
      <text x="234" y="154" font-size="13" font-weight="700" fill="#1d4ed8">P</text>
      <text x="232" y="234" font-size="12" fill="#1d4ed8">O</text>
      <text x="320" y="234" font-size="13" font-weight="700" fill="#1d4ed8">ρ</text>
      <line x1="246" y1="220" x2="330" y2="152" stroke="#1d4ed8" stroke-width="1.8"/>`,
      365,
      248
    ),
  },
  138: {
    imageName: 'ktg_q138_spring_piston_cylinder.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Cylinder wall -->
      <polyline points="200,52 62,52 62,148 200,148" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <!-- Heater coil inside -->
      <line x1="44" y1="74" x2="96" y2="74" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="44" y1="126" x2="96" y2="126" stroke="#0f172a" stroke-width="1.4"/>
      <polyline points="96,74 96,86 90,90 102,96 90,102 102,108 90,114 96,118 96,126" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Piston -->
      <rect x="176" y="54" width="14" height="92" fill="url(#wallHatch)" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Spring -->
      <polyline points="190,100 206,100 212,92 220,108 228,92 236,108 244,92 252,108 258,100 282,100" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Fixed wall -->
      <line x1="282" y1="48" x2="282" y2="152" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="282" y1="54" x2="294" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="282" y1="72" x2="294" y2="62" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="282" y1="90" x2="294" y2="80" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="282" y1="108" x2="294" y2="98" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="282" y1="126" x2="294" y2="116" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="282" y1="144" x2="294" y2="134" stroke="#0f172a" stroke-width="1.2"/>`,
      340,
      192
    ),
  },
  141: {
    imageName: 'ktg_q141_mercury_column_tube.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="34" y="28" width="292" height="34" rx="17" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <rect x="150" y="28" width="60" height="34" fill="url(#hatch)" stroke="#2563eb" stroke-width="2"/>
      <line x1="34" y1="84" x2="150" y2="84" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="82" y="74" width="20" height="20" fill="#ffffff"/>
      <text x="92" y="89" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">l₀</text>
      <line x1="150" y1="84" x2="210" y2="84" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <text x="180" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">20 cm</text>
      <line x1="210" y1="84" x2="326" y2="84" stroke="#2563eb" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="258" y="74" width="20" height="20" fill="#ffffff"/>
      <text x="268" y="89" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">l₀</text>
      <line x1="34" y1="126" x2="326" y2="126" stroke="#2563eb" stroke-width="1.5" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="150" y="116" width="60" height="20" fill="#ffffff"/>
      <text x="180" y="131" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4ed8">100 cm</text>`,
      360,
      152
    ),
  },
  142: {
    imageName: 'ktg_q142_q_vs_dt_abc.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="180" stroke="#2563eb" stroke-width="1.6" marker-start="url(#arrBlue)"/>
      <line x1="56" y1="166" x2="290" y2="166" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="68" y1="166" x2="180" y2="34" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="166" x2="232" y2="74" stroke="#2563eb" stroke-width="2"/>
      <line x1="68" y1="166" x2="256" y2="116" stroke="#2563eb" stroke-width="2"/>
      <text x="186" y="40" font-size="16" font-weight="700" font-style="italic" fill="#1d4ed8">a</text>
      <text x="238" y="80" font-size="16" font-weight="700" font-style="italic" fill="#1d4ed8">b</text>
      <text x="262" y="122" font-size="16" font-weight="700" font-style="italic" fill="#1d4ed8">c</text>
      <text x="48" y="100" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">Q</text>
      <text x="176" y="188" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">ΔT</text>`,
      320,
      204
    ),
  },
};
