function svgDataUri(body: string, width = 360, height = 210): string {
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
  <pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="8" stroke="#93c5fd" stroke-width="1.6"/>
  </pattern>
  <pattern id="hatchDark" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
  </pattern>
  <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
    <circle cx="4" cy="4" r="1.4" fill="#60a5fa"/>
  </pattern>
</defs>
`;

const C_WIRE = '#1e293b';
const C_BLUE = '#2563eb';
const C_TEXT = '#0f172a';
const C_MUTED = '#64748b';

function wire(pts: string, color = C_WIRE, sw = 1.7): string {
  return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function seg(x1: number, y1: number, x2: number, y2: number, color = C_WIRE, sw = 1.7, dash = ''): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function txt(
  x: number,
  y: number,
  t: string,
  size = 12,
  fill = C_TEXT,
  weight = '600',
  anchor = 'middle',
  italic = false
): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''} text-anchor="${anchor}" fill="${fill}">${t}</text>`;
}

function dot(cx: number, cy: number, r = 2.6, fill = C_WIRE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function term(cx: number, cy: number, r = 3.2, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.7"/>`;
}

function resH(cx: number, y: number, span = 44, color = C_BLUE): string {
  const x0 = cx - span / 2;
  const xL = x0 + 4;
  const w = span - 8;
  const n = 6;
  const dx = w / n;
  let pts = `${x0},${y} ${xL},${y}`;
  for (let i = 0; i < n; i++) {
    const px = xL + (i + 0.5) * dx;
    const py = y + (i % 2 === 0 ? -6.5 : 6.5);
    pts += ` ${px.toFixed(1)},${py}`;
  }
  pts += ` ${xL + w},${y} ${cx + span / 2},${y}`;
  return wire(pts, color, 1.8);
}

function resV(x: number, cy: number, span = 44, color = C_BLUE): string {
  const y0 = cy - span / 2;
  const yT = y0 + 4;
  const h = span - 8;
  const n = 6;
  const dy = h / n;
  let pts = `${x},${y0} ${x},${yT}`;
  for (let i = 0; i < n; i++) {
    const py = yT + (i + 0.5) * dy;
    const px = x + (i % 2 === 0 ? -6.5 : 6.5);
    pts += ` ${px},${py.toFixed(1)}`;
  }
  pts += ` ${x},${yT + h} ${x},${cy + span / 2}`;
  return wire(pts, color, 1.8);
}

function indH(cx: number, y: number, span = 44, loops = 4, color = C_BLUE): string {
  const x0 = cx - span / 2;
  const lw = span / loops;
  let d = `M ${x0} ${y}`;
  for (let i = 0; i < loops; i++) {
    const x1 = x0 + i * lw;
    const x2 = x1 + lw;
    d += ` C ${x1} ${y - 11}, ${x2} ${y - 11}, ${x2} ${y}`;
    if (i < loops - 1) {
      d += ` C ${x2 + 1.5} ${y + 4.5}, ${x2 - 1.5} ${y + 4.5}, ${x2} ${y}`;
    }
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
}

function capH(cx: number, y: number, gap = 7, h = 22, color = C_BLUE): string {
  return `${seg(cx - gap / 2, y - h / 2, cx - gap / 2, y + h / 2, color, 2.2)}${seg(cx + gap / 2, y - h / 2, cx + gap / 2, y + h / 2, color, 2.2)}`;
}

function capV(x: number, cy: number, gap = 7, w = 22, color = C_BLUE): string {
  return `${seg(x - w / 2, cy - gap / 2, x + w / 2, cy - gap / 2, color, 2.2)}${seg(x - w / 2, cy + gap / 2, x + w / 2, cy + gap / 2, color, 2.2)}`;
}

function batH(cx: number, y: number, plusLeft = true, color = C_BLUE): string {
  const lx = plusLeft ? cx - 4 : cx + 4;
  const sx = plusLeft ? cx + 4 : cx - 4;
  return `${seg(lx, y - 13, lx, y + 13, color, 1.8)}${seg(sx, y - 7, sx, y + 7, color, 3.0)}`;
}

function batV(x: number, cy: number, plusTop = true, color = C_BLUE): string {
  const ly = plusTop ? cy - 4 : cy + 4;
  const sy = plusTop ? cy + 4 : cy - 4;
  return `${seg(x - 13, ly, x + 13, ly, color, 1.8)}${seg(x - 7, sy, x + 7, sy, color, 3.0)}`;
}

function swH(cx: number, y: number, open = true, color = C_BLUE): string {
  const x1 = cx - 13;
  const x2 = cx + 13;
  return `${dot(x1, y, 2.4, color)}${dot(x2, y, 2.4, color)}${open ? seg(x1, y, x2 - 2, y - 9, color, 1.8) : seg(x1, y, x2, y, color, 1.8)}`;
}

function swV(x: number, cy: number, open = true, color = C_BLUE): string {
  const y1 = cy - 13;
  const y2 = cy + 13;
  return `${dot(x, y1, 2.4, color)}${dot(x, y2, 2.4, color)}${open ? seg(x, y1, x + 9, y2 - 2, color, 1.8) : seg(x, y1, x, y2, color, 1.8)}`;
}

function meter(cx: number, cy: number, label: string, r = 11, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>${txt(cx, cy + 4, label, 10.5, color, '700')}`;
}

function ground(cx: number, y: number, color = C_WIRE): string {
  return `${seg(cx, y, cx, y + 7, color, 1.6)}${seg(cx - 10, y + 7, cx + 10, y + 7, color, 1.8)}${seg(cx - 6, y + 11, cx + 6, y + 11, color, 1.6)}${seg(cx - 2.5, y + 15, cx + 2.5, y + 15, color, 1.5)}`;
}

function diodeV(x: number, cy: number, down = true, color = C_WIRE): string {
  if (down) {
    return `<polygon points="${x - 7},${cy - 6} ${x + 7},${cy - 6} ${x},${cy + 6}" fill="#ffffff" stroke="${color}" stroke-width="1.7"/>${seg(x - 7, cy + 6, x + 7, cy + 6, color, 2.0)}`;
  }
  return `<polygon points="${x - 7},${cy + 6} ${x + 7},${cy + 6} ${x},${cy - 6}" fill="#ffffff" stroke="${color}" stroke-width="1.7"/>${seg(x - 7, cy - 6, x + 7, cy - 6, color, 2.0)}`;
}

function dimArrowV(x: number, y1: number, y2: number, color = C_BLUE): string {
  return `<line x1="${x}" y1="${y1 + 2}" x2="${x}" y2="${y2 - 2}" stroke="${color}" stroke-width="1.3" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>`;
}

function dimArrowH(x1: number, x2: number, y: number, color = C_BLUE): string {
  return `<line x1="${x1 + 2}" y1="${y}" x2="${x2 - 2}" y2="${y}" stroke="${color}" stroke-width="1.3" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>`;
}

export const CAPACITOR_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  2: {
    imageName: 'cap_q02_steady_state_ladder.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(50, 44, 50, 96)}${batV(50, 100, true)}${seg(50, 104, 50, 156)}
      ${wire('50,44 128,44')}${resH(150, 44, 44)}${wire('172,44 206,44')}${resH(228, 44, 44)}${wire('250,44 282,44')}${resH(304, 44, 44)}${wire('326,44 342,44 342,96.5')}
      ${capV(342, 100, 7, 22)}${wire('342,103.5 342,156 250,156')}
      ${wire('50,156 128,156')}${resH(150, 156, 44)}${wire('172,156 206,156')}${resH(228, 156, 44)}
      ${seg(110, 44, 110, 78)}${resV(110, 100, 44)}${seg(110, 122, 110, 156)}
      ${seg(190, 44, 190, 78)}${resV(190, 100, 44)}${seg(190, 122, 190, 156)}
      ${seg(268, 44, 268, 78)}${resV(268, 100, 44)}${seg(268, 122, 268, 156)}
      ${txt(26, 104, '12 V', 11.5, C_TEXT)}
      ${txt(150, 29, '5 Ω', 11)}${txt(228, 29, '4 Ω', 11)}${txt(304, 29, '10 Ω', 11)}
      ${txt(150, 177, '2 Ω', 11)}${txt(228, 177, '2 Ω', 11)}
      ${txt(129, 104, '12 Ω', 10.5)}${txt(210, 104, '10 Ω', 10.5)}${txt(286, 104, '4 Ω', 10.5)}
      ${txt(318, 134, '100 μF', 10.5, C_BLUE)}`,
      370,
      194
    ),
  },
  3: {
    imageName: 'cap_q03_three_dielectrics.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(180, 26, 180, 54)}${seg(180, 146, 180, 174)}
      ${txt(166, 42, '+', 14, C_TEXT)}${txt(166, 166, '−', 14, C_TEXT)}
      <rect x="90" y="54" width="180" height="46" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="90" y="100" width="90" height="46" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="180" y="100" width="90" height="46" fill="url(#dots)" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(88, 54, 272, 54, C_BLUE, 2.4)}${seg(88, 146, 272, 146, C_BLUE, 2.4)}
      ${txt(180, 82, 'K₁', 14, C_TEXT)}
      ${txt(135, 128, 'K₂', 14, C_TEXT)}
      ${txt(225, 128, 'K₃', 14, C_TEXT)}
      ${txt(225, 70, 'A', 12, C_MUTED)}
      ${dimArrowV(70, 54, 100)}${txt(54, 81, 'd/2', 11.5, C_BLUE)}
      ${dimArrowV(288, 54, 146)}${txt(302, 104, 'd', 12, C_BLUE)}
      ${dimArrowH(180, 270, 162)}${txt(225, 178, 'A/2', 11.5, C_BLUE)}`,
      360,
      192
    ),
  },
  5: {
    imageName: 'cap_q05_two_dielectric_layers.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(180, 22, 180, 48)}${seg(180, 144, 180, 170)}
      <rect x="76" y="48" width="208" height="48" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.5"/>
      <rect x="76" y="96" width="208" height="48" fill="url(#dots)" stroke="${C_BLUE}" stroke-width="1.5"/>
      ${seg(74, 48, 286, 48, C_BLUE, 2.4)}${seg(74, 144, 286, 144, C_BLUE, 2.4)}
      ${txt(166, 77, 'k = 5', 13, C_TEXT)}
      ${txt(166, 125, 'k = 3', 13, C_TEXT)}
      ${dimArrowV(235, 48, 96)}${txt(253, 76, 'd/2', 11.5, C_BLUE)}
      ${dimArrowV(235, 96, 144)}${txt(253, 124, 'd/2', 11.5, C_BLUE)}`,
      360,
      188
    ),
  },
  7: {
    imageName: 'cap_q07_four_capacitors.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('52,92 84,92')}${capH(88, 92, 8, 24)}${wire('92,92 146,92')}
      ${capH(150, 92, 8, 24)}${wire('154,92 206,92')}
      ${capH(210, 92, 8, 24)}${wire('214,92 266,92')}
      ${capH(270, 92, 8, 24)}${wire('274,92 316,92')}
      ${wire('52,92 52,44 316,44 316,92')}
      ${wire('316,68 336,68 336,154')}
      ${wire('118,92 118,136 240,136 240,92')}
      ${seg(180, 92, 180, 154)}
      ${dot(52, 92)}${dot(118, 92)}${dot(180, 92)}${dot(240, 92)}${dot(316, 92)}${dot(316, 68)}
      ${txt(88, 118, 'C', 13)}${txt(150, 118, 'C', 13)}${txt(210, 68, 'C', 13)}${txt(270, 118, 'C', 13)}
      ${txt(180, 170, 'A', 13, C_TEXT, '700')}${txt(336, 170, 'B', 13, C_TEXT, '700')}`,
      370,
      188
    ),
  },
  9: {
    imageName: 'cap_q09_steady_state_rc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('68,48 140,48')}${capH(144, 48, 7, 22)}${wire('148,48 180,48 180,104')}
      ${wire('68,48 68,160 144,160')}${batH(148, 160, true)}${wire('152,160 292,160 292,104 268,104')}
      ${wire('68,104 102,104')}${resH(124, 104, 44)}${wire('146,104 224,104')}${resH(246, 104, 44)}
      ${dot(68, 104)}${dot(180, 104)}
      ${txt(144, 28, '8 μF', 12, C_BLUE)}
      ${txt(124, 86, '10 Ω', 12)}${txt(246, 86, '15 Ω', 12)}
      ${txt(148, 184, '5 V', 12)}`,
      360,
      198
    ),
  },
  10: {
    imageName: 'cap_q10_two_vertical_dielectrics.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="86" y="48" width="94" height="96" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="180" y="48" width="94" height="96" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(84, 48, 276, 48, C_BLUE, 2.5)}${seg(84, 144, 276, 144, C_BLUE, 2.5)}
      ${dimArrowV(62, 48, 144)}${txt(46, 101, 'd', 13, C_BLUE)}
      ${txt(133, 101, 'K₁ = 2', 13, C_TEXT)}
      ${txt(227, 101, 'K₂ = 3', 13, C_TEXT)}`,
      350,
      180
    ),
  },
  14: {
    imageName: 'cap_q14_three_rung_rc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('66,46 130,46')}${batH(134, 46, true)}${wire('138,46 218,46')}${resH(240, 46, 44)}${wire('262,46 298,46 298,158 212,158')}
      ${wire('66,46 66,158 168,158')}${resH(190, 158, 44)}
      ${wire('66,102 130,102')}${capH(134, 102, 7, 22)}${wire('138,102 218,102')}${resH(240, 102, 44)}${wire('262,102 298,102')}
      ${dot(66, 102)}${dot(298, 102)}
      ${txt(134, 26, '10 V', 12)}${txt(116, 60, '+', 11)}${txt(150, 60, '−', 11)}
      ${txt(240, 28, 'R₁ = 4 Ω', 11.5)}
      ${txt(134, 83, 'C', 11.5, C_BLUE)}${txt(134, 126, '10 μF', 11.5, C_BLUE)}
      ${txt(240, 84, 'R₂ = 5 Ω', 11.5)}
      ${txt(190, 180, 'R₃ = 6 Ω', 11.5)}`,
      360,
      196
    ),
  },
  17: {
    imageName: 'cap_q17_vertical_bridge_ground.svg',
    image: svgDataUri(
      `${DEFS}
      ${dot(180, 32, 3.2, C_BLUE)}${txt(198, 36, '9 V', 12)}
      ${wire('180,32 180,44 118,44 118,62')}${resV(118, 84, 44)}${seg(118, 106, 118, 134)}
      ${capV(118, 138, 7, 22)}${wire('118,142 118,176 242,176 242,152')}
      ${wire('180,44 242,44 242,80')}${capV(242, 84, 7, 22)}${seg(242, 88, 242, 114)}${resV(242, 136, 44)}
      ${ground(180, 176)}
      ${dot(118, 114, 2.8, C_BLUE)}${dot(242, 110, 2.8, C_BLUE)}
      ${txt(102, 118, 'A', 12)}${txt(258, 114, 'B', 12)}
      ${txt(94, 88, '6 Ω', 11.5)}${txt(90, 142, '3 μF', 11.5, C_BLUE)}
      ${txt(270, 88, '6 μF', 11.5, C_BLUE)}${txt(268, 140, '3 Ω', 11.5)}`,
      360,
      206
    ),
  },
  19: {
    imageName: 'cap_q19_wheatstone_rc.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 42, 58, 96)}${batV(58, 100, true)}${seg(58, 104, 58, 158)}
      ${wire('58,42 222,42')}${wire('58,158 222,158')}
      ${wire('222,42 150,100 222,158 294,100 222,42')}
      ${resH(186, 71, 30)}${resH(258, 71, 30)}
      ${resH(186, 129, 30)}${resH(258, 129, 30)}
      ${seg(150, 100, 218, 100)}${capH(222, 100, 7, 22)}${seg(226, 100, 294, 100)}
      ${dot(150, 100)}${dot(294, 100)}
      ${txt(40, 84, '+', 12)}${txt(32, 104, '10 V', 12)}
      ${txt(136, 104, 'A', 12)}${txt(308, 104, 'B', 12)}
      ${txt(172, 60, 'R₁ = 1 Ω', 10.5)}${txt(274, 60, 'R₃ = 6 Ω', 10.5)}
      ${txt(172, 146, 'R₂ = 2 Ω', 10.5)}${txt(274, 146, 'R₄ = 4 Ω', 10.5)}
      ${txt(222, 122, 'C', 11.5, C_BLUE)}`,
      360,
      188
    ),
  },
  20: {
    imageName: 'cap_q20_three_parallel.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('136,42 224,42')}${capH(180, 42, 7, 20)}
      ${wire('136,82 224,82')}${capH(180, 82, 7, 20)}
      ${wire('136,122 224,122')}${capH(180, 122, 7, 20)}
      ${seg(136, 42, 136, 162)}${seg(224, 42, 224, 162)}
      <line x1="138" y1="162" x2="222" y2="162" stroke="${C_BLUE}" stroke-width="1.4" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      <rect x="150" y="152" width="60" height="18" fill="#ffffff"/>
      ${txt(180, 165, 'V = 10 V', 11.5, C_TEXT)}
      ${txt(200, 26, 'C₁ = 2 μF', 11.5, C_BLUE)}
      ${txt(200, 66, 'C₂ = x μF', 11.5, C_BLUE)}
      ${txt(200, 106, 'C₃ = 3 μF', 11.5, C_BLUE)}`,
      360,
      184
    ),
  },
  21: {
    imageName: 'cap_q21_diamond_capacitor.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 34, 58, 96)}${batV(58, 100, true)}${seg(58, 104, 58, 166)}
      ${wire('58,34 220,34')}${wire('58,166 220,166')}
      ${wire('220,34 148,100 220,166 292,100 220,34')}
      ${resH(184, 67, 30)}${resH(256, 67, 30)}
      ${resH(184, 133, 30)}${resH(256, 133, 30)}
      ${seg(148, 100, 216, 100)}${capH(220, 100, 7, 20)}${seg(224, 100, 292, 100)}
      ${dot(148, 100)}${dot(292, 100)}
      ${txt(34, 104, '12 V', 12)}
      ${txt(166, 56, '3 Ω', 11.5)}${txt(274, 56, '4 Ω', 11.5)}
      ${txt(166, 148, '9 Ω', 11.5)}${txt(274, 148, '2 Ω', 11.5)}
      ${txt(220, 82, '6 μF', 11.5, C_BLUE)}`,
      360,
      190
    ),
  },
  22: {
    imageName: 'cap_q22_six_capacitor_ladder.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(66, 42, 66, 94)}${batV(66, 98, true)}${seg(66, 102, 66, 154)}
      ${wire('66,42 130,42')}${capH(134, 42, 7, 20)}${wire('138,42 216,42')}${capH(220, 42, 7, 20)}${wire('224,42 292,42 292,94')}
      ${capV(292, 98, 7, 22)}${wire('292,102 292,154 224,154')}
      ${wire('66,154 130,154')}${capH(134, 154, 7, 20)}${wire('138,154 216,154')}${capH(220, 154, 7, 20)}
      ${seg(177, 42, 177, 94)}${capV(177, 98, 7, 22)}${seg(177, 102, 177, 154)}
      ${dot(177, 42)}${dot(177, 154)}
      ${txt(40, 102, '10 V', 12)}
      ${txt(134, 24, 'C₁', 12, C_BLUE)}${txt(220, 24, 'C₃', 12, C_BLUE)}
      ${txt(198, 102, 'C₂', 12, C_BLUE)}${txt(312, 102, 'C₄', 12, C_BLUE)}
      ${txt(134, 178, 'C₆', 12, C_BLUE)}${txt(220, 178, 'C₅', 12, C_BLUE)}`,
      360,
      194
    ),
  },
  24: {
    imageName: 'cap_q24_four_plates_joined.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(145, 22, 145, 48)}
      ${seg(80, 48, 210, 48, C_BLUE, 2.2)}${dot(80, 48, 3, C_BLUE)}${dot(210, 48, 3, C_BLUE)}
      ${seg(80, 74, 210, 74, C_BLUE, 2.2)}${dot(80, 74, 3, C_BLUE)}${dot(210, 74, 3, C_BLUE)}
      ${seg(80, 118, 210, 118, C_BLUE, 2.2)}${dot(80, 118, 3, C_BLUE)}${dot(210, 118, 3, C_BLUE)}
      ${seg(80, 144, 210, 144, C_BLUE, 2.2)}${dot(80, 144, 3, C_BLUE)}${dot(210, 144, 3, C_BLUE)}
      ${seg(145, 74, 145, 118, C_BLUE, 1.8)}
      ${seg(145, 144, 145, 170)}
      ${dimArrowV(224, 48, 74)}${txt(238, 65, 'a', 12, C_BLUE)}
      ${dimArrowV(62, 74, 118)}${txt(34, 100, 'c = 1 mm', 11, C_BLUE)}
      ${dimArrowV(224, 118, 144)}${txt(238, 135, 'b', 12, C_BLUE)}
      ${dimArrowV(270, 48, 144)}${txt(308, 100, 'd = 5 mm', 11.5, C_BLUE)}`,
      360,
      188
    ),
  },
  25: {
    imageName: 'cap_q25_partial_dielectric_slab.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="78" y="42" width="164" height="10" fill="${C_BLUE}"/>
      <rect x="78" y="88" width="164" height="44" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.6"/>
      <rect x="78" y="132" width="164" height="10" fill="${C_BLUE}"/>
      ${dimArrowV(42, 42, 142)}${txt(28, 96, 'd', 12, C_BLUE)}
      ${dimArrowV(64, 88, 132)}${txt(53, 114, 'x', 12, C_BLUE)}
      ${txt(254, 51, 'Plate - 1', 11.5, C_BLUE, '600', 'start')}
      ${txt(254, 106, 'Dielectric', 11.5, C_BLUE, '600', 'start')}
      ${txt(254, 140, 'Plate - 2', 11.5, C_BLUE, '600', 'start')}`,
      360,
      174
    ),
  },
  26: {
    imageName: 'cap_q26_bridge_steady_state.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,90 156,28 248,90 156,152 64,90')}
      ${wire('64,90 64,174 150,174')}${batH(154, 174, true)}${wire('158,174 266,174 266,90 248,90')}
      ${resH(110, 59, 28)}${resH(110, 121, 28)}${resH(202, 121, 28)}
      ${wire('156,28 192,48')}${resH(204, 56, 26)}${wire('216,64 228,74')}${capH(232, 77, 6, 16)}${wire('236,80 248,90')}
      ${wire('156,28 168,48')}${capH(172, 54, 6, 16)}${wire('176,60 192,76')}${resH(202, 82, 24)}${wire('214,88 248,90')}
      ${txt(156, 18, 'B', 12)}${txt(48, 94, 'A', 12)}${txt(258, 82, 'C', 12)}${txt(156, 167, 'D', 12)}
      ${txt(94, 54, '2 Ω', 11)}${txt(94, 134, '10 Ω', 11)}${txt(218, 134, '2 Ω', 11)}
      ${txt(220, 44, '2 Ω', 10.5)}${txt(250, 62, '1 μF', 10.5, C_BLUE)}
      ${txt(186, 44, '1 μF', 10.5, C_BLUE)}${txt(196, 98, '1 Ω', 10.5)}
      ${txt(126, 192, '6 V', 11.5)}`,
      350,
      204
    ),
  },
  31: {
    imageName: 'cap_q31_three_plates_areas.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(96, 46, 276, 46, C_BLUE, 2.2)}
      ${seg(96, 94, 276, 94, C_BLUE, 2.2)}
      ${seg(96, 158, 276, 158, C_BLUE, 2.2)}
      ${txt(78, 50, 'P₁', 12, C_BLUE)}${txt(78, 98, 'P₂', 12, C_BLUE)}${txt(78, 162, 'P₃', 12, C_BLUE)}
      ${txt(126, 30, 'A/6', 11.5, C_BLUE)}${txt(186, 30, 'A/3', 11.5, C_BLUE)}${txt(246, 30, 'A/2', 11.5, C_BLUE)}
      ${dimArrowV(106, 46, 94)}${txt(90, 74, 'd/3', 11, C_BLUE)}
      ${dimArrowV(142, 94, 158)}${txt(128, 130, 'd', 12, C_BLUE)}`,
      360,
      184
    ),
  },
  32: {
    imageName: 'cap_q32_steady_state_circuit.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('68,46 130,46')}${batH(134, 46, true)}${wire('138,46 218,46')}${resH(240, 46, 44)}${wire('262,46 296,46 296,158 262,158')}
      ${wire('68,46 68,158 128,158')}${capH(132, 158, 7, 22)}${wire('136,158 218,158')}${resH(240, 158, 44)}
      ${wire('68,102 158,102')}${resH(180, 102, 44)}${wire('202,102 296,102')}
      ${dot(68, 102)}${dot(296, 102)}
      ${txt(134, 28, 'E = 10 V', 11.5)}${txt(240, 28, 'r = 10 Ω', 11.5)}
      ${txt(180, 84, 'R = 100 Ω', 11.5)}
      ${txt(132, 138, 'C = 1.1 μF', 11.5, C_BLUE)}${txt(240, 180, "R' = 200 Ω", 11.5)}`,
      360,
      196
    ),
  },
  34: {
    imageName: 'cap_q34_conducting_foil_dielectrics.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(90, 46, 220, 46, C_BLUE, 2.2)}
      ${seg(90, 84, 220, 84, C_WIRE, 1.8)}
      ${seg(90, 148, 220, 148, C_BLUE, 2.2)}
      ${wire('220,46 254,46 254,94')}${batH(254, 98, true)}${seg(240, 98, 268, 98, C_BLUE, 2.2)}
      ${wire('220,148 254,148 254,102')}
      ${txt(155, 70, 'εᵣ₁ = 3; t₁ = 0.5 mm', 11.5, C_BLUE)}
      ${txt(155, 120, 'εᵣ₂ = 4; t₂ = 1 mm', 11.5, C_BLUE)}
      ${txt(296, 102, '100 V', 12, C_TEXT)}`,
      360,
      180
    ),
  },
  36: {
    imageName: 'cap_q36_switch_two_capacitors.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('88,48 158,48')}${swH(172, 48, true)}${wire('186,48 272,48 272,96')}
      ${seg(88, 48, 88, 96)}${capV(88, 100, 7, 24)}${wire('88,104 88,154 272,154 272,104')}
      ${capV(272, 100, 7, 24)}
      ${txt(60, 104, '5 μF', 12, C_BLUE)}${txt(112, 104, 'C₁', 12)}
      ${txt(304, 104, '10 μF', 12, C_BLUE)}${txt(250, 104, 'C₂', 12)}`,
      360,
      182
    ),
  },
  37: {
    imageName: 'cap_q37_stair_capacitor.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(42, 34, 92, 34, C_BLUE, 2.2)}${seg(92, 34, 92, 62, C_WIRE, 1.6)}
      ${seg(92, 62, 142, 62, C_BLUE, 2.2)}${seg(142, 62, 142, 90, C_WIRE, 1.6)}
      ${seg(142, 90, 192, 90, C_BLUE, 2.2)}${seg(192, 90, 192, 118, C_WIRE, 1.6)}
      ${seg(192, 118, 142, 118, C_BLUE, 2.2)}${seg(142, 118, 142, 146, C_WIRE, 1.6)}
      ${seg(142, 146, 92, 146, C_BLUE, 2.2)}${seg(92, 146, 92, 174, C_WIRE, 1.6)}
      ${seg(92, 174, 42, 174, C_BLUE, 2.2)}
      ${txt(67, 26, 'A', 11, C_BLUE)}${txt(117, 54, 'A', 11, C_BLUE)}${txt(167, 82, 'A', 11, C_BLUE)}
      ${txt(167, 134, 'A', 11, C_BLUE)}${txt(117, 162, 'A', 11, C_BLUE)}${txt(67, 190, 'A', 11, C_BLUE)}
      ${dimArrowV(102, 34, 62)}${txt(112, 52, 'b', 10.5, C_BLUE)}
      ${dimArrowV(152, 62, 90)}${txt(162, 80, 'b', 10.5, C_BLUE)}
      ${dimArrowV(202, 90, 118)}${txt(212, 108, 'b', 10.5, C_BLUE)}
      ${dimArrowV(152, 118, 146)}${txt(162, 136, 'b', 10.5, C_BLUE)}
      ${dimArrowV(102, 146, 174)}${txt(112, 164, 'b', 10.5, C_BLUE)}`,
      300,
      204
    ),
  },
  39: {
    imageName: 'cap_q39_six_capacitors_bypass.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(34, 104)}${txt(22, 108, 'A', 12, C_TEXT, '700')}
      ${wire('38,104 72,104')}${capH(76, 104, 6, 20)}${wire('80,104 124,104')}
      ${capH(128, 104, 6, 20)}${wire('132,104 176,104')}
      ${capH(180, 104, 6, 20)}${wire('184,104 228,104')}
      ${capH(232, 104, 6, 20)}${wire('236,104 278,104')}
      ${capH(282, 104, 6, 20)}${wire('286,104 328,104')}
      ${capH(332, 104, 6, 20)}${wire('336,104 366,104')}${term(370, 104)}${txt(384, 108, 'B', 12, C_TEXT, '700')}
      ${wire('52,104 52,54 154,54 154,104')}
      ${wire('102,104 102,150 206,150 206,104')}
      ${wire('206,104 206,54 306,54 306,104')}
      ${txt(84, 44, '8 μF', 10.5, C_BLUE)}${txt(124, 44, '8 μF', 10.5, C_BLUE)}
      ${txt(128, 130, '8 μF', 10.5, C_BLUE)}${txt(180, 130, '8 μF', 10.5, C_BLUE)}
      ${txt(232, 130, '8 μF', 10.5, C_BLUE)}${txt(282, 130, '8 μF', 10.5, C_BLUE)}`,
      400,
      176
    ),
  },
  41: {
    imageName: 'cap_q41_three_resistors_cap.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(96, 40, 96, 86)}${batV(96, 90, true)}${seg(96, 94, 96, 174)}
      ${wire('96,40 176,40 176,46')}${resV(176, 62, 30)}${seg(176, 77, 176, 86)}
      ${resV(176, 102, 30)}${seg(176, 117, 176, 128)}${resV(176, 144, 30)}${seg(176, 159, 176, 174)}
      ${wire('96,174 252,174 252,126')}${capV(252, 122, 7, 22)}${wire('252,118 252,82 176,82')}
      ${ground(176, 174)}
      ${dot(176, 82)}${dot(176, 174)}
      ${txt(70, 94, '6 V', 12)}
      ${txt(148, 66, '2 kΩ', 11.5)}${txt(148, 106, '2 kΩ', 11.5)}${txt(148, 148, '2 kΩ', 11.5)}
      ${txt(296, 126, 'C = 50 μF', 11.5, C_BLUE)}`,
      360,
      204
    ),
  },
  42: {
    imageName: 'cap_q42_discharging_rc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('96,74 146,74')}${capH(150, 74, 7, 24)}${wire('154,74 202,74')}${resH(224, 74, 44)}${wire('246,74 268,74 268,144 196,144')}
      ${wire('96,74 96,144 170,144')}${swH(183, 144, true)}
      ${txt(150, 48, 'C = 3 μF', 12, C_BLUE)}
      ${txt(150, 106, 'q = 30 μC', 12, C_TEXT)}
      ${txt(224, 54, '5 MΩ', 12)}`,
      360,
      180
    ),
  },
  44: {
    imageName: 'cap_q44_two_switches_c1_c2.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(74, 52, 74, 96)}${batV(74, 100, true)}${seg(74, 104, 74, 148)}
      ${wire('74,52 108,52')}${swH(121, 52, true)}${wire('134,52 216,52')}${swH(229, 52, true)}${wire('242,52 282,52 282,96')}
      ${seg(174, 52, 174, 96)}${capV(174, 100, 7, 22)}${seg(174, 104, 174, 148)}
      ${capV(282, 100, 7, 22)}${wire('282,104 282,148 74,148')}
      ${txt(48, 104, '10 V', 11.5)}
      ${txt(121, 34, 'S₁', 11.5)}${txt(229, 34, 'S₂', 11.5)}
      ${txt(198, 94, '2 μF', 11, C_BLUE)}${txt(194, 118, 'C₁', 11)}
      ${txt(308, 94, '8 μF', 11, C_BLUE)}${txt(304, 118, 'C₂', 11)}`,
      360,
      176
    ),
  },
  46: {
    imageName: 'cap_q46_four_vertical_plates.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(100, 56, 100, 134, C_WIRE, 1.8)}
      ${seg(148, 56, 148, 134, C_WIRE, 1.8)}
      ${seg(196, 56, 196, 134, C_WIRE, 1.8)}
      ${seg(244, 56, 244, 134, C_WIRE, 1.8)}
      ${wire('148,56 148,30 244,30 244,56')}
      ${txt(84, 58, 'A', 12)}${txt(162, 58, 'B', 12)}${txt(210, 58, 'C', 12)}${txt(258, 58, 'D', 12)}
      ${dimArrowH(100, 148, 148)}${txt(124, 164, 'd', 12, C_BLUE)}
      ${dimArrowH(148, 196, 148)}${txt(172, 164, 'd', 12, C_BLUE)}
      ${dimArrowH(196, 244, 148)}${txt(220, 164, 'd', 12, C_BLUE)}`,
      340,
      182
    ),
  },
  47: {
    imageName: 'cap_q47_vertical_half_dielectric.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="128" y="42" width="44" height="114" fill="url(#hatch)" stroke="${C_WIRE}" stroke-width="1.4"/>
      ${seg(128, 42, 128, 156, C_WIRE, 2.0)}
      ${seg(216, 42, 216, 156, C_WIRE, 2.0)}
      ${txt(150, 104, 'k', 13, C_TEXT)}
      ${dimArrowH(128, 216, 28)}${txt(172, 20, 'd', 12, C_BLUE)}
      ${dimArrowH(128, 172, 170)}${txt(150, 188, 'd/2', 11.5, C_BLUE)}`,
      340,
      202
    ),
  },
  48: {
    imageName: 'cap_q48_five_resistors_cap.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,42 126,42')}${resH(148, 42, 44)}${wire('170,42 214,42')}${capH(218, 42, 7, 22)}${wire('222,42 268,42 268,54')}
      ${resV(268, 76, 44)}${wire('268,98 268,154 166,154')}
      ${seg(190, 42, 190, 54)}${resV(190, 76, 44)}${seg(190, 98, 190, 110)}
      ${wire('84,42 84,110 126,110')}${resH(148, 110, 44)}${wire('170,110 212,110')}${resH(234, 110, 44)}${wire('256,110 268,110')}
      ${wire('84,110 84,154 158,154')}${batH(162, 154, true)}
      ${dot(190, 42)}${dot(190, 110)}${dot(84, 110)}${dot(268, 110)}
      ${txt(148, 26, 'R₁', 11.5)}${txt(218, 24, 'C', 11.5, C_BLUE)}${txt(208, 80, 'R₂', 11.5)}
      ${txt(148, 94, 'R₃', 11.5)}${txt(234, 130, 'R₄', 11.5)}${txt(286, 80, 'R₅', 11.5)}
      ${txt(162, 180, '10 V', 12)}`,
      360,
      194
    ),
  },
  52: {
    imageName: 'cap_q52_steady_state_circuit.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('86,44 158,44')}${resH(180, 44, 44)}${wire('202,44 274,44 274,156 228,156')}
      ${wire('86,44 86,156 122,156')}${batH(126, 156, true)}${wire('130,156 184,156')}${resH(206, 156, 44)}
      ${wire('86,100 122,100')}${capH(126, 100, 7, 22)}${wire('130,100 184,100')}${resH(206, 100, 44)}${wire('228,100 274,100')}
      ${dot(86, 100)}${dot(274, 100)}
      ${txt(180, 26, '2 Ω', 12)}
      ${txt(126, 126, '2 μF', 12, C_BLUE)}${txt(206, 82, '4 Ω', 12)}
      ${txt(126, 180, '2 V', 12)}${txt(206, 180, '6 Ω', 12)}`,
      360,
      196
    ),
  },
  53: {
    imageName: 'cap_q53_four_cap_bridge.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(44, 82)}${txt(30, 86, 'A', 12, C_TEXT, '700')}
      ${wire('48,82 106,82')}${capH(110, 82, 7, 22)}${wire('114,82 172,82')}
      ${capH(176, 82, 7, 22)}${wire('180,82 238,82')}
      ${capH(242, 82, 7, 22)}${wire('246,82 308,82')}${term(312, 82)}${txt(326, 86, 'B', 12, C_TEXT, '700')}
      ${wire('74,82 74,40 208,40 208,82')}
      ${wire('142,82 142,134 204,134')}${capH(208, 134, 7, 22)}${wire('212,134 282,134 282,82')}
      ${dot(74, 82)}${dot(142, 82)}${dot(208, 82)}${dot(282, 82)}
      ${txt(110, 108, 'C₁', 12, C_BLUE)}${txt(176, 108, 'C₂', 12, C_BLUE)}${txt(242, 108, 'C₃', 12, C_BLUE)}${txt(208, 160, 'C₄', 12, C_BLUE)}`,
      360,
      180
    ),
  },
  55: {
    imageName: 'cap_q55_half_filled_dielectric.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(180, 26, 180, 50)}${seg(180, 146, 180, 170)}
      ${txt(166, 40, '+', 13)}${txt(166, 164, '−', 13)}
      <rect x="92" y="50" width="176" height="48" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="92" y="98" width="176" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(90, 50, 270, 50, C_BLUE, 2.4)}${seg(90, 146, 270, 146, C_BLUE, 2.4)}
      ${txt(180, 79, 'K = 5', 13, C_TEXT)}
      ${dimArrowV(72, 50, 98)}${txt(54, 78, 'd/2', 11.5, C_BLUE)}
      ${dimArrowV(284, 50, 146)}${txt(298, 102, 'd', 12, C_BLUE)}`,
      360,
      188
    ),
  },
  57: {
    imageName: 'cap_q57_three_dielectric_configs.svg',
    image: svgDataUri(
      `${DEFS}
      ${txt(72, 22, '(A)', 11.5, C_BLUE, '700')}
      <rect x="26" y="34" width="46" height="96" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="72" y="34" width="46" height="48" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="72" y="82" width="46" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.2"/>
      ${seg(24, 34, 120, 34, C_BLUE, 2)}${seg(24, 130, 120, 130, C_BLUE, 2)}
      ${txt(49, 86, 'k₁', 11.5)}${txt(95, 62, 'k₁', 11.5)}${txt(95, 110, 'k₂', 11.5)}
      ${txt(49, 148, 'L/2', 10, C_MUTED)}${txt(95, 148, 'L/2', 10, C_MUTED)}
      ${txt(131, 62, 'd/2', 9.5, C_MUTED)}${txt(131, 110, 'd/2', 9.5, C_MUTED)}

      ${txt(206, 22, '(B)', 11.5, C_BLUE, '700')}
      <rect x="160" y="34" width="92" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="160" y="82" width="46" height="48" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="206" y="82" width="46" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.2"/>
      ${seg(158, 34, 254, 34, C_BLUE, 2)}${seg(158, 130, 254, 130, C_BLUE, 2)}
      ${txt(206, 62, 'k₂', 11.5)}${txt(183, 110, 'k₁', 11.5)}${txt(229, 110, 'k₂', 11.5)}
      ${txt(183, 148, 'L/2', 10, C_MUTED)}${txt(229, 148, 'L/2', 10, C_MUTED)}
      ${txt(265, 62, 'd/2', 9.5, C_MUTED)}${txt(265, 110, 'd/2', 9.5, C_MUTED)}

      ${txt(340, 22, '(C)', 11.5, C_BLUE, '700')}
      <rect x="294" y="34" width="46" height="48" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="340" y="34" width="46" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="294" y="82" width="46" height="48" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.2"/>
      <rect x="340" y="82" width="46" height="48" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      ${seg(292, 34, 388, 34, C_BLUE, 2)}${seg(292, 130, 388, 130, C_BLUE, 2)}
      ${txt(317, 62, 'k₁', 11.5)}${txt(363, 62, 'k₂', 11.5)}${txt(317, 110, 'k₂', 11.5)}${txt(363, 110, 'k₁', 11.5)}
      ${txt(317, 148, 'L/2', 10, C_MUTED)}${txt(363, 148, 'L/2', 10, C_MUTED)}
      ${txt(399, 62, 'd/2', 9.5, C_MUTED)}${txt(399, 110, 'd/2', 9.5, C_MUTED)}`,
      420,
      168
    ),
  },
  60: {
    imageName: 'cap_q60_series_parallel_three_caps.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(58, 66)}${txt(44, 70, 'A', 13, C_TEXT, '700')}
      ${wire('62,66 132,66')}${capH(136, 66, 7, 24)}${wire('140,66 220,66')}${capH(224, 66, 7, 24)}${wire('228,66 298,66')}${term(302, 66)}${txt(316, 70, 'B', 13, C_TEXT, '700')}
      ${wire('90,66 90,130 176,130')}${capH(180, 130, 7, 24)}${wire('184,130 270,130 270,66')}
      ${dot(90, 66)}${dot(270, 66)}
      ${txt(136, 44, 'C₁', 13, C_BLUE)}${txt(224, 44, 'C₂', 13, C_BLUE)}${txt(180, 160, 'C₃', 13, C_BLUE)}`,
      360,
      180
    ),
  },
  62: {
    imageName: 'cap_q62_two_half_dielectric_configs.svg',
    image: svgDataUri(
      `${DEFS}
      ${txt(95, 22, 'First Configuration', 11.5, C_TEXT, '700')}
      <rect x="24" y="34" width="142" height="50" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="24" y="84" width="142" height="50" fill="url(#dots)" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(22, 34, 168, 34, C_BLUE, 2.2)}${seg(22, 134, 168, 134, C_BLUE, 2.2)}
      ${txt(95, 64, 'ε₂', 13)}${txt(95, 114, 'ε₁', 13)}

      ${txt(275, 22, 'Second Configuration', 11.5, C_TEXT, '700')}
      <rect x="204" y="34" width="71" height="100" fill="url(#dots)" stroke="${C_BLUE}" stroke-width="1.4"/>
      <rect x="275" y="34" width="71" height="100" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(202, 34, 348, 34, C_BLUE, 2.2)}${seg(202, 134, 348, 134, C_BLUE, 2.2)}
      ${txt(239, 88, 'ε₂', 13)}${txt(310, 88, 'ε₁', 13)}`,
      370,
      154
    ),
  },
  63: {
    imageName: 'cap_q63_switch_c1_c2.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('88,48 158,48')}${swH(172, 48, true)}${wire('186,48 272,48 272,96')}
      ${seg(88, 48, 88, 96)}${capV(88, 100, 7, 26)}${wire('88,104 88,154 272,154 272,104')}
      ${capV(272, 100, 7, 26)}
      ${txt(172, 74, 'S', 13)}${txt(64, 104, 'C₁', 13, C_BLUE)}${txt(248, 104, 'C₂', 13, C_BLUE)}`,
      360,
      180
    ),
  },
  65: {
    imageName: 'cap_q65_q_vs_t_graph.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(74, 152, 74, 28, C_BLUE, 1.7)}${seg(74, 152, 310, 152, C_BLUE, 1.7)}
      <path d="M 74 152 Q 126 52, 284 44" fill="none" stroke="${C_BLUE}" stroke-width="2.0"/>
      <path d="M 74 152 Q 134 78, 284 68" fill="none" stroke="${C_BLUE}" stroke-width="2.0"/>
      ${txt(56, 94, 'q', 13, C_BLUE, '700')}
      ${txt(192, 174, 't', 13, C_BLUE, '700')}
      ${txt(162, 56, 'C₁', 12, C_TEXT)}${txt(186, 94, 'C₂', 12, C_TEXT)}`,
      360,
      192
    ),
  },
  68: {
    imageName: 'cap_q68_rc_charging_key.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,44 134,44')}${resH(156, 44, 44)}${wire('178,44 218,44')}${swH(232, 44, true)}${wire('246,44 292,44 292,96')}
      ${seg(78, 44, 78, 96)}${capV(78, 100, 7, 24)}${wire('78,104 78,156 292,156 292,104')}
      ${batV(292, 100, true)}
      ${txt(156, 66, 'R', 12)}${txt(232, 66, 'Key', 11.5)}
      ${txt(98, 92, 'A', 11.5)}${txt(98, 114, 'B', 11.5)}${txt(60, 104, 'air', 11, C_MUTED)}
      ${txt(318, 104, '5 V', 12)}`,
      360,
      184
    ),
  },
  70: {
    imageName: 'cap_q70_stair_plate_three_steps.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(76, 152, 260, 152, C_BLUE, 2.2)}
      ${wire('76,120 138,120 138,84 198,84 198,48 260,48')}
      ${txt(116, 138, 'A/3', 11.5, C_BLUE)}${txt(176, 102, 'A/3', 11.5, C_BLUE)}${txt(236, 66, 'A/3', 11.5, C_BLUE)}
      ${dimArrowV(64, 120, 152)}${txt(50, 140, 'd', 12, C_BLUE)}
      ${dimArrowV(124, 84, 120)}${txt(110, 106, 'd', 12, C_BLUE)}
      ${dimArrowV(184, 48, 84)}${txt(170, 70, 'd', 12, C_BLUE)}
      ${txt(168, 174, 'A', 13, C_BLUE, '700')}`,
      340,
      192
    ),
  },
  72: {
    imageName: 'cap_q72_galvanometer_bridge.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('180,28 112,86 180,144 248,86 180,28')}
      ${resH(146, 57, 28)}${capH(214, 57, 6, 18)}
      ${capH(146, 115, 6, 18)}${resH(214, 115, 28)}
      ${seg(180, 28, 180, 74)}${meter(180, 86, 'G', 11)}${seg(180, 98, 180, 144)}
      ${wire('112,86 80,86 80,174 176,174')}${batH(180, 174, true)}${wire('184,174 280,174 280,86 248,86')}
      ${txt(126, 46, '4 Ω', 11.5)}${txt(236, 46, '6 μF', 11.5, C_BLUE)}
      ${txt(214, 69, 'C₂', 10.5)}${txt(118, 112, 'C₁', 10.5)}${txt(116, 128, '4 μF', 11.5, C_BLUE)}
      ${txt(234, 128, '6 Ω', 11.5)}${txt(180, 196, '6 V', 12)}`,
      360,
      208
    ),
  },
  74: {
    imageName: 'cap_q74_three_rung_battery.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,42 134,42')}${batH(138, 42, true)}${wire('142,42 214,42')}${resH(236, 42, 44)}${wire('258,42 292,42 292,162 212,162')}
      ${wire('78,102 168,102')}${resH(190, 102, 44)}${wire('212,102 292,102')}
      ${seg(78, 42, 78, 128)}${capV(78, 132, 7, 22)}${wire('78,136 78,162 168,162')}${resH(190, 162, 44)}
      ${dot(78, 102)}${dot(292, 102)}
      ${txt(138, 24, '3 V', 12)}${txt(122, 56, '+', 11)}${txt(154, 56, '−', 11)}
      ${txt(236, 24, '4 Ω', 12)}${txt(190, 84, '6 Ω', 12)}
      ${txt(106, 136, '4 μF', 12, C_BLUE)}${txt(190, 184, '6 Ω', 12)}`,
      360,
      198
    ),
  },
  77: {
    imageName: 'cap_q77_four_cap_parallel.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(38, 96)}${wire('42,96 78,96')}
      ${wire('78,46 130,46')}${capH(134, 46, 7, 22)}${wire('138,46 284,46 284,146 138,146')}
      ${wire('78,46 78,146 130,146')}${capH(134, 146, 7, 22)}
      ${seg(190, 46, 190, 92)}${capV(190, 96, 7, 22)}${seg(190, 100, 190, 146)}
      ${seg(240, 46, 240, 92)}${capV(240, 96, 7, 22)}${seg(240, 100, 240, 146)}
      ${wire('284,96 318,96')}${term(322, 96)}
      ${dot(78, 96)}${dot(284, 96)}${dot(190, 46)}${dot(190, 146)}${dot(240, 46)}${dot(240, 146)}
      ${txt(116, 68, 'C', 12, C_BLUE)}${txt(116, 134, 'C', 12, C_BLUE)}${txt(206, 86, 'C', 12, C_BLUE)}${txt(256, 86, 'C', 12, C_BLUE)}`,
      360,
      180
    ),
  },
  78: {
    imageName: 'cap_q78_galvanometer_bridge_4v.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('180,26 112,84 180,142 248,84 180,26')}
      ${resH(146, 55, 28)}${capH(214, 55, 6, 18)}
      ${capH(146, 113, 6, 18)}${resH(214, 113, 28)}
      ${seg(180, 26, 180, 72)}${meter(180, 84, 'G', 11)}${seg(180, 96, 180, 142)}
      ${wire('112,84 78,84 78,170 176,170')}${batH(180, 170, true)}${wire('184,170 282,170 282,84 248,84')}
      ${txt(180, 17, 'B', 11.5)}${txt(100, 80, 'A', 11.5)}${txt(260, 80, 'D', 11.5)}${txt(180, 158, 'C', 11.5)}
      ${txt(126, 46, '6 Ω', 11.5)}${txt(234, 46, 'C₂', 11.5, C_BLUE)}
      ${txt(124, 124, 'C₁', 11.5, C_BLUE)}${txt(236, 124, '8 Ω', 11.5)}
      ${txt(180, 192, '4 V', 12)}`,
      360,
      204
    ),
  },
  84: {
    imageName: 'cap_q84_two_caps_key_k.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(82, 52, 82, 96)}${batV(82, 100, true)}${seg(82, 104, 82, 148)}
      ${wire('82,52 212,52')}${swH(226, 52, true)}${wire('240,52 274,52 274,96')}
      ${seg(178, 52, 178, 96)}${capV(178, 100, 7, 24)}${seg(178, 104, 178, 148)}
      ${capV(274, 100, 7, 24)}${wire('274,104 274,148 82,148')}
      ${dot(178, 52)}${dot(178, 148)}
      ${txt(62, 104, 'V', 13, C_BLUE)}${txt(226, 32, 'K', 13)}${txt(198, 104, 'C', 13, C_BLUE)}${txt(294, 104, 'C', 13, C_BLUE)}`,
      360,
      176
    ),
  },
  87: {
    imageName: 'cap_q87_v_vs_q_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${txt(24, 24, '(A)', 11, C_TEXT, '700')}${seg(52, 88, 52, 22)}${seg(52, 88, 152, 88)}
      ${seg(52, 88, 120, 56, C_BLUE, 2)}${seg(120, 56, 120, 88, C_MUTED, 1, '3,2')}${seg(52, 56, 120, 56, C_MUTED, 1, '3,2')}
      ${txt(36, 59, '2.5', 9.5, C_BLUE)}${txt(38, 36, '5', 9.5, C_BLUE)}${txt(120, 100, '5', 9.5, C_BLUE)}
      ${txt(38, 22, 'V', 10, C_BLUE)}${txt(148, 100, 'Q', 10, C_BLUE)}

      ${txt(204, 24, '(B)', 11, C_TEXT, '700')}${seg(232, 88, 232, 22)}${seg(232, 88, 332, 88)}
      <path d="M 232 88 Q 282 84, 300 34" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${seg(300, 34, 300, 88, C_MUTED, 1, '3,2')}${seg(232, 34, 300, 34, C_MUTED, 1, '3,2')}
      ${txt(216, 59, '2.5', 9.5, C_BLUE)}${txt(218, 36, '5', 9.5, C_BLUE)}${txt(300, 100, '5', 9.5, C_BLUE)}
      ${txt(218, 22, 'V', 10, C_BLUE)}${txt(328, 100, 'Q', 10, C_BLUE)}

      ${txt(24, 134, '(C)', 11, C_TEXT, '700')}${seg(52, 198, 52, 132)}${seg(52, 198, 152, 198)}
      ${seg(52, 198, 120, 144, C_BLUE, 2)}${seg(120, 144, 120, 198, C_MUTED, 1, '3,2')}${seg(52, 144, 120, 144, C_MUTED, 1, '3,2')}
      ${txt(36, 169, '2.5', 9.5, C_BLUE)}${txt(38, 146, '5', 9.5, C_BLUE)}${txt(120, 210, '5', 9.5, C_BLUE)}
      ${txt(38, 132, 'V', 10, C_BLUE)}${txt(148, 210, 'Q', 10, C_BLUE)}

      ${txt(204, 134, '(D)', 11, C_TEXT, '700')}${seg(232, 198, 232, 132)}${seg(232, 198, 332, 198)}
      <path d="M 232 198 Q 252 168, 300 166" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${seg(300, 166, 300, 198, C_MUTED, 1, '3,2')}${seg(232, 166, 300, 166, C_MUTED, 1, '3,2')}
      ${txt(216, 169, '2.5', 9.5, C_BLUE)}${txt(218, 146, '5', 9.5, C_BLUE)}${txt(300, 210, '5', 9.5, C_BLUE)}
      ${txt(218, 132, 'V', 10, C_BLUE)}${txt(328, 210, 'Q', 10, C_BLUE)}`,
      360,
      224
    ),
  },
  88: {
    imageName: 'cap_q88_air_vs_half_dielectric.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(34, 46, 154, 46, C_BLUE, 2.2)}${seg(34, 110, 154, 110, C_BLUE, 2.2)}
      ${txt(94, 142, 'Fig. 1', 14, C_BLUE, '700')}

      <rect x="266" y="46" width="60" height="64" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.2"/>
      ${seg(281, 46, 281, 110, C_BLUE, 1.4, '4,3')}${seg(296, 46, 296, 110, C_BLUE, 1.4, '4,3')}${seg(311, 46, 311, 110, C_BLUE, 1.4, '4,3')}
      ${seg(206, 46, 326, 46, C_BLUE, 2.2)}${seg(206, 110, 326, 110, C_BLUE, 2.2)}
      ${txt(266, 142, 'Fig. 2', 14, C_BLUE, '700')}`,
      360,
      166
    ),
  },
  92: {
    imageName: 'cap_q92_three_series_13v.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('68,54 114,54')}${capH(118, 54, 7, 22)}${wire('122,54 176,54')}
      ${capH(180, 54, 7, 22)}${wire('184,54 238,54')}
      ${capH(242, 54, 7, 22)}${wire('246,54 292,54 292,134 192,134')}
      ${wire('68,54 68,134 168,134')}${meter(180, 134, 'V', 11)}
      ${txt(118, 30, '10 μF', 12, C_BLUE)}${txt(180, 30, '15 μF', 12, C_BLUE)}${txt(242, 30, '20 μF', 12, C_BLUE)}
      ${txt(156, 128, '+', 12, C_BLUE)}${txt(204, 128, '−', 12, C_BLUE)}
      ${txt(180, 166, '13 V', 13, C_TEXT)}`,
      360,
      182
    ),
  },
  93: {
    imageName: 'cap_q93_vertical_half_dielectric.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="180" y="34" width="60" height="114" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.5"/>
      ${seg(120, 34, 120, 148, C_BLUE, 2.4)}${seg(240, 34, 240, 148, C_BLUE, 2.4)}
      ${txt(210, 96, 'K = 3', 13, C_TEXT)}
      ${dimArrowH(120, 240, 164)}${txt(180, 182, 'd', 12.5, C_TEXT)}`,
      360,
      194
    ),
  },
  94: {
    imageName: 'cap_q94_switch_c1_c2.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('88,52 158,52')}${swH(172, 52, true)}${wire('186,52 272,52 272,96')}
      ${seg(88, 52, 88, 96)}${capV(88, 100, 7, 24)}${wire('88,104 88,154 272,154 272,104')}
      ${capV(272, 100, 7, 24)}
      ${txt(172, 78, 'S', 13)}${txt(62, 104, 'C₁', 13, C_BLUE)}${txt(296, 104, 'C₂', 13, C_BLUE)}`,
      360,
      178
    ),
  },
  99: {
    imageName: 'cap_q99_three_caps_parallel_series.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('76,46 130,46')}${capH(134, 46, 7, 22)}${wire('138,46 218,46')}${capH(222, 46, 7, 22)}${wire('226,46 284,46')}
      ${wire('76,46 76,154 176,154')}${batH(180, 154, true)}${wire('184,154 284,154 284,46')}
      ${wire('76,100 176,100')}${capH(180, 100, 7, 22)}${wire('184,100 284,100')}
      ${dot(178, 46)}${dot(76, 100)}${dot(284, 100)}
      ${txt(94, 40, 'A', 12)}${txt(178, 34, 'D', 12)}${txt(266, 40, 'B', 12)}
      ${txt(134, 72, 'C₂', 12)}${txt(222, 72, 'C₃', 12)}${txt(180, 126, 'C₁', 12)}${txt(180, 180, 'V', 12)}`,
      360,
      194
    ),
  },
  100: {
    imageName: 'cap_q100_circuit_4uf_6ohm.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('76,44 108,44')}${capH(112, 44, 6, 20)}${wire('116,44 134,44')}${resH(154, 44, 36)}${wire('172,44 276,44 276,66')}
      ${wire('204,44 204,104 144,104')}${batH(140, 104, true)}${wire('136,104 76,104')}
      ${wire('76,44 76,162 212,162')}${resH(234, 162, 44)}${wire('256,162 276,162 276,118')}
      ${wire('236,66 316,66')}${seg(236, 66, 236, 118)}${seg(316, 66, 316, 118)}${wire('236,118 316,118')}
      ${capV(276, 66, 7, 22)}${capV(276, 118, 7, 22)}
      ${dot(76, 104)}${dot(204, 44)}
      ${txt(110, 28, '4 μF', 11)}${txt(154, 28, '6 Ω', 11)}
      ${txt(140, 88, '5 V', 11.5)}${txt(234, 184, '4 Ω', 11.5)}
      ${txt(276, 48, '2 μF', 11)}${txt(276, 142, '2 μF', 11)}`,
      360,
      198
    ),
  },
  101: {
    imageName: 'cap_q101_half_air_two_series_dielectrics.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(170, 26, 170, 42)}${seg(170, 152, 170, 170)}
      <rect x="78" y="42" width="184" height="14" fill="#ffffff" stroke="${C_WIRE}" stroke-width="1.4"/>
      <rect x="78" y="138" width="184" height="14" fill="#ffffff" stroke="${C_WIRE}" stroke-width="1.4"/>
      ${txt(170, 53, '+  +  +  +  +  +  +  +', 11)}${txt(170, 149, '−  −  −  −  −  −  −  −', 11)}
      <rect x="170" y="56" width="92" height="41" fill="url(#hatchDark)" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="170" y="97" width="92" height="41" fill="url(#hatchDark)" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="198" y="64" width="34" height="22" fill="#ffffff"/><rect x="198" y="106" width="34" height="22" fill="#ffffff"/>
      ${txt(215, 80, 'K₁', 12)}${txt(215, 122, 'K₂', 12)}
      ${txt(282, 50, '+Q', 12)}${txt(282, 152, '−Q', 12)}
      ${dimArrowV(276, 56, 138)}${txt(288, 101, 'd', 12)}`,
      360,
      184
    ),
  },
  103: {
    imageName: 'cap_q103_pendulum_capacitor_slab.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(112, 46, 112, 146, C_WIRE, 1.8)}${seg(262, 46, 262, 146, C_WIRE, 1.8)}
      <rect x="112" y="50" width="52" height="92" fill="url(#hatchDark)" stroke="${C_WIRE}" stroke-width="1.4"/>
      <rect x="114" y="60" width="48" height="32" fill="#ffffff"/>
      ${txt(138, 74, 'Medium', 10)}${txt(138, 86, '(K)', 10.5)}
      ${seg(176, 46, 240, 46, C_WIRE, 2.2)}${seg(208, 46, 208, 94, C_WIRE, 1.5)}
      ${dot(208, 94, 4.5, C_WIRE)}
      ${txt(218, 72, 'l', 11, C_TEXT, '600', 'start', true)}
      ${txt(218, 98, 'm', 11, C_TEXT, '600', 'start', true)}
      ${txt(206, 110, '+ q', 11)}${txt(208, 128, 'air', 11)}
      ${txt(92, 92, '+ V₂', 11)}${txt(282, 92, '− V₁', 11)}
      ${dimArrowH(112, 164, 156)}${txt(138, 171, 't', 11)}
      ${dimArrowH(112, 262, 174)}${txt(187, 188, 'd', 11)}`,
      360,
      198
    ),
  },
  104: {
    imageName: 'cap_q104_rc_100v_100ohm_1uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(104, 52, 104, 96)}${batV(104, 100, true)}${seg(104, 104, 104, 148)}
      ${wire('104,52 132,52')}${swH(146, 52, true)}${wire('160,52 184,52')}${resH(206, 52, 44)}${wire('228,52 256,52 256,96')}
      ${capV(256, 100, 7, 22)}${wire('256,104 256,148 104,148')}
      ${txt(74, 104, '100 V', 12)}${txt(206, 32, 'R = 100 Ω', 11.5)}${txt(294, 104, 'C = 1 μF', 11.5)}`,
      360,
      172
    ),
  },
  105: {
    imageName: 'cap_q105_three_series_slabs.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(94, 34, 94, 154, C_WIRE, 1.8)}
      ${seg(144, 34, 144, 154, C_WIRE, 1.4)}
      ${seg(212, 34, 212, 154, C_WIRE, 1.4)}
      ${seg(286, 34, 286, 154, C_WIRE, 1.8)}
      ${txt(119, 52, 'C₁', 12)}${txt(178, 52, 'C₂', 12)}${txt(249, 52, 'C₃', 12)}
      ${txt(119, 126, 'K', 12)}${txt(178, 126, '3K', 12)}${txt(249, 126, '5K', 12)}
      ${dimArrowH(94, 144, 148)}${txt(119, 166, 'd', 11)}
      ${dimArrowH(144, 212, 148)}${txt(178, 166, '2d', 11)}
      ${dimArrowH(212, 286, 148)}${txt(249, 166, '3d', 11)}`,
      360,
      180
    ),
  },
  112: {
    imageName: 'cap_q112_rc_pulse_waveforms.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(68, 66, 68, 22)}${seg(56, 54, 148, 54)}
      ${wire('68,54 68,30 88,30 88,54 114,54 114,30 134,30 134,54')}
      ${txt(48, 34, '+5V', 9.5)}${txt(48, 56, '0V', 9.5)}${txt(78, 44, '5μs', 9)}${txt(101, 66, '5μs', 9)}${txt(144, 66, 't', 10)}
      ${wire('166,28 192,28')}${resH(214, 28, 44)}${wire('236,28 292,28')}${term(296, 28)}
      ${seg(256, 28, 256, 48)}${capV(256, 52, 6, 18)}${seg(256, 56, 256, 76)}
      ${wire('166,76 292,76')}${term(162, 28)}${term(162, 76)}${term(296, 76)}
      ${txt(214, 16, '1 kΩ', 10)}${txt(234, 56, '10 nF', 9.5)}${txt(296, 56, 'V₀(t)', 10)}

      ${txt(22, 108, '(A)', 10.5, C_TEXT, '700')}${seg(44, 146, 44, 96)}${seg(44, 146, 148, 146)}
      <path d="M 44 146 Q 60 120, 74 120 L 100 120 Q 112 120, 126 120" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(32, 124, '2V', 9)}${txt(94, 158, '5μs 10μs 15μs', 8.5)}

      ${txt(196, 108, '(B)', 10.5, C_TEXT, '700')}${seg(218, 146, 218, 96)}${seg(218, 146, 322, 146)}
      <path d="M 218 146 Q 230 126, 246 124 Q 258 128, 272 132 Q 282 112, 298 112" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(206, 114, '3V', 9)}${txt(206, 128, '2V', 9)}${txt(272, 158, '5μs 10μs 15μs', 8.5)}

      ${txt(22, 182, '(C)', 10.5, C_TEXT, '700')}${seg(44, 220, 44, 170)}${seg(44, 220, 148, 220)}
      <path d="M 44 220 Q 58 196, 74 194 Q 88 214, 100 220 Q 112 198, 126 194" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(32, 198, '2V', 9)}${txt(94, 232, '5μs 10μs 15μs', 8.5)}

      ${txt(196, 182, '(D)', 10.5, C_TEXT, '700')}${seg(218, 220, 218, 170)}${seg(218, 220, 322, 220)}
      ${wire('218,220 246,194 272,220 298,194', C_BLUE, 1.6)}
      ${txt(206, 198, '2V', 9)}${txt(272, 232, '5μs 10μs 15μs', 8.5)}`,
      360,
      244
    ),
  },
  114: {
    imageName: 'cap_q114_three_caps_two_6v.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('68,46 130,46')}${capH(134, 46, 7, 22)}${wire('138,46 218,46')}${capH(222, 46, 7, 22)}${wire('226,46 292,46 292,158 226,158')}
      ${wire('68,46 68,158 130,158')}${batH(134, 158, true)}${wire('138,158 218,158')}${batH(222, 158, false)}
      ${wire('178,46 178,102 152,102')}${capH(156, 102, 7, 22)}${wire('160,102 178,102 178,158')}
      ${dot(178, 46)}${dot(178, 158)}
      ${txt(134, 28, '2 μF', 12, C_BLUE)}${txt(222, 28, '4 μF', 12, C_BLUE)}
      ${txt(194, 106, '5 μF', 12, C_BLUE)}
      ${txt(134, 184, '6 V', 12, C_BLUE)}${txt(222, 184, '6 V', 12, C_BLUE)}`,
      360,
      198
    ),
  },
  117: {
    imageName: 'cap_q117_three_caps_series_parallel.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,76 116,76')}${capH(120, 76, 7, 22)}${wire('124,76 164,76')}
      ${wire('164,46 216,46')}${capH(220, 46, 7, 22)}${wire('224,46 276,46')}
      ${wire('164,106 216,106')}${capH(220, 106, 7, 22)}${wire('224,106 276,106')}
      ${seg(164, 46, 164, 106)}${seg(276, 46, 276, 106)}
      ${wire('78,76 78,154 176,154')}${batH(180, 154, true)}${wire('184,154 294,154 294,76 276,76')}
      ${dot(164, 76)}${dot(276, 76)}
      ${txt(120, 56, 'C₁ = 15 μF', 11.5)}
      ${txt(220, 26, 'C₂', 11.5)}${txt(220, 130, 'C₃ = 8 μF', 11.5)}
      ${txt(166, 146, '+', 11)}${txt(194, 146, '−', 11)}${txt(180, 174, 'V', 12)}`,
      360,
      188
    ),
  },
  119: {
    imageName: 'cap_q119_two_diode_rc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('46,56 90,56')}${capH(94, 56, 7, 22)}${wire('98,56 144,56 144,82')}
      ${diodeV(144, 88, true)}${wire('144,94 144,128 46,128 46,110')}${resV(46, 88, 44)}${seg(46, 56, 46, 66)}
      ${txt(28, 92, 'R', 11.5)}${txt(94, 82, 'A', 12)}
      ${txt(84, 42, '+', 10)}${txt(104, 42, '−', 10)}

      ${wire('206,56 250,56')}${capH(254, 56, 7, 22)}${wire('258,56 304,56 304,82')}
      ${diodeV(304, 88, false)}${wire('304,94 304,128 206,128 206,110')}${resV(206, 88, 44)}${seg(206, 56, 206, 66)}
      ${txt(188, 92, 'R', 11.5)}${txt(254, 82, 'B', 12)}
      ${txt(244, 42, '+', 10)}${txt(264, 42, '−', 10)}`,
      360,
      154
    ),
  },
  120: {
    imageName: 'cap_q120_tilted_square_plates.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(98, 62, 246, 62, C_WIRE, 1.4, '4,3')}
      ${seg(98, 62, 246, 36, C_WIRE, 2.2)}
      ${seg(98, 126, 246, 126, C_WIRE, 2.2)}
      ${seg(98, 62, 98, 126, C_WIRE, 1.3, '3,2')}${seg(220, 40, 220, 126, C_WIRE, 1.3, '3,2')}
      <path d="M 156 62 A 58 58 0 0 0 154 52" fill="none" stroke="${C_WIRE}" stroke-width="1.3"/>
      ${txt(168, 59, 'α', 11.5)}
      ${txt(196, 34, 'V₁', 12)}${txt(206, 144, 'V₂', 12)}
      ${dimArrowV(84, 62, 126)}${txt(70, 98, 'd', 12)}
      ${dimArrowH(98, 220, 140)}${txt(159, 154, 'a', 12)}`,
      340,
      168
    ),
  },
  122: {
    imageName: 'cap_q122_variable_k_x.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="128" y="34" width="12" height="106" fill="#ffffff" stroke="${C_WIRE}" stroke-width="1.8"/>
      <rect x="220" y="34" width="12" height="106" fill="#ffffff" stroke="${C_WIRE}" stroke-width="1.8"/>
      <rect x="140" y="34" width="80" height="106" fill="url(#hatchDark)"/>
      ${txt(180, 158, 'k(x) = K(1 + αx)', 11.5, C_BLUE)}`,
      360,
      174
    ),
  },
  123: {
    imageName: 'cap_q123_four_caps_10v.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,64 134,64')}${capH(138, 64, 7, 22)}${wire('142,64 188,64')}
      ${wire('188,44 218,44')}${capH(222, 44, 7, 20)}${wire('226,44 256,44')}
      ${wire('188,84 218,84')}${capH(222, 84, 7, 20)}${wire('226,84 256,84')}
      ${seg(188, 44, 188, 84)}${seg(256, 44, 256, 84)}
      ${wire('84,64 84,114 134,114')}${capH(138, 114, 7, 22)}${wire('142,114 274,114')}
      ${wire('84,114 84,154 176,154')}${batH(180, 154, true)}${wire('184,154 274,154 274,64 256,64')}
      ${dot(84, 114)}${dot(274, 114)}
      ${txt(138, 44, '4 μF', 11.5)}${txt(222, 26, '1 μF', 11)}${txt(222, 68, '5 μF', 11)}
      ${txt(138, 136, '3 μF', 11.5)}${txt(180, 174, '10 V', 11.5)}`,
      360,
      188
    ),
  },
  124: {
    imageName: 'cap_q124_series_vs_parallel_dielectrics.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="36" y="42" width="124" height="28" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="36" y="70" width="124" height="28" fill="#e2e8f0" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="36" y="98" width="124" height="28" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.3"/>
      ${seg(34, 42, 162, 42, C_WIRE, 2.2)}${seg(34, 126, 162, 126, C_WIRE, 2.2)}
      ${txt(98, 60, 'K₁', 12)}${txt(98, 88, 'K₂', 12)}${txt(98, 116, 'K₃', 12)}
      ${txt(98, 148, '(I)', 12.5, C_TEXT, '700')}

      <rect x="200" y="42" width="41" height="84" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="241" y="42" width="42" height="84" fill="#e2e8f0" stroke="${C_WIRE}" stroke-width="1.3"/>
      <rect x="283" y="42" width="41" height="84" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.3"/>
      ${seg(198, 42, 326, 42, C_WIRE, 2.2)}${seg(198, 126, 326, 126, C_WIRE, 2.2)}
      ${txt(220, 88, 'K₁', 12)}${txt(262, 88, 'K₂', 12)}${txt(303, 88, 'K₃', 12)}
      ${txt(262, 148, '(II)', 12.5, C_TEXT, '700')}`,
      360,
      168
    ),
  },
  125: {
    imageName: 'cap_q125_pendulum_vertical_plates.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(112, 32, 112, 152, C_WIRE, 2.0)}${seg(248, 32, 248, 152, C_WIRE, 2.0)}
      ${txt(100, 44, '+', 11)}${txt(100, 60, '+', 11)}${txt(100, 76, '+', 11)}${txt(100, 92, '+', 11)}${txt(100, 108, '+', 11)}${txt(100, 124, '+', 11)}${txt(100, 140, '+', 11)}
      ${txt(260, 44, '−', 11)}${txt(260, 60, '−', 11)}${txt(260, 76, '−', 11)}${txt(260, 92, '−', 11)}${txt(260, 108, '−', 11)}${txt(260, 124, '−', 11)}${txt(260, 140, '−', 11)}
      ${seg(162, 30, 198, 30, C_WIRE, 2.2)}${seg(180, 30, 180, 104, C_WIRE, 1.6)}
      ${dot(180, 104, 4.5, C_WIRE)}
      ${txt(192, 68, 'L', 12, C_TEXT, '600', 'start')}
      ${txt(192, 104, 'm', 12, C_TEXT, '600', 'start')}
      ${txt(180, 124, 'q', 12, C_TEXT, '600')}
      <line x1="122" y1="158" x2="238" y2="158" stroke="${C_WIRE}" stroke-width="1.3" marker-end="url(#arr)"/>
      ${txt(180, 174, 'E', 12)}`,
      360,
      188
    ),
  },
  126: {
    imageName: 'cap_q126_q_vs_v_graph.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="88" y1="154" x2="88" y2="28" stroke="${C_WIRE}" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="88" y1="154" x2="278" y2="154" stroke="${C_WIRE}" stroke-width="1.6" marker-end="url(#arr)"/>
      ${seg(88, 154, 212, 34, C_WIRE, 1.8)}${seg(88, 154, 238, 96, C_WIRE, 1.8)}
      ${seg(88, 70, 174, 70, C_MUTED, 1.2, '3,2')}${seg(174, 70, 174, 154, C_MUTED, 1.2, '3,2')}
      ${seg(88, 120, 174, 120, C_MUTED, 1.2, '3,2')}
      ${txt(62, 36, 'q(μC)', 12)}${txt(272, 174, 'V (Volt)', 12)}
      ${txt(66, 74, '500', 11.5)}${txt(70, 124, '80', 11.5)}${txt(174, 172, '10 V', 11.5)}
      ${txt(220, 36, 'A', 12)}${txt(248, 100, 'B', 12)}`,
      350,
      188
    ),
  },
  128: {
    imageName: 'cap_q128_circuit_72v_10uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(68, 46, 68, 96)}${batV(68, 100, true)}${seg(68, 104, 68, 154)}
      ${wire('68,46 100,46')}${resH(122, 46, 44)}${wire('144,46 184,46')}${resH(206, 46, 44)}${wire('228,46 292,46 292,96')}
      ${capV(292, 100, 7, 22)}${wire('292,104 292,154 68,154')}
      ${seg(164, 46, 164, 78)}${resV(164, 100, 44)}${seg(164, 122, 164, 154)}
      ${seg(246, 46, 246, 78)}${resV(246, 100, 44)}${seg(246, 122, 246, 154)}
      ${dot(164, 46)}${dot(164, 154)}${dot(246, 46)}${dot(246, 154)}
      ${txt(40, 104, '72 V', 12)}
      ${txt(122, 68, '6 Ω', 11.5)}${txt(206, 68, '2 Ω', 11.5)}
      ${txt(144, 104, '4 Ω', 11.5)}${txt(224, 104, '10 Ω', 11.5)}${txt(322, 104, '10 μF', 11.5)}`,
      360,
      180
    ),
  },
  133: {
    imageName: 'cap_q133_ladder_ab_05uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${dot(76, 36, 3.2)}${txt(62, 40, 'A', 12, C_TEXT, '700')}
      ${wire('76,36 106,36')}${capH(110, 36, 6, 20)}${wire('114,36 176,36')}${capH(180, 36, 6, 20)}${wire('184,36 226,36 226,76')}
      ${seg(146, 36, 146, 76)}${capV(146, 80, 6, 20)}${seg(146, 84, 146, 124)}
      ${capV(226, 80, 6, 20)}${seg(226, 84, 226, 124)}
      ${wire('226,60 284,60 284,84')}${capV(284, 88, 6, 20)}${wire('284,92 284,124 186,124')}
      ${wire('226,102 246,102')}${capH(250, 102, 6, 20)}${wire('254,102 284,102')}
      ${wire('146,124 146,136')}${capV(146, 140, 6, 20)}${wire('146,144 146,172 288,172')}${dot(288, 172, 3.2)}${txt(302, 176, 'B', 12, C_TEXT, '700')}
      ${wire('186,124 186,136')}${capV(186, 140, 6, 20)}${wire('186,144 186,162 146,162')}
      ${txt(110, 20, 'C', 11.5)}${txt(180, 20, '2', 11.5)}
      ${txt(130, 84, '2', 11)}${txt(210, 84, '2', 11)}${txt(300, 92, '1', 11)}
      ${txt(250, 120, '2', 11)}${txt(130, 144, '2', 11)}${txt(202, 144, '2', 11)}`,
      360,
      192
    ),
  },
  134: {
    imageName: 'cap_q134_q_vs_t_piecewise.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="78" y1="146" x2="78" y2="22" stroke="${C_WIRE}" stroke-width="1.6"/>
      <line x1="78" y1="146" x2="310" y2="146" stroke="${C_WIRE}" stroke-width="1.6"/>
      ${wire('78,146 134,88 238,88 296,36', C_WIRE, 2)}
      ${seg(134, 88, 134, 146, C_MUTED, 1.3, '3,2')}
      ${seg(186, 88, 186, 146, C_MUTED, 1.3, '3,2')}
      ${seg(238, 88, 238, 146, C_MUTED, 1.3, '3,2')}
      ${txt(44, 88, 'q(μC)', 11.5)}
      ${txt(66, 36, '6', 10.5)}${txt(66, 54, '5', 10.5)}${txt(66, 72, '4', 10.5)}${txt(66, 92, '3', 10.5)}${txt(66, 110, '2', 10.5)}${txt(66, 128, '1', 10.5)}${txt(66, 148, '0', 10.5)}
      ${txt(134, 162, '2', 10.5)}${txt(186, 162, '4', 10.5)}${txt(238, 162, '6', 10.5)}${txt(290, 162, '8', 10.5)}
      ${txt(186, 180, 't(s)', 11.5)}`,
      360,
      192
    ),
  },
  135: {
    imageName: 'cap_q135_switch_a_b_c_3c.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(74, 42, 74, 96)}${batV(74, 100, true)}${seg(74, 104, 74, 156)}
      ${wire('74,42 158,42')}${dot(158, 42, 2.8)}
      ${wire('204,42 286,42 286,96')}${dot(204, 42, 2.8)}
      ${seg(180, 62, 158, 42, C_WIRE, 1.8)}${dot(180, 62, 2.8)}
      ${seg(180, 62, 180, 96)}${capV(180, 100, 7, 24)}${seg(180, 104, 180, 156)}
      ${capV(286, 100, 7, 24)}${wire('286,104 286,156 74,156')}
      ${txt(158, 30, 'A', 12)}${txt(204, 30, 'B', 12)}${txt(194, 78, 'S', 11.5)}
      ${txt(56, 104, 'ε', 13)}${txt(160, 114, 'C', 12)}${txt(262, 114, '3C', 12)}`,
      360,
      180
    ),
  },
  136: {
    imageName: 'cap_q136_four_seven_cap_configs.svg',
    image: svgDataUri(
      `${DEFS}
      ${txt(20, 26, '(A)', 10.5, C_TEXT, '700')}
      ${wire('36,36 52,36 78,16 106,16')}${capH(110, 16, 5, 14)}${wire('114,16 142,16 164,36')}
      ${wire('52,36 106,36')}${capH(110, 36, 5, 14)}${wire('114,36 190,36')}${capH(194, 36, 5, 14)}${wire('198,36 226,36')}${capH(230, 36, 5, 14)}${wire('234,36 262,36')}${capH(266, 36, 5, 14)}${wire('270,36 298,36')}${capH(302, 36, 5, 14)}${wire('306,36 334,36')}
      ${wire('52,36 78,56 106,56')}${capH(110, 56, 5, 14)}${wire('114,56 142,56 164,36')}

      ${txt(20, 82, '(B)', 10.5, C_TEXT, '700')}
      ${wire('36,94 60,94 86,74 108,74')}${capH(112, 74, 5, 14)}${wire('116,74 138,74 164,94')}
      ${wire('60,94 108,94')}${capH(112, 94, 5, 14)}${wire('116,94 186,94')}${capH(190, 94, 5, 14)}${wire('194,94 222,94')}${capH(226, 94, 5, 14)}${wire('230,94 258,94')}${capH(262, 94, 5, 14)}${wire('266,94 294,94')}${capH(298, 94, 5, 14)}${wire('302,94 334,94')}
      ${wire('190,94 190,94')}${wire('36,94 60,94')}

      ${txt(20, 138, '(C)', 10.5, C_TEXT, '700')}
      ${wire('36,144 52,144 78,120 106,120')}${capH(110, 120, 5, 12)}${wire('114,120 142,120 164,144')}
      ${wire('52,144 78,132 106,132')}${capH(110, 132, 5, 10)}${wire('114,132 142,132 164,144')}
      ${wire('52,144 106,144')}${capH(110, 144, 5, 10)}${wire('114,144 198,144')}${capH(202, 144, 5, 12)}${wire('206,144 242,144')}${capH(246, 144, 5, 12)}${wire('250,144 286,144')}${capH(290, 144, 5, 12)}${wire('294,144 334,144')}
      ${wire('52,144 78,162 106,162')}${capH(110, 162, 5, 12)}${wire('114,162 142,162 164,144')}

      ${txt(20, 198, '(D)', 10.5, C_TEXT, '700')}
      ${wire('36,204 52,204 78,180 106,180')}${capH(110, 180, 5, 10)}${wire('114,180 142,180 164,204')}
      ${wire('52,204 78,192 106,192')}${capH(110, 192, 5, 10)}${wire('114,192 142,192 164,204')}
      ${wire('52,204 106,204')}${capH(110, 204, 5, 10)}${wire('114,204 202,204')}${capH(206, 204, 5, 12)}${wire('210,204 252,204')}${capH(256, 204, 5, 12)}${wire('260,204 334,204')}
      ${wire('52,204 78,216 106,216')}${capH(110, 216, 5, 10)}${wire('114,216 142,216 164,204')}
      ${wire('52,204 78,228 106,228')}${capH(110, 228, 5, 10)}${wire('114,228 142,228 164,204')}`,
      360,
      244
    ),
  },
  137: {
    imageName: 'cap_q137_10uf_6uf_4uf_2uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('46,84 82,84')}${capH(86, 84, 7, 22)}${wire('90,84 132,84')}
      ${wire('132,62 176,62')}${capH(180, 62, 7, 22)}${wire('184,62 228,62')}
      ${wire('132,106 176,106')}${capH(180, 106, 7, 22)}${wire('184,106 228,106')}
      ${seg(132, 62, 132, 106)}${seg(228, 62, 228, 106)}
      ${wire('228,84 270,84')}${capH(274, 84, 7, 22)}${wire('278,84 314,84')}
      ${txt(86, 110, '10 μF', 12)}${txt(206, 56, '6 μF', 11.5)}${txt(206, 124, '4 μF', 11.5)}${txt(274, 110, '2 μF', 12)}`,
      360,
      154
    ),
  },
  139: {
    imageName: 'cap_q139_three_vertical_slabs.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="66" y="42" width="180" height="106" fill="#ffffff" stroke="${C_WIRE}" stroke-width="1.8"/>
      ${seg(126, 42, 126, 148, C_WIRE, 1.4, '4,3')}${seg(186, 42, 186, 148, C_WIRE, 1.4, '4,3')}
      ${txt(96, 98, 'K₁', 14)}${txt(156, 98, 'K₂', 14)}${txt(216, 98, 'K₃', 14)}
      ${dimArrowV(268, 42, 148)}${txt(296, 100, '3 mm', 12.5)}`,
      360,
      180
    ),
  },
  140: {
    imageName: 'cap_q140_four_dielectrics_2x2.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="92" y="34" width="124" height="114" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${seg(154, 34, 154, 148, C_BLUE, 1.4, '4,3')}${seg(92, 91, 216, 91, C_BLUE, 1.4, '4,3')}
      ${txt(123, 66, 'K₁', 13)}${txt(185, 66, 'K₂', 13)}
      ${txt(123, 124, 'K₃', 13)}${txt(185, 124, 'K₄', 13)}
      ${txt(234, 66, 'L/2', 12, C_TEXT, '600', 'start')}${txt(234, 124, 'L/2', 12, C_TEXT, '600', 'start')}
      ${dimArrowH(92, 154, 162)}${txt(123, 178, 'd/2', 11.5, C_BLUE)}
      ${dimArrowH(154, 216, 162)}${txt(185, 178, 'd/2', 11.5, C_BLUE)}`,
      340,
      194
    ),
  },
  141: {
    imageName: 'cap_q141_triangular_dielectric.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="86" y="42" width="168" height="10" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.6"/>
      <polygon points="86,144 254,52 254,144" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.6"/>
      <rect x="86" y="144" width="168" height="10" fill="#ffffff" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(196, 118, 'K', 14)}
      ${dimArrowV(270, 52, 144)}${txt(284, 102, 'd', 12, C_BLUE)}
      ${dimArrowH(86, 254, 168)}${txt(170, 184, 'a', 12, C_BLUE)}`,
      350,
      196
    ),
  },
  142: {
    imageName: 'cap_q142_rc_two_series_caps.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('76,54 134,54')}${capH(138, 54, 7, 22)}${wire('142,54 218,54')}${capH(222, 54, 7, 22)}${wire('226,54 284,54 284,134 246,134')}
      ${wire('76,54 76,134 106,134')}${swH(120, 134, true)}${wire('134,134 176,134')}${batH(180, 134, true)}${wire('184,134 202,134')}${resH(224, 134, 44)}
      ${txt(138, 82, 'C₁', 12, C_BLUE)}${txt(222, 82, 'C₂', 12, C_BLUE)}
      ${txt(120, 158, 'S', 12)}${txt(180, 158, 'E', 12)}${txt(224, 158, 'R', 12)}`,
      360,
      178
    ),
  },
  145: {
    imageName: 'cap_q145_two_way_switch_charge.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(74, 64, 74, 96)}${batV(74, 100, true)}${seg(74, 104, 74, 156)}
      ${wire('74,64 104,64 132,36')}${dot(132, 36, 2.8, C_BLUE)}
      ${wire('156,74 128,44')}${dot(156, 74, 2.8, C_BLUE)}${dot(180, 36, 2.8, C_BLUE)}
      ${wire('180,36 270,36 270,60')}
      ${seg(156, 74, 156, 114)}${capV(156, 118, 7, 24)}${seg(156, 122, 156, 156)}
      ${capV(270, 64, 7, 24)}${seg(270, 68, 270, 114)}${capV(270, 118, 7, 24)}${wire('270,122 270,156 74,156')}
      ${txt(94, 78, 'B', 12)}${txt(94, 104, '60 V', 12)}
      ${txt(122, 62, '(1)', 12)}${txt(162, 42, '(2)', 12)}
      ${txt(178, 124, 'C₁', 12)}${txt(292, 68, 'C₂', 12)}${txt(292, 122, 'C₃', 12)}`,
      360,
      180
    ),
  },
  146: {
    imageName: 'cap_q146_six_caps_ab_24uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(34, 52)}${txt(20, 56, 'A', 12, C_TEXT, '700')}
      ${wire('38,52 94,52')}${capH(98, 52, 7, 22)}${wire('102,52 214,52')}${capH(218, 52, 7, 22)}${wire('222,52 308,52 308,98')}
      ${seg(142, 52, 142, 86)}${capV(142, 90, 7, 22)}${seg(142, 94, 142, 124)}
      ${seg(184, 52, 184, 86)}${capV(184, 90, 7, 22)}${seg(184, 94, 184, 124)}
      ${wire('142,124 260,124')}${seg(260, 52, 260, 124)}${capV(260, 142, 7, 22)}${wire('260,146 260,164 334,164')}${term(338, 164)}${txt(350, 168, 'B', 12, C_TEXT, '700')}
      ${capV(308, 102, 7, 22)}${wire('308,106 308,164')}
      ${dot(142, 52)}${dot(184, 52)}${dot(260, 52)}${dot(260, 124)}
      ${txt(98, 32, '6 μF', 11.5, C_BLUE)}${txt(218, 32, '2 μF', 11.5, C_BLUE)}
      ${txt(116, 94, '5 μF', 11.5, C_BLUE)}${txt(208, 94, '5 μF', 11.5, C_BLUE)}
      ${txt(232, 146, '2 μF', 11.5, C_BLUE)}${txt(332, 106, '4 μF', 11.5, C_BLUE)}`,
      370,
      184
    ),
  },
  147: {
    imageName: 'cap_q147_three_parallel_caps_cde.svg',
    image: svgDataUri(
      `${DEFS}
      ${dot(44, 88, 3)}${txt(32, 92, 'A', 12)}
      ${wire('44,88 106,88')}${capH(110, 88, 7, 22)}${wire('114,88 176,88')}${capH(180, 88, 7, 22)}${wire('184,88 246,88')}${capH(250, 88, 7, 22)}${wire('254,88 316,88')}
      ${dot(316, 88, 3)}${txt(328, 92, 'B', 12)}
      ${wire('74,88 74,40 214,40 214,88')}
      ${wire('144,88 144,136 286,136 286,88')}
      ${dot(74, 88)}${dot(144, 88)}${dot(214, 88)}${dot(286, 88)}
      ${txt(74, 104, 'D', 11)}${txt(144, 80, 'C', 11)}${txt(214, 104, 'E', 11)}
      ${txt(110, 68, 'C₁', 11.5)}${txt(180, 68, 'C₂', 11.5)}${txt(250, 68, 'C₃', 11.5)}`,
      360,
      166
    ),
  },
  150: {
    imageName: 'cap_q150_four_rung_r_r1_r2_c.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,42 126,42')}${batH(130, 42, true)}${wire('134,42 190,42')}${resH(212, 42, 44)}${wire('234,42 282,42 282,162 212,162')}
      ${wire('78,42 78,162 168,162')}${resH(190, 162, 44)}
      ${wire('78,82 168,82')}${resH(190, 82, 44)}${wire('212,82 282,82')}
      ${wire('78,122 126,122')}${capH(130, 122, 7, 22)}${wire('134,122 282,122')}
      ${dot(78, 82)}${dot(282, 82)}${dot(78, 122)}${dot(282, 122)}
      ${txt(116, 26, 'E', 12)}${txt(212, 26, 'r', 12)}
      ${txt(190, 66, 'r₁', 12)}${txt(130, 144, 'C', 12, C_BLUE)}${txt(190, 184, 'r₂', 12)}`,
      360,
      198
    ),
  },
  151: {
    imageName: 'cap_q151_network_1uf_ab.svg',
    image: svgDataUri(
      `${DEFS}
      ${term(34, 46)}${txt(22, 50, 'A', 12, C_TEXT, '700')}
      ${wire('38,46 86,46')}${capH(90, 46, 6, 20)}${wire('94,46 168,46')}${capH(172, 46, 6, 20)}${wire('176,46 284,46 284,78')}
      ${seg(114, 46, 114, 78)}${capV(114, 82, 6, 20)}${seg(114, 86, 114, 140)}${capV(114, 144, 6, 20)}${seg(114, 148, 114, 174)}
      ${wire('150,46 150,140')}${capV(150, 144, 6, 20)}${wire('150,148 150,174 304,174')}${term(308, 174)}${txt(322, 178, 'B', 12, C_TEXT, '700')}
      ${wire('114,174 150,174')}
      ${wire('214,46 214,82 222,82')}${capV(214, 82, 6, 20)}${wire('214,86 214,110 250,110 250,124')}${capV(250, 128, 6, 20)}${wire('250,132 250,174')}
      ${capV(284, 82, 6, 20)}${wire('284,86 284,174')}
      ${txt(90, 26, 'C', 11.5, C_BLUE)}${txt(172, 26, '1', 11.5, C_BLUE)}
      ${txt(98, 86, '8', 11, C_BLUE)}${txt(198, 86, '6', 11, C_BLUE)}${txt(302, 86, '4', 11, C_BLUE)}
      ${txt(98, 148, '2', 11, C_BLUE)}${txt(166, 148, '2', 11, C_BLUE)}${txt(232, 132, '12', 11, C_BLUE)}`,
      360,
      196
    ),
  },
  153: {
    imageName: 'cap_q153_4uf_3uf_9uf_2uf_8v.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('66,54 114,54')}${capH(118, 54, 7, 22)}${wire('122,54 176,54')}
      ${wire('176,34 218,34')}${capH(222, 34, 7, 20)}${wire('226,34 268,34')}
      ${wire('176,74 218,74')}${capH(222, 74, 7, 20)}${wire('226,74 268,74')}
      ${seg(176, 34, 176, 74)}${seg(268, 34, 268, 74)}
      ${wire('66,54 66,112 146,112')}${capH(150, 112, 7, 22)}${wire('154,112 294,112')}
      ${wire('66,112 66,158 176,158')}${batH(180, 158, true)}${wire('184,158 294,158 294,54 268,54')}
      ${txt(118, 36, '4 μF', 11.5, C_BLUE)}${txt(222, 18, '3 μF', 11, C_BLUE)}${txt(222, 58, '9 μF', 11, C_BLUE)}
      ${txt(150, 96, '2 μF', 11.5, C_BLUE)}${txt(164, 150, '+', 11)}${txt(196, 150, '−', 11)}${txt(180, 182, '8 V', 12)}`,
      360,
      196
    ),
  },
  154: {
    imageName: 'cap_q154_bridge_switch_s.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('76,54 126,54')}${capH(130, 54, 7, 22)}${wire('134,54 226,54')}${capH(230, 54, 7, 22)}${wire('234,54 284,54')}
      ${wire('76,118 126,118')}${capH(130, 118, 7, 22)}${wire('134,118 226,118')}${capH(230, 118, 7, 22)}${wire('234,118 284,118')}
      ${seg(180, 54, 180, 72)}${swV(180, 86, true)}${seg(180, 100, 180, 118)}
      ${wire('76,54 76,162 176,162')}${batH(180, 162, true)}${wire('184,162 284,162 284,54')}
      ${txt(130, 34, '2 μF', 11.5)}${txt(230, 34, '3 μF', 11.5)}
      ${txt(130, 140, '3 μF', 11.5)}${txt(230, 140, '2 μF', 11.5)}
      ${txt(180, 44, 'a', 11)}${txt(180, 132, 'b', 11)}${txt(164, 90, 'S', 11.5)}
      ${txt(180, 184, '10V', 12)}`,
      360,
      198
    ),
  },
  155: {
    imageName: 'cap_q155_c_1uf_2uf_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('62,48 108,48')}${capH(112, 48, 6, 18)}${wire('116,48 164,48')}
      ${wire('164,28 214,28')}${capH(218, 28, 6, 18)}${wire('222,28 272,28')}
      ${wire('164,68 214,68')}${capH(218, 68, 6, 18)}${wire('222,68 272,68')}
      ${seg(164, 28, 164, 68)}${seg(272, 28, 272, 68)}
      ${wire('62,48 62,102 162,102')}${batH(166, 102, true)}${wire('170,102 292,102 292,48 272,48')}
      ${txt(112, 68, 'C', 11, C_BLUE)}${txt(218, 46, '1μF', 10.5, C_BLUE)}${txt(218, 86, '2μF', 10.5, C_BLUE)}${txt(182, 118, 'E', 11)}

      ${txt(20, 140, '(A)', 10, C_TEXT, '700')}${seg(44, 174, 44, 128)}${seg(44, 174, 150, 174)}
      ${seg(68, 166, 126, 136, C_BLUE, 1.8)}${seg(68, 166, 68, 174, C_MUTED, 1, '2,2')}${seg(126, 136, 126, 174, C_MUTED, 1, '2,2')}
      ${txt(68, 184, '1μF', 8.5)}${txt(126, 184, '3μF', 8.5)}

      ${txt(194, 140, '(B)', 10, C_TEXT, '700')}${seg(218, 174, 218, 128)}${seg(218, 174, 324, 174)}
      <path d="M 242 136 Q 266 158, 300 164" fill="none" stroke="${C_BLUE}" stroke-width="1.8"/>
      ${seg(242, 136, 242, 174, C_MUTED, 1, '2,2')}${seg(300, 164, 300, 174, C_MUTED, 1, '2,2')}
      ${txt(242, 184, '1μF', 8.5)}${txt(300, 184, '3μF', 8.5)}

      ${txt(20, 206, '(C)', 10, C_TEXT, '700')}${seg(44, 240, 44, 194)}${seg(44, 240, 150, 240)}
      ${seg(68, 224, 126, 204, C_BLUE, 1.8)}${seg(68, 224, 68, 240, C_MUTED, 1, '2,2')}${seg(126, 204, 126, 240, C_MUTED, 1, '2,2')}
      ${txt(68, 250, '1μF', 8.5)}${txt(126, 250, '3μF', 8.5)}

      ${txt(194, 206, '(D)', 10, C_TEXT, '700')}${seg(218, 240, 218, 194)}${seg(218, 240, 324, 240)}
      <path d="M 242 228 Q 266 208, 300 202" fill="none" stroke="${C_BLUE}" stroke-width="1.8"/>
      ${seg(242, 228, 242, 240, C_MUTED, 1, '2,2')}${seg(300, 202, 300, 240, C_MUTED, 1, '2,2')}
      ${txt(242, 250, '1μF', 8.5)}${txt(300, 250, '3μF', 8.5)}`,
      360,
      262
    ),
  },
  158: {
    imageName: 'cap_q158_two_batteries_5uf.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('92,42 272,42')}
      ${seg(92, 42, 92, 54)}${resV(92, 76, 44)}${seg(92, 98, 92, 114)}${batV(92, 118, true)}${seg(92, 122, 92, 154)}
      ${seg(182, 42, 182, 70)}${capV(182, 74, 7, 22)}${seg(182, 78, 182, 96)}${resV(182, 118, 44)}${seg(182, 140, 182, 154)}
      ${seg(272, 42, 272, 54)}${resV(272, 76, 44)}${seg(272, 98, 272, 114)}${batV(272, 118, true)}${seg(272, 122, 272, 154)}
      ${wire('92,154 272,154')}
      ${txt(226, 30, 'I →', 12)}${txt(136, 172, 'I₁ →', 11.5)}${txt(226, 172, 'I₂ →', 11.5)}
      ${txt(68, 78, '3 Ω', 11.5)}${txt(54, 122, '8.0 V', 11)}
      ${txt(152, 78, '5 μF', 11.5)}${txt(206, 122, '9 Ω', 11.5)}
      ${txt(294, 78, '9 Ω', 11.5)}${txt(310, 122, '16.0 V', 11)}`,
      360,
      188
    ),
  },
  159: {
    imageName: 'cap_q159_dielectric_slab_pulled_x.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(138, 34, 138, 144, C_WIRE, 2.2)}${seg(212, 34, 212, 144, C_WIRE, 2.2)}
      <rect x="142" y="20" width="66" height="62" fill="url(#hatchDark)" stroke="${C_WIRE}" stroke-width="1.5"/>
      <line x1="175" y1="68" x2="175" y2="96" stroke="${C_WIRE}" stroke-width="1.5" marker-end="url(#arr)"/>
      ${dimArrowV(124, 34, 144)}${txt(112, 94, 'l', 12, C_TEXT, '600', 'middle', true)}
      ${dimArrowV(226, 34, 82)}${txt(238, 62, 'x', 12, C_TEXT, '600', 'middle', true)}
      ${dimArrowH(138, 212, 160)}${txt(175, 176, 'd', 12)}`,
      350,
      190
    ),
  },
  165: {
    imageName: 'cap_q165_lcr_two_switches.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('96,42 174,42')}${batH(178, 42, true)}${wire('182,42 256,42 256,56')}${swV(256, 70, true)}${seg(256, 84, 256, 98)}
      ${seg(96, 42, 96, 56)}${resV(96, 78, 44)}${seg(96, 100, 96, 156)}
      ${wire('96,98 174,98')}${capH(178, 98, 7, 22)}${wire('182,98 256,98')}
      ${seg(256, 98, 256, 114)}${swV(256, 128, true)}${wire('256,142 256,156 200,156')}${indH(178, 156, 44, 4)}${wire('156,156 96,156')}
      ${dot(96, 98)}${dot(256, 98)}
      ${txt(178, 22, 'V', 12)}${txt(114, 82, 'R', 12)}${txt(274, 74, 'S₁', 12)}
      ${txt(178, 122, 'C', 12)}${txt(274, 132, 'S₂', 12)}${txt(178, 178, 'L', 12)}`,
      360,
      192
    ),
  },
  170: {
    imageName: 'cap_q170_two_circuits_charge_flow.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('46,42 86,42')}${swH(100, 42, true)}${wire('114,42 154,42 154,84')}
      ${seg(46, 42, 46, 84)}${capV(46, 88, 7, 24)}${wire('46,92 46,136 154,136 154,92')}
      ${capV(154, 88, 7, 24)}
      ${txt(100, 26, 'S', 11.5)}${txt(24, 84, '2Q', 11, C_BLUE)}${txt(24, 102, '3C', 11, C_BLUE)}
      ${txt(132, 84, 'Q', 11, C_BLUE)}${txt(132, 102, 'C', 11, C_BLUE)}
      ${txt(46, 156, 'L', 11, C_TEXT, '600', 'middle', true)}${txt(154, 156, 'R', 11, C_TEXT, '600', 'middle', true)}
      ${txt(100, 178, 'Circuit (a)', 11.5, C_TEXT, '700')}

      ${wire('216,42 256,42')}${swH(270, 42, true)}${wire('284,42 324,42 324,84')}
      ${seg(216, 42, 216, 84)}${capV(216, 88, 7, 24)}${wire('216,92 216,136 324,136 324,92')}
      ${capV(324, 88, 7, 24)}
      ${txt(270, 26, 'S', 11.5)}${txt(194, 84, '2Q', 11, C_BLUE)}${txt(194, 102, '2C', 11, C_BLUE)}
      ${txt(302, 84, 'Q', 11, C_BLUE)}${txt(302, 102, '2C', 11, C_BLUE)}
      ${txt(216, 156, 'L', 11, C_TEXT, '600', 'middle', true)}${txt(324, 156, 'R', 11, C_TEXT, '600', 'middle', true)}
      ${txt(270, 178, 'Circuit (b)', 11.5, C_TEXT, '700')}`,
      370,
      194
    ),
  },
  171: {
    imageName: 'cap_q171_discharging_v_vs_t_plot.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="74" y1="150" x2="74" y2="24" stroke="${C_WIRE}" stroke-width="1.6"/>
      <line x1="74" y1="150" x2="322" y2="150" stroke="${C_WIRE}" stroke-width="1.6"/>
      <path d="M 74 34 Q 148 118, 294 143" fill="none" stroke="${C_WIRE}" stroke-width="1.8"/>
      ${dot(74, 34, 3)}${dot(110, 68, 3)}${dot(146, 94, 3)}${dot(182, 114, 3)}${dot(218, 128, 3)}${dot(254, 138, 3)}
      ${seg(110, 68, 110, 150, C_MUTED, 1, '2,2')}${seg(146, 94, 146, 150, C_MUTED, 1, '2,2')}
      ${seg(182, 114, 182, 150, C_MUTED, 1, '2,2')}${seg(218, 128, 218, 150, C_MUTED, 1, '2,2')}
      ${txt(62, 38, '25', 10)}${txt(62, 60, '20', 10)}${txt(62, 82, '15', 10)}${txt(62, 104, '10', 10)}${txt(62, 126, '5', 10)}
      ${txt(74, 166, '0', 10)}${txt(110, 166, '50', 10)}${txt(146, 166, '100', 10)}${txt(182, 166, '150', 10)}${txt(218, 166, '200', 10)}${txt(254, 166, '250', 10)}${txt(290, 166, '300', 10)}
      ${txt(186, 184, 'Time t in seconds →', 11)}
      <text x="26" y="92" font-size="10.5" font-weight="600" text-anchor="middle" fill="${C_TEXT}" transform="rotate(-90 26 92)">Potential difference V (V)</text>`,
      360,
      196
    ),
  },
};
