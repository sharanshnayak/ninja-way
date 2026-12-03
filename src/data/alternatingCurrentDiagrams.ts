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

function txt(x: number, y: number, t: string, size = 12, fill = C_TEXT, weight = '600', anchor = 'middle', italic = false): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''} text-anchor="${anchor}" fill="${fill}">${t}</text>`;
}

function dot(cx: number, cy: number, r = 2.6, fill = C_WIRE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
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

function indH(cx: number, y: number, span = 50, loops = 4, color = C_BLUE): string {
  const x0 = cx - span / 2;
  const lw = span / loops;
  let d = `M ${x0} ${y}`;
  for (let i = 0; i < loops; i++) {
    const x1 = x0 + i * lw;
    const x2 = x1 + lw;
    d += ` C ${x1} ${y - 12}, ${x2} ${y - 12}, ${x2} ${y}`;
    if (i < loops - 1) {
      d += ` C ${x2 + 1.5} ${y + 5}, ${x2 - 1.5} ${y + 5}, ${x2} ${y}`;
    }
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`;
}

function indV(x: number, cy: number, span = 50, loops = 4, color = C_BLUE): string {
  const y0 = cy - span / 2;
  const lh = span / loops;
  let d = `M ${x} ${y0}`;
  for (let i = 0; i < loops; i++) {
    const y1 = y0 + i * lh;
    const y2 = y1 + lh;
    d += ` C ${x + 12} ${y1}, ${x + 12} ${y2}, ${x} ${y2}`;
    if (i < loops - 1) {
      d += ` C ${x - 5} ${y2 + 1.5}, ${x - 5} ${y2 - 1.5}, ${x} ${y2}`;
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

function acH(cx: number, cy: number, r = 13, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.8"/><path d="M ${cx - 7} ${cy} Q ${cx - 3.5} ${cy - 7}, ${cx} ${cy} T ${cx + 7} ${cy}" fill="none" stroke="${color}" stroke-width="1.6"/>`;
}

function meter(cx: number, cy: number, label: string, r = 11, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>${txt(cx, cy + 4, label, 10.5, color, '700')}`;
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

function lamp(cx: number, cy: number, r = 13, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.8"/><path d="M ${cx - 7} ${cy + 5} L ${cx - 4} ${cy - 4} Q ${cx} ${cy + 2}, ${cx + 4} ${cy - 4} L ${cx + 7} ${cy + 5}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
}

export const ALTERNATING_CURRENT_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  1: {
    imageName: 'ac_q01_inductor_switch.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('66,54 114,54')}${indH(142, 54, 56, 5)}${wire('170,54 246,54')}
      ${batH(250, 54, true)}${wire('254,54 300,54 300,136 196,136')}
      ${wire('66,54 66,136 170,136')}${swH(183, 136, true)}
      ${txt(142, 34, 'L = 10 mH, R = 100 Ω', 11.5, C_BLUE)}
      ${txt(250, 34, '1.0 V', 11.5, C_TEXT)}
      ${txt(183, 158, 'Switch', 11, C_MUTED)}`,
      360,
      180
    ),
  },
  4: {
    imageName: 'ac_q04_lcr_two_switches.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,52 146,52')}${capH(150, 52, 7, 22)}${wire('154,52 192,52')}
      ${resH(214, 52, 44)}${wire('236,52 310,52')}
      ${seg(64, 52, 64, 88)}${swV(64, 102, true)}${seg(64, 116, 64, 152)}
      ${seg(136, 52, 136, 77)}${indV(136, 102, 50, 4)}${seg(136, 127, 136, 152)}
      ${seg(240, 52, 240, 88)}${swV(240, 102, true)}${seg(240, 116, 240, 152)}
      ${seg(310, 52, 310, 77)}${indV(310, 102, 50, 4)}${seg(310, 127, 310, 152)}
      ${wire('64,152 174,152')}${acH(187, 152)}${wire('200,152 310,152')}
      ${txt(150, 32, 'C = 100 μF', 11.5, C_TEXT)}
      ${txt(214, 34, 'R', 12, C_TEXT)}
      ${txt(46, 106, 'S₁', 11.5, C_TEXT)}
      ${txt(116, 106, 'L₂', 11.5, C_TEXT)}
      ${txt(222, 106, 'S₂', 11.5, C_TEXT)}
      ${txt(290, 106, 'L₁', 11.5, C_TEXT)}
      ${txt(187, 182, 'V = V₀ sin(300t)', 12, C_TEXT)}`,
      360,
      198
    ),
  },
  6: {
    imageName: 'ac_q06_series_lcr.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('60,54 167,54')}${acH(180, 54)}${wire('193,54 300,54 300,126 276,126')}
      ${wire('60,54 60,126 88,126')}${indH(113, 126, 50, 5)}${wire('138,126 172,126')}
      ${capH(176, 126, 7, 22)}${wire('180,126 232,126')}${resH(254, 126, 44)}
      ${txt(180, 32, '220 V, 50 Hz', 12.5, C_TEXT)}
      ${txt(113, 106, 'L', 12, C_BLUE)}${txt(113, 156, 'X_L = 70 Ω', 11.5, C_BLUE)}
      ${txt(176, 106, 'C', 12, C_BLUE)}${txt(176, 156, 'X_C = 150 Ω', 11.5, C_BLUE)}
      ${txt(254, 106, 'R', 12, C_BLUE)}${txt(254, 156, '60 Ω', 11.5, C_BLUE)}`,
      360,
      176
    ),
  },
  7: {
    imageName: 'ac_q07_rl_ladder_switch.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 42, 58, 60)}${meter(58, 72, 'A', 10)}${seg(58, 84, 58, 104)}${batV(58, 108, true)}${seg(58, 112, 58, 174)}
      ${wire('58,42 302,42')}${wire('58,174 82,174')}${swH(95, 174, true)}${wire('108,174 302,174')}
      ${seg(132, 42, 132, 56)}${indV(132, 80, 48, 4)}${seg(132, 104, 132, 114)}${resV(132, 136, 44)}${seg(132, 158, 132, 174)}
      ${seg(218, 42, 218, 86)}${resV(218, 108, 44)}${seg(218, 130, 218, 174)}
      ${seg(302, 42, 302, 54)}${resV(302, 76, 44)}${seg(302, 98, 302, 110)}${indV(302, 134, 48, 4)}${seg(302, 158, 302, 174)}
      ${txt(34, 112, '9 V', 11.5, C_BLUE)}${txt(95, 194, 'K', 11.5, C_TEXT)}
      ${txt(162, 82, '4 mH', 11, C_BLUE)}${txt(156, 140, '9 Ω', 11, C_BLUE)}
      ${txt(240, 112, '9 Ω', 11, C_BLUE)}
      ${txt(326, 78, '9 Ω', 11, C_BLUE)}${txt(332, 138, '4 mH', 11, C_BLUE)}`,
      368,
      204
    ),
  },
  20: {
    imageName: 'ac_q20_phasors_match.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Panel I -->
      <rect x="8" y="8" width="166" height="94" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      ${txt(20, 24, 'I.', 12, C_TEXT, '700')}
      ${seg(44, 86, 152, 86, C_BLUE, 1.7, '')}${wire('145,81 153,86 145,91', C_BLUE, 1.6)}
      ${seg(44, 86, 44, 22, C_BLUE, 1.7)}${wire('39,29 44,21 49,29', C_BLUE, 1.6)}
      <path d="M 44 68 L 62 68 L 62 86" fill="none" stroke="${C_MUTED}" stroke-width="1.2"/>
      ${txt(78, 74, '90°', 11, C_BLUE)}${txt(32, 34, 'I', 13, C_BLUE, '700', 'middle', true)}${txt(162, 90, 'V', 13, C_BLUE, '700', 'middle', true)}
      <!-- Panel II -->
      <rect x="186" y="8" width="166" height="94" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      ${txt(198, 24, 'II.', 12, C_TEXT, '700')}
      ${seg(214, 56, 336, 56, C_BLUE, 1.8)}${wire('329,51 337,56 329,61', C_BLUE, 1.6)}
      ${wire('276,51 284,56 276,61', C_BLUE, 1.6)}
      ${txt(280, 74, 'I', 13, C_BLUE, '700', 'middle', true)}${txt(344, 60, 'V', 13, C_BLUE, '700', 'middle', true)}
      <!-- Panel III -->
      <rect x="8" y="112" width="166" height="94" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      ${txt(22, 128, 'III.', 12, C_TEXT, '700')}
      ${seg(38, 190, 152, 190, C_BLUE, 1.7)}${wire('145,185 153,190 145,195', C_BLUE, 1.6)}
      ${seg(38, 190, 142, 134, C_BLUE, 1.7)}${wire('134,132 143,134 138,142', C_BLUE, 1.6)}
      <path d="M 76 190 A 38 38 0 0 0 70 172" fill="none" stroke="${C_BLUE}" stroke-width="1.3"/>
      ${txt(84, 182, 'θ', 12, C_BLUE)}${txt(78, 152, 'V', 13, C_BLUE, '700', 'middle', true)}${txt(162, 194, 'I', 13, C_BLUE, '700', 'middle', true)}
      <!-- Panel IV -->
      <rect x="186" y="112" width="166" height="94" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      ${txt(200, 128, 'IV.', 12, C_TEXT, '700')}
      ${seg(222, 190, 330, 190, C_BLUE, 1.7)}${wire('323,185 331,190 323,195', C_BLUE, 1.6)}
      ${seg(222, 190, 222, 126, C_BLUE, 1.7)}${wire('217,133 222,125 227,133', C_BLUE, 1.6)}
      <path d="M 222 172 L 240 172 L 240 190" fill="none" stroke="${C_MUTED}" stroke-width="1.2"/>
      ${txt(256, 178, '90°', 11, C_BLUE)}${txt(210, 136, 'V', 13, C_BLUE, '700', 'middle', true)}${txt(340, 194, 'I', 13, C_BLUE, '700', 'middle', true)}`,
      360,
      214
    ),
  },
  26: {
    imageName: 'ac_q26_transformer_divider.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('86,58 140,58 140,70')}${indV(140, 96, 52, 4)}${wire('140,122 140,144 86,144')}
      ${seg(86, 58, 86, 88)}${acH(86, 101)}${seg(86, 114, 86, 144)}
      ${seg(160, 56, 160, 146, C_TEXT, 2)}${seg(166, 56, 166, 146, C_TEXT, 2)}
      ${wire('186,70 186,58 214,58')}${indV(186, 96, 52, 4)}${wire('186,122 186,144 282,144')}
      ${resH(236, 58, 44)}${wire('258,58 282,58 282,78')}${resV(282, 100, 44)}${seg(282, 122, 282, 144)}
      ${wire('282,70 318,70')}${wire('282,132 318,132')}
      ${dot(318, 70, 2.5, C_BLUE)}${dot(318, 132, 2.5, C_BLUE)}
      ${txt(48, 105, '220 V', 12, C_BLUE)}
      ${txt(236, 40, '15 kΩ', 11.5, C_BLUE)}${txt(256, 104, '7 kΩ', 11.5, C_BLUE)}${txt(334, 105, 'V₀', 12.5, C_BLUE)}`,
      364,
      174
    ),
  },
  33: {
    imageName: 'ac_q33_reactance_vs_freq.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="76" y1="22" x2="76" y2="168" stroke="${C_BLUE}" stroke-width="1.8" marker-start="url(#arrBlue)"/>
      <line x1="76" y1="168" x2="310" y2="168" stroke="${C_BLUE}" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      ${txt(38, 42, 'Impedance', 12, C_BLUE, '600')}
      ${txt(312, 186, 'f (Hz)', 12.5, C_BLUE, '600')}
      <path d="M 86 38 C 98 112, 148 152, 276 160" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      <line x1="76" y1="168" x2="218" y2="38" stroke="${C_BLUE}" stroke-width="2"/>
      ${seg(93, 72, 122, 72, C_BLUE, 1.5)}<polyline points="116,68 123,72 116,76" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${txt(154, 76, 'Curve A', 12.5, C_BLUE)}
      ${seg(176, 88, 212, 88, C_BLUE, 1.5)}<polyline points="206,84 213,88 206,92" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${txt(248, 92, 'Curve B', 12.5, C_BLUE)}`,
      350,
      200
    ),
  },
  39: {
    imageName: 'ac_q39_series_lcr_rms.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('62,68 84,68')}${indH(109, 68, 50, 4)}${wire('134,68 172,68')}
      ${capH(176, 68, 7, 22)}${wire('180,68 232,68')}${resH(254, 68, 44)}
      ${wire('276,68 302,68 302,138 193,138')}${acH(180, 138)}${wire('167,138 62,138 62,68')}
      ${txt(109, 44, 'X_L = 200 Ω', 11.5, C_BLUE)}
      ${txt(176, 44, 'X_C = 100 Ω', 11.5, C_BLUE)}
      ${txt(254, 92, 'R = 100 Ω', 11.5, C_BLUE)}
      ${txt(180, 174, 'V_rms = 200√2 V', 12, C_BLUE)}`,
      360,
      192
    ),
  },
  41: {
    imageName: 'ac_q41_two_circuits_ab.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (a) -->
      ${wire('30,52 60,52')}${resH(82, 52, 44)}${wire('104,52 134,52 134,122 95,122')}
      ${acH(82, 122)}${wire('69,122 30,122 30,52')}
      ${txt(82, 34, '40 Ω', 11.5, C_TEXT)}
      ${txt(108, 146, '220 V, 50 Hz', 11, C_TEXT)}${txt(82, 168, '(a)', 12, C_TEXT)}
      <!-- (b) -->
      ${wire('176,52 192,52')}${resH(214, 52, 44)}${wire('236,52 246,52')}
      ${indH(271, 52, 50, 4)}${wire('296,52 318,52')}${capH(322, 52, 7, 22)}
      ${wire('326,52 342,52 342,122 272,122')}${acH(259, 122)}${wire('246,122 176,122 176,52')}
      ${txt(214, 34, '40 Ω', 11, C_TEXT)}${txt(271, 34, '50 mH', 11, C_TEXT)}${txt(324, 34, '0.5 μF', 11, C_TEXT)}
      ${txt(280, 146, '220 V, 50 Hz', 11, C_TEXT)}${txt(259, 168, '(b)', 12, C_TEXT)}`,
      370,
      184
    ),
  },
  55: {
    imageName: 'ac_q55_resonance_curve.svg',
    image: svgDataUri(
      `${DEFS}
      <line x1="68" y1="22" x2="68" y2="164" stroke="${C_BLUE}" stroke-width="1.8" marker-start="url(#arrBlue)"/>
      <line x1="68" y1="164" x2="306" y2="164" stroke="${C_BLUE}" stroke-width="1.8" marker-end="url(#arrBlue)"/>
      ${seg(68, 46, 178, 46, C_BLUE, 1.3)}
      ${seg(178, 46, 178, 164, C_BLUE, 1.3)}
      <path d="M 86 154 C 132 144, 152 46, 178 46 C 204 46, 224 144, 276 154" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${txt(44, 50, 'I_max', 12.5, C_BLUE)}
      ${txt(178, 182, 'ω_r', 13, C_BLUE)}
      ${txt(312, 168, 'ω', 13, C_BLUE)}`,
      350,
      198
    ),
  },
  63: {
    imageName: 'ac_q63_rl_parallel_steady.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(72, 34, 72, 108)}${batV(72, 112, true)}${seg(72, 116, 72, 178)}
      <polyline points="67,84 72,74 77,84" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(58, 84, 'i', 12, C_BLUE, '600', 'middle', true)}${txt(44, 116, '30 V', 12, C_BLUE)}
      ${wire('72,34 106,34')}${resH(128, 34, 44)}${wire('150,34 304,34')}
      ${txt(128, 20, '2 Ω', 11.5, C_BLUE)}
      ${seg(174, 34, 174, 52)}${indV(174, 76, 48, 4)}${seg(174, 100, 174, 118)}${resV(174, 140, 44)}${seg(174, 162, 174, 178)}
      ${txt(206, 80, '0.5 mH', 11, C_BLUE)}${txt(196, 144, '3 Ω', 11, C_BLUE)}
      ${seg(246, 34, 246, 52)}${indV(246, 76, 48, 4)}${seg(246, 100, 246, 118)}${resV(246, 140, 44)}${seg(246, 162, 246, 178)}
      ${txt(274, 80, '0.2 H', 11, C_BLUE)}${txt(268, 144, '3 Ω', 11, C_BLUE)}
      ${seg(304, 34, 304, 82)}${resV(304, 104, 44)}${seg(304, 126, 304, 178)}
      ${txt(326, 108, '3 Ω', 11, C_BLUE)}
      ${wire('72,178 118,178')}${swH(131, 178, true)}${wire('144,178 304,178')}`,
      364,
      198
    ),
  },
  65: {
    imageName: 'ac_q65_parallel_rc_rl.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('96,50 156,50')}${capH(160, 50, 7, 22)}${wire('164,50 202,50')}${resH(224, 50, 44)}${wire('246,50 278,50 278,162 200,162')}
      ${wire('96,50 96,104 130,104')}${indH(155, 104, 50, 4)}${wire('180,104 202,104')}${resH(224, 104, 44)}${seg(246, 104, 278, 104)}
      ${wire('96,104 96,162 174,162')}${acH(187, 162)}
      <polyline points="91,142 96,132 101,142" fill="none" stroke="${C_TEXT}" stroke-width="1.6"/>
      ${txt(84, 144, 'I', 12, C_TEXT)}
      ${txt(160, 30, '100 μF', 11.5, C_TEXT)}${txt(224, 30, '100 Ω', 11.5, C_TEXT)}
      ${txt(155, 128, '0.50 H', 11.5, C_TEXT)}${txt(224, 128, '50 Ω', 11.5, C_TEXT)}
      ${txt(187, 192, '200 V', 12, C_TEXT)}`,
      360,
      204
    ),
  },
  70: {
    imageName: 'ac_q70_capacitor_phasor_options.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Top circuit -->
      ${wire('100,26 248,26 248,54')}${capV(248, 58, 7, 24)}${wire('248,62 248,98 100,98')}
      ${seg(100, 26, 100, 49)}${acH(100, 62, 12)}${seg(100, 75, 100, 98)}
      ${txt(76, 66, 'E_g', 12, C_TEXT)}
      <path d="M 164 46 A 14 14 0 1 1 154 70" fill="none" stroke="${C_TEXT}" stroke-width="1.4"/>
      <polyline points="159,66 153,70 158,75" fill="none" stroke="${C_TEXT}" stroke-width="1.4"/>
      ${txt(166, 66, 'I_C', 11.5, C_TEXT)}${txt(230, 64, 'C', 11.5, C_TEXT)}
      ${seg(268, 26, 286, 26, C_TEXT, 1.2)}${seg(268, 98, 286, 98, C_TEXT, 1.2)}${seg(278, 28, 278, 96, C_TEXT, 1.2)}
      ${txt(294, 65, 'V_C', 11.5, C_TEXT)}
      <!-- 4 Phasor Options -->
      ${txt(22, 124, '(A)', 11.5, C_TEXT, '700')}
      ${seg(24, 162, 86, 162, C_MUTED, 1.1)}${seg(55, 128, 55, 194, C_MUTED, 1.1)}
      ${seg(55, 162, 80, 137, C_BLUE, 1.7)}${txt(86, 134, 'V_C', 10, C_BLUE)}
      ${seg(55, 162, 80, 187, C_BLUE, 1.7)}${txt(86, 192, 'I_C', 10, C_BLUE)}
      ${txt(68, 159, 'ωt', 9, C_TEXT)}

      ${txt(112, 124, '(B)', 11.5, C_TEXT, '700')}
      ${seg(114, 162, 176, 162, C_MUTED, 1.1)}${seg(145, 128, 145, 194, C_MUTED, 1.1)}
      ${seg(145, 162, 172, 135, C_BLUE, 1.7)}${txt(168, 130, 'I_C, V_C', 9.5, C_BLUE)}
      ${txt(158, 159, 'ωt', 9, C_TEXT)}

      ${txt(202, 124, '(C)', 11.5, C_TEXT, '700')}
      ${seg(204, 162, 266, 162, C_MUTED, 1.1)}${seg(235, 128, 235, 194, C_MUTED, 1.1)}
      ${seg(235, 162, 260, 137, C_BLUE, 1.7)}${txt(264, 134, 'V_C', 10, C_BLUE)}
      ${seg(235, 162, 210, 137, C_BLUE, 1.7)}${txt(204, 134, 'I_C', 10, C_BLUE)}
      ${txt(248, 159, 'ωt', 9, C_TEXT)}

      ${txt(292, 124, '(D)', 11.5, C_TEXT, '700')}
      ${seg(294, 162, 356, 162, C_MUTED, 1.1)}${seg(325, 128, 325, 194, C_MUTED, 1.1)}
      ${seg(325, 162, 350, 137, C_BLUE, 1.7)}${txt(354, 134, 'V_C', 10, C_BLUE)}
      ${seg(325, 162, 300, 187, C_BLUE, 1.7)}${txt(296, 192, 'I_C', 10, C_BLUE)}
      ${txt(338, 159, 'ωt', 9, C_TEXT)}`,
      368,
      204
    ),
  },
  79: {
    imageName: 'ac_q79_transformer_load.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,54 152,54 152,146 84,146')}
      ${seg(84, 54, 84, 87)}${acH(84, 100)}${seg(84, 113, 84, 146)}
      <polyline points="118,50 126,54 118,58" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${txt(122, 44, 'i₁', 11.5, C_TEXT)}${txt(48, 104, '220 V', 12, C_TEXT)}
      <rect x="136" y="76" width="16" height="44" fill="#ffffff" stroke="${C_TEXT}" stroke-width="1.5"/>${txt(144, 102, 'P', 11.5, C_TEXT)}
      ${seg(168, 72, 168, 126, C_TEXT, 1.8)}
      <rect x="176" y="76" width="16" height="44" fill="#ffffff" stroke="${C_TEXT}" stroke-width="1.5"/>${txt(184, 102, 'S', 11.5, C_TEXT)}
      ${wire('184,76 184,54 276,54 276,74')}
      <rect x="266" y="74" width="20" height="52" fill="#ffffff" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${txt(276, 88, 'L', 9, C_TEXT)}${txt(276, 98, 'O', 9, C_TEXT)}${txt(276, 108, 'A', 9, C_TEXT)}${txt(276, 118, 'D', 9, C_TEXT)}
      ${wire('276,126 276,146 184,146 184,120')}
      <polyline points="218,50 226,54 218,58" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${txt(234, 44, 'i_L 0.11 A', 11, C_TEXT)}
      ${txt(304, 104, '60 W', 11.5, C_TEXT)}
      ${seg(328, 54, 344, 54, C_TEXT, 1.2)}${seg(328, 146, 344, 146, C_TEXT, 1.2)}
      <line x1="336" y1="58" x2="336" y2="142" stroke="${C_TEXT}" stroke-width="1.2" marker-start="url(#arr)" marker-end="url(#arr)"/>
      ${txt(348, 104, 'V₂', 11.5, C_TEXT)}`,
      368,
      174
    ),
  },
  80: {
    imageName: 'ac_q80_rc_square_wave.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Top circuit -->
      ${wire('24,48 36,48 36,34 48,34 48,48 60,48 60,34 72,34', C_TEXT, 1.4)}
      ${wire('92,30 144,30')}${resH(166, 30, 44)}${wire('188,30 278,30 278,44')}${meter(278, 55, 'CRO', 11)}
      ${seg(278, 66, 278, 82)}${wire('278,82 92,82')}
      ${seg(92, 30, 92, 43)}${acH(92, 56, 12)}${seg(92, 69, 92, 82)}
      ${seg(218, 30, 218, 52)}${capV(218, 56, 7, 22)}${seg(218, 60, 218, 82)}
      ${txt(166, 18, 'R', 11, C_TEXT)}${txt(200, 60, 'C', 11, C_TEXT)}
      <!-- Options -->
      ${txt(20, 108, '(A)', 11, C_TEXT, '700')}${txt(200, 108, '(B)', 11, C_TEXT, '700')}
      ${txt(20, 166, '(C)', 11, C_TEXT, '700')}${txt(200, 166, '(D)', 11, C_TEXT, '700')}
      <path d="M 42 126 Q 48 106 66 106 L 66 126 Q 72 106 90 106 L 90 126 Q 96 106 114 106 L 114 126 Q 120 106 138 106" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 222 126 L 246 106 L 246 126 L 270 106 L 270 126 L 294 106 L 294 126 L 318 106 L 318 126" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 42 184 Q 58 184 66 164 L 66 184 Q 82 184 90 164 L 90 184 Q 106 184 114 164 L 114 184 Q 130 184 138 164" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 222 184 Q 232 162 248 162 Q 258 184 274 184 Q 284 162 300 162 Q 310 184 326 184 Q 336 162 350 162" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>`,
      368,
      202
    ),
  },
  81: {
    imageName: 'ac_q81_parallel_lc_r.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,54 118,54')}${indH(143, 54, 50, 5)}${wire('168,54 226,54')}${capH(230, 54, 7, 22)}${wire('234,54 282,54 282,150 202,150')}
      ${wire('64,54 64,92')}${acH(64, 105)}${wire('64,118 64,150 158,150')}${resH(180, 150, 44)}
      ${txt(143, 76, '100 mH', 11.5, C_TEXT)}${txt(230, 76, '100 μF', 11.5, C_TEXT)}
      ${txt(126, 110, 'V = 30 sin 100t', 12, C_TEXT)}${txt(180, 174, '120 Ω', 12, C_TEXT)}`,
      350,
      190
    ),
  },
  84: {
    imageName: 'ac_q84_lcr_voltages.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,48 118,48')}${resH(140, 48, 44)}${wire('162,48 278,48 278,76')}${indV(278, 101, 50, 5)}${wire('278,126 278,156 174,156')}
      ${seg(78, 48, 78, 98)}${capV(78, 102, 7, 24)}${seg(78, 106, 78, 156)}${wire('78,156 148,156')}${acH(161, 156)}
      ${seg(212, 48, 212, 64)}${resV(212, 86, 44)}${seg(212, 108, 212, 118)}
      <path d="M 207 120 A 6 6 0 0 0 207 132" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      <path d="M 217 120 A 6 6 0 0 1 217 132" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${seg(212, 134, 212, 156)}
      ${txt(140, 32, 'R = 60 Ω', 11.5, C_TEXT)}${txt(140, 68, '15 V', 11, C_TEXT)}
      ${txt(56, 106, 'C', 11.5, C_TEXT)}${txt(106, 106, '10 V', 11, C_TEXT)}
      ${txt(174, 90, "R' = 40 Ω", 11, C_TEXT)}
      ${txt(258, 106, 'L', 11.5, C_TEXT)}${txt(304, 106, '20 V', 11, C_TEXT)}`,
      360,
      184
    ),
  },
  85: {
    imageName: 'ac_q85_bridge_rl_t0_inf.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,42 120,42')}${resH(142, 42, 44)}${wire('164,42 198,42')}${resH(220, 42, 44)}${wire('242,42 276,42 276,104 242,104')}
      ${wire('84,42 84,104 120,104')}${resH(142, 104, 44)}${wire('164,104 198,104')}${resH(220, 104, 44)}
      ${seg(180, 42, 180, 70)}${batV(180, 74, true)}${seg(180, 78, 180, 104)}
      <polyline points="175,58 180,50 185,58" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${wire('84,104 84,154 155,154')}${indH(180, 154, 50, 5)}${wire('205,154 276,154 276,104')}
      ${txt(142, 26, '5 Ω', 11.5, C_TEXT)}${txt(220, 26, '5 Ω', 11.5, C_TEXT)}
      ${txt(142, 92, '1 Ω', 11.5, C_TEXT)}${txt(220, 92, '4 Ω', 11.5, C_TEXT)}
      ${txt(194, 58, 'i', 11.5, C_TEXT, '600', 'middle', true)}${txt(198, 80, 'E', 11.5, C_TEXT)}
      ${txt(180, 176, 'L', 12, C_TEXT)}`,
      360,
      192
    ),
  },
  92: {
    imageName: 'ac_q92_lr_charge.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('88,52 122,52')}${indH(147, 52, 50, 4)}${wire('172,52 198,52')}${resH(220, 52, 44)}${wire('242,52 276,52 276,134 226,134')}
      ${swH(213, 134, true)}${wire('200,134 152,134')}${batH(148, 134, true)}${wire('144,134 88,134 88,52')}
      <polyline points="83,98 88,88 93,98" fill="none" stroke="${C_TEXT}" stroke-width="1.6"/>
      ${txt(76, 98, 'i', 12, C_TEXT, '600', 'middle', true)}
      ${txt(147, 32, 'L', 12, C_TEXT)}${txt(220, 34, 'R', 12, C_TEXT)}
      ${txt(148, 160, 'E', 12, C_TEXT)}${txt(213, 158, 'S', 12, C_TEXT)}`,
      360,
      178
    ),
  },
  97: {
    imageName: 'ac_q97_parallel_cr_lr.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('66,46 122,46')}${capH(126, 46, 7, 22)}${wire('130,46 218,46')}${resH(240, 46, 44)}${wire('262,46 302,46 302,158 190,158')}
      ${wire('66,46 66,98 100,98')}${indH(125, 98, 50, 4)}${wire('150,98 218,98')}${resH(240, 98, 44)}${seg(262, 98, 302, 98)}
      ${wire('66,98 66,158 164,158')}${acH(177, 158)}
      <polyline points="274,42 282,46 274,50" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      <polyline points="274,94 282,98 274,102" fill="none" stroke="${C_TEXT}" stroke-width="1.5"/>
      ${txt(126, 70, 'C', 12, C_TEXT)}${txt(240, 70, 'R₂', 12, C_TEXT)}${txt(280, 36, 'I₂', 12, C_TEXT)}
      ${txt(125, 122, 'L', 12, C_TEXT)}${txt(240, 122, 'R₁', 12, C_TEXT)}${txt(280, 88, 'I₁', 12, C_TEXT)}`,
      360,
      184
    ),
  },
  98: {
    imageName: 'ac_q98_battery_lr_r.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(82, 40, 82, 62)}${swV(82, 76, true)}${seg(82, 90, 82, 104)}${batV(82, 108, true)}${seg(82, 112, 82, 182)}
      ${wire('82,40 278,40')}${wire('82,182 278,182')}
      ${seg(180, 40, 180, 56)}${indV(180, 80, 48, 4)}${seg(180, 104, 180, 118)}${resV(180, 140, 44)}${seg(180, 162, 180, 182)}
      ${seg(278, 40, 278, 88)}${resV(278, 110, 44)}${seg(278, 132, 278, 182)}
      ${txt(102, 80, 'S', 12, C_TEXT)}${txt(202, 84, 'L', 12, C_TEXT)}${txt(158, 144, 'R', 12, C_TEXT)}${txt(298, 114, 'R', 12, C_TEXT)}`,
      360,
      198
    ),
  },
  99: {
    imageName: 'ac_q99_rl_two_switches_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Top circuit -->
      ${wire('62,22 92,22')}${resH(112, 22, 38)}${wire('131,22 152,22')}${indH(174, 22, 42, 4)}${wire('195,22 224,22 224,84 186,84')}
      ${wire('62,22 62,54 130,54')}${swH(143, 54, true)}${wire('156,54 224,54')}
      ${wire('62,54 62,84 114,84')}${batH(118, 84, true)}${wire('122,84 162,84')}${swH(174, 84, true)}
      ${txt(112, 12, 'R', 10.5, C_TEXT)}${txt(174, 12, 'L', 10.5, C_TEXT)}${txt(143, 44, 'S₂', 10.5, C_TEXT)}${txt(118, 102, 'ε', 10.5, C_TEXT)}${txt(186, 100, 'S₁', 10.5, C_TEXT)}
      <!-- 4 graphs -->
      ${txt(20, 114, '(A)', 10.5, C_TEXT, '700')}
      ${seg(38, 152, 38, 106, C_TEXT, 1.2)}${seg(34, 148, 100, 148, C_TEXT, 1.2)}${seg(66, 116, 66, 148, C_MUTED, 1, '3 2')}
      <path d="M 38 148 Q 48 118 66 116 Q 76 144 96 147" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(66, 158, 't₀', 9.5, C_TEXT)}

      ${txt(110, 114, '(B)', 10.5, C_TEXT, '700')}
      ${seg(128, 152, 128, 106, C_TEXT, 1.2)}${seg(124, 148, 190, 148, C_TEXT, 1.2)}${seg(156, 116, 156, 148, C_MUTED, 1, '3 2')}
      <path d="M 128 148 Q 138 118 156 116 L 184 148" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(156, 158, 't₀', 9.5, C_TEXT)}

      ${txt(200, 114, '(C)', 10.5, C_TEXT, '700')}
      ${seg(218, 152, 218, 106, C_TEXT, 1.2)}${seg(214, 148, 280, 148, C_TEXT, 1.2)}${seg(246, 116, 246, 148, C_MUTED, 1, '3 2')}
      <path d="M 218 148 L 246 116 Q 256 144 276 147" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(246, 158, 't₀', 9.5, C_TEXT)}

      ${txt(290, 114, '(D)', 10.5, C_TEXT, '700')}
      ${seg(308, 152, 308, 106, C_TEXT, 1.2)}${seg(304, 148, 368, 148, C_TEXT, 1.2)}${seg(336, 116, 336, 148, C_MUTED, 1, '3 2')}
      <path d="M 308 148 L 336 116 L 364 148" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(336, 158, 't₀', 9.5, C_TEXT)}`,
      376,
      170
    ),
  },
  106: {
    imageName: 'ac_q106_lr_ac_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- A -->
      ${txt(18, 24, '(A)', 11, C_TEXT, '700')}
      ${seg(42, 14, 42, 96, C_BLUE, 1.4)}${seg(36, 56, 168, 56, C_BLUE, 1.4)}${txt(44, 12, 'I(t)', 10, C_BLUE)}${txt(174, 59, 't', 10, C_BLUE)}
      <path d="M 44 22 Q 70 54 162 56" fill="none" stroke="${C_MUTED}" stroke-width="1" stroke-dasharray="3 2"/>
      <path d="M 44 22 C 56 42, 68 84, 86 72 C 102 60, 114 38, 130 56 C 142 68, 152 60, 164 46" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(56, 98, 't = t₀', 9.5, C_TEXT)}
      <!-- B -->
      ${txt(198, 24, '(B)', 11, C_TEXT, '700')}
      ${seg(222, 14, 222, 96, C_BLUE, 1.4)}${seg(216, 56, 348, 56, C_BLUE, 1.4)}${txt(224, 12, 'I(t)', 10, C_BLUE)}${txt(354, 59, 't', 10, C_BLUE)}
      <path d="M 222 56 C 234 38, 246 38, 258 56 C 270 74, 282 74, 294 56 C 306 38, 318 38, 330 56 C 336 66, 342 68, 346 64" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(232, 98, 't₀', 9.5, C_TEXT)}
      <!-- C -->
      ${txt(18, 124, '(C)', 11, C_TEXT, '700')}
      ${seg(42, 112, 42, 192, C_BLUE, 1.4)}${seg(36, 184, 168, 184, C_BLUE, 1.4)}${txt(44, 110, 'I(t)', 10, C_BLUE)}${txt(174, 187, 't', 10, C_BLUE)}
      <path d="M 44 120 Q 72 178 162 182" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(56, 198, 't = t₀', 9.5, C_TEXT)}
      <!-- D -->
      ${txt(198, 124, '(D)', 11, C_TEXT, '700')}
      ${seg(222, 112, 222, 192, C_BLUE, 1.4)}${seg(216, 184, 348, 184, C_BLUE, 1.4)}${txt(224, 110, 'I(t)', 10, C_BLUE)}${txt(354, 187, 't', 10, C_BLUE)}
      <path d="M 222 184 Q 252 182 344 182" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(234, 198, 't = t₀', 9.5, C_TEXT)}`,
      368,
      206
    ),
  },
  108: {
    imageName: 'ac_q108_lcr_unity_pf.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,56 106,56')}${indH(131, 56, 50, 4)}${wire('156,56 176,56')}${capH(180, 56, 7, 22)}${wire('184,56 212,56')}${resH(234, 56, 44)}
      ${wire('256,56 286,56 286,126 193,126')}${acH(180, 126)}${wire('167,126 78,126 78,56')}
      ${txt(131, 34, 'L', 12, C_TEXT)}${txt(180, 34, 'C', 12, C_TEXT)}${txt(234, 36, 'R', 12, C_TEXT)}
      ${txt(180, 158, 'V = V₀ sin ωt', 12.5, C_TEXT)}`,
      360,
      174
    ),
  },
  110: {
    imageName: 'ac_q110_rc_lr_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- (a) & (b) -->
      ${wire('32,20 58,20')}${capH(62, 20, 6, 16)}${wire('66,20 96,20')}${resH(116, 20, 36)}${wire('134,20 156,20 156,58 118,58')}
      ${swH(106, 58, true)}${wire('94,58 76,58')}${batH(72, 58, true)}${wire('68,58 32,58 32,20')}
      ${txt(62, 42, 'C', 10, C_TEXT)}${txt(116, 42, 'R', 10, C_TEXT)}${txt(72, 76, 'E', 10, C_TEXT)}${txt(114, 72, 'S₁', 10, C_TEXT)}${txt(94, 88, '(a)', 10.5, C_TEXT)}

      ${wire('198,20 218,20')}${indH(240, 20, 42, 4)}${wire('261,20 282,20')}${resH(302, 20, 36)}${wire('320,20 342,20 342,58 304,58')}
      ${swH(292, 58, true)}${wire('280,58 256,58')}${batH(252, 58, true)}${wire('248,58 198,58 198,20')}
      ${txt(240, 42, 'L', 10, C_TEXT)}${txt(302, 42, 'R', 10, C_TEXT)}${txt(252, 76, 'E', 10, C_TEXT)}${txt(300, 72, 'S₂', 10, C_TEXT)}${txt(270, 88, '(b)', 10.5, C_TEXT)}
      <!-- 4 graphs -->
      ${txt(18, 114, '(A)', 10.5, C_TEXT, '700')}
      ${seg(42, 102, 42, 152, C_TEXT, 1.2)}${seg(42, 152, 98, 152, C_TEXT, 1.2)}${txt(30, 112, 'E/R', 9, C_TEXT)}${txt(70, 164, 't →', 9, C_TEXT)}
      <path d="M 42 108 Q 62 146 94 150" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 42 152 Q 62 114 94 110" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      ${txt(74, 118, '(b)', 9, C_BLUE)}${txt(76, 144, '(a)', 9, C_BLUE)}

      ${txt(108, 114, '(B)', 10.5, C_TEXT, '700')}
      ${seg(132, 102, 132, 152, C_TEXT, 1.2)}${seg(132, 152, 188, 152, C_TEXT, 1.2)}${txt(120, 112, 'E/R', 9, C_TEXT)}${txt(160, 164, 't →', 9, C_TEXT)}
      <path d="M 132 108 Q 152 146 184 150" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 132 152 Q 152 114 184 110" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      ${txt(164, 118, '(a)', 9, C_BLUE)}${txt(166, 144, '(b)', 9, C_BLUE)}

      ${txt(198, 114, '(C)', 10.5, C_TEXT, '700')}
      ${seg(222, 102, 222, 152, C_TEXT, 1.2)}${seg(222, 152, 278, 152, C_TEXT, 1.2)}${txt(210, 112, 'E/R', 9, C_TEXT)}${txt(250, 164, 't →', 9, C_TEXT)}
      <path d="M 222 108 Q 246 146 274 110" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 222 152 Q 246 114 274 110" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>

      ${txt(288, 114, '(D)', 10.5, C_TEXT, '700')}
      ${seg(312, 102, 312, 152, C_TEXT, 1.2)}${seg(312, 152, 368, 152, C_TEXT, 1.2)}${txt(300, 112, 'E/R', 9, C_TEXT)}${txt(340, 164, 't →', 9, C_TEXT)}
      <path d="M 312 108 Q 338 110 364 150" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>
      <path d="M 312 152 Q 338 106 364 150" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>`,
      376,
      174
    ),
  },
  111: {
    imageName: 'ac_q111_rl_decay_switches.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,46 116,46')}${indH(142, 46, 52, 5)}${wire('168,46 200,46')}${resH(222, 46, 44)}${wire('244,46 296,46 296,144 206,144')}
      ${wire('64,46 64,96 167,96')}${swH(180, 96, true)}${wire('193,96 296,96')}
      ${wire('64,96 64,144 130,144')}${batH(134, 144, true)}${wire('138,144 180,144')}${swH(193, 144, true)}
      ${txt(142, 26, '0.03 H', 12, C_BLUE)}${txt(222, 26, '0.15 kΩ', 12, C_BLUE)}
      ${txt(180, 78, 'K₂', 12, C_BLUE)}${txt(134, 170, '15 V', 12, C_BLUE)}${txt(193, 170, 'K₁', 12, C_BLUE)}`,
      360,
      184
    ),
  },
  112: {
    imageName: 'ac_q112_lcr_damped_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- Top circuit -->
      ${wire('90,20 120,20')}${resH(142, 20, 42)}${wire('163,20 192,20')}${indH(216, 20, 48, 4)}${wire('240,20 272,20 272,62 184,62')}
      ${capH(180, 62, 7, 18)}${wire('176,62 90,62 90,20')}
      ${txt(142, 40, 'R', 11, C_BLUE)}${txt(216, 40, 'L', 11, C_BLUE)}${txt(196, 80, 'C', 11, C_BLUE)}
      <!-- 4 decay graphs -->
      ${txt(20, 102, '(A)', 10.5, C_TEXT, '700')}
      ${seg(42, 92, 42, 144, C_BLUE, 1.2)}${seg(42, 144, 102, 144, C_BLUE, 1.2)}
      ${seg(54, 96, 94, 118, C_BLUE, 1.4)}${seg(54, 96, 72, 140, C_BLUE, 1.4)}
      ${txt(92, 110, 'L₁', 9.5, C_BLUE)}${txt(74, 132, 'L₂', 9.5, C_BLUE)}${txt(30, 102, 'Q²', 9.5, C_BLUE)}${txt(106, 146, 't', 9.5, C_BLUE)}

      ${txt(116, 102, '(B)', 10.5, C_TEXT, '700')}
      ${seg(138, 92, 138, 144, C_BLUE, 1.2)}${seg(138, 144, 198, 144, C_BLUE, 1.2)}
      ${seg(144, 106, 192, 106, C_BLUE, 1.4)}
      ${txt(168, 120, 'Q₀ (both)', 9, C_BLUE)}${txt(202, 146, 't', 9.5, C_BLUE)}

      ${txt(212, 102, '(C)', 10.5, C_TEXT, '700')}
      ${seg(234, 92, 234, 144, C_BLUE, 1.2)}${seg(234, 144, 294, 144, C_BLUE, 1.2)}
      <path d="M 244 96 Q 260 120 290 128" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      <path d="M 244 96 Q 254 132 284 140" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${txt(280, 120, 'L₁', 9.5, C_BLUE)}${txt(262, 138, 'L₂', 9.5, C_BLUE)}${txt(298, 146, 't', 9.5, C_BLUE)}

      ${txt(306, 102, '(D)', 10.5, C_TEXT, '700')}
      ${seg(324, 92, 324, 144, C_BLUE, 1.2)}${seg(324, 144, 372, 144, C_BLUE, 1.2)}
      <path d="M 332 96 Q 344 120 368 128" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      <path d="M 332 96 Q 340 132 364 140" fill="none" stroke="${C_BLUE}" stroke-width="1.4"/>
      ${txt(360, 120, 'L₂', 9.5, C_BLUE)}${txt(344, 138, 'L₁', 9.5, C_BLUE)}`,
      380,
      160
    ),
  },
  115: {
    imageName: 'ac_q115_two_way_rl_switch.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(74, 48, 74, 88)}${batV(74, 92, true)}${seg(74, 96, 74, 158)}${wire('74,158 266,158 266,120')}
      ${wire('74,48 94,48')}${dot(94, 48, 2.8, C_TEXT)}
      ${wire('116,158 116,96 130,96')}${dot(130, 96, 2.8, C_TEXT)}
      ${seg(138, 48, 118, 66, C_BLUE, 2.0)}${dot(138, 48, 2.8, C_TEXT)}
      ${wire('138,48 214,48')}${resH(236, 48, 44)}${wire('258,48 266,48 266,70')}${indV(266, 95, 50, 4)}
      ${txt(84, 36, 'A', 12, C_TEXT, '700')}${txt(138, 36, 'C', 12, C_TEXT, '700')}${txt(132, 116, 'B', 12, C_TEXT, '700')}
      ${txt(236, 30, 'R', 12, C_TEXT)}${txt(286, 98, 'L', 12, C_TEXT)}`,
      340,
      178
    ),
  },
  118: {
    imageName: 'ac_q118_lcr_voltmeter.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,84 90,84')}${indH(115, 84, 50, 4)}${wire('140,84 176,84')}${capH(180, 84, 7, 22)}${wire('184,84 222,84')}${resH(244, 84, 44)}${wire('266,84 298,84 298,152 193,152')}
      ${acH(180, 152)}${wire('167,152 64,152 64,84')}
      ${wire('216,84 216,38 232,38')}${meter(244, 38, 'V', 11)}${wire('256,38 272,38 272,84')}
      ${txt(115, 108, '24 H', 11.5, C_BLUE)}${txt(180, 108, '2 μF', 11.5, C_BLUE)}${txt(244, 108, '15 Ω', 11.5, C_BLUE)}
      ${txt(246, 174, 'V_ac = V₀ sin ωt', 12, C_BLUE)}`,
      360,
      188
    ),
  },
  119: {
    imageName: 'ac_q119_lc_series_voltages.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,48 118,48')}${indH(144, 48, 52, 5)}${wire('170,48 258,48 258,92')}${capV(258, 96, 7, 24)}${wire('258,100 258,148 184,148')}
      ${acH(171, 148)}${wire('158,148 84,148 84,48')}
      ${txt(144, 28, 'L', 12, C_TEXT)}${txt(280, 100, 'C', 12, C_TEXT)}${txt(200, 152, 'E', 12, C_TEXT)}`,
      340,
      174
    ),
  },
  121: {
    imageName: 'ac_q121_lcr_meters.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('62,48 92,48')}${indH(116, 48, 48, 4)}${wire('140,48 166,48')}${capH(170, 48, 7, 22)}${wire('174,48 214,48')}${resH(236, 48, 44)}${wire('258,48 296,48 296,86')}${meter(296, 98, 'A', 11)}${wire('296,110 296,144 193,144')}
      ${acH(180, 144)}${wire('167,144 62,144 62,48')}
      ${wire('86,48 86,94 104,94')}${meter(116, 94, 'V', 10)}${wire('128,94 146,94 146,48')}
      ${wire('150,48 150,94 159,94')}${meter(170, 94, 'V', 10)}${wire('181,94 192,94 192,48')}
      ${wire('206,48 206,94 225,94')}${meter(236, 94, 'V', 10)}${wire('247,94 266,94 266,48')}
      ${txt(116, 28, 'L', 11, C_BLUE)}${txt(170, 28, 'C', 11, C_BLUE)}${txt(236, 28, '100 Ω', 11, C_BLUE)}
      ${txt(116, 120, '300 V', 11, C_BLUE)}${txt(170, 120, '300 V', 11, C_BLUE)}${txt(236, 120, 'V_R', 11, C_BLUE)}
      ${txt(234, 168, '220 V, 100 Hz', 11.5, C_BLUE)}`,
      360,
      184
    ),
  },
  124: {
    imageName: 'ac_q124_parallel_lr_r.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,48 142,48')}${batH(146, 48, true)}${wire('150,48 222,48')}${swH(235, 48, true)}${wire('248,48 286,48 286,150 206,150')}
      ${wire('84,48 84,98 124,98')}${indH(149, 98, 50, 4)}${wire('174,98 202,98')}${resH(224, 98, 44)}${wire('246,98 286,98')}
      ${wire('84,98 84,150 162,150')}${resH(184, 150, 44)}
      ${txt(146, 28, 'V', 12, C_TEXT)}${txt(244, 30, 'K', 12, C_TEXT)}
      ${txt(149, 78, 'L', 12, C_TEXT)}${txt(224, 78, 'R₁', 12, C_TEXT)}${txt(184, 174, 'R₂', 12, C_TEXT)}`,
      360,
      190
    ),
  },
  125: {
    imageName: 'ac_q125_lr_potential_drop.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(98, 36, 98, 60)}${batV(98, 64, true)}${seg(98, 68, 98, 122)}${swV(98, 136, true)}${seg(98, 150, 98, 178)}
      ${wire('98,36 254,36')}${wire('98,178 254,178')}
      ${seg(176, 36, 176, 84)}${resV(176, 106, 44)}${seg(176, 128, 176, 178)}
      ${seg(254, 36, 254, 52)}${indV(254, 76, 48, 4)}${seg(254, 100, 254, 114)}${resV(254, 136, 44)}${seg(254, 158, 254, 178)}
      ${txt(116, 68, 'E', 12, C_TEXT)}${txt(116, 144, 'S', 12, C_TEXT)}
      ${txt(196, 110, 'R₁', 12, C_TEXT)}${txt(274, 80, 'L', 12, C_TEXT)}${txt(274, 140, 'R₂', 12, C_TEXT)}`,
      340,
      194
    ),
  },
  142: {
    imageName: 'ac_q142_series_lcr_num.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,56 96,56')}${indH(122, 56, 52, 4)}${wire('148,56 176,56')}${capH(180, 56, 7, 22)}${wire('184,56 218,56')}${resH(240, 56, 44)}${wire('262,56 298,56 298,132 193,132')}
      ${acH(180, 132)}${wire('167,132 64,132 64,56')}
      ${txt(122, 78, 'L = 2 H', 11.5, C_BLUE)}${txt(180, 78, 'C', 11.5, C_BLUE)}${txt(240, 78, 'R = 100 Ω', 11.5, C_BLUE)}
      ${txt(180, 166, 'V = 5 sin(100t)', 12.5, C_BLUE)}`,
      360,
      184
    ),
  },
  144: {
    imageName: 'ac_q144_rc_phase_shifter.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(96, 36, 96, 86)}${acH(96, 99)}${seg(96, 112, 96, 162)}
      ${wire('96,36 276,36')}${wire('96,162 276,162')}
      ${seg(172, 36, 172, 50)}${resV(172, 72, 44)}${seg(172, 94, 172, 122)}${capV(172, 126, 7, 22)}${seg(172, 130, 172, 162)}
      ${seg(276, 36, 276, 70)}${capV(276, 74, 7, 22)}${seg(276, 78, 276, 106)}${resV(276, 128, 44)}${seg(276, 150, 276, 162)}
      ${wire('172,102 200,102')}${dot(200, 102, 2.8, C_BLUE)}
      ${wire('276,102 248,102')}${dot(248, 102, 2.8, C_BLUE)}
      ${txt(68, 103, 'V_in', 12, C_BLUE)}
      ${txt(152, 76, 'R', 12, C_BLUE)}${txt(152, 130, 'C', 12, C_BLUE)}
      ${txt(294, 78, 'C', 12, C_BLUE)}${txt(294, 132, 'R', 12, C_BLUE)}
      ${txt(206, 120, 'V_A', 11.5, C_BLUE)}${txt(244, 120, 'V_B', 11.5, C_BLUE)}`,
      360,
      180
    ),
  },
  152: {
    imageName: 'ac_q152_series_lcr_vc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,54 94,54')}${indH(119, 54, 50, 4)}${wire('144,54 176,54')}${capH(180, 54, 7, 22)}${wire('184,54 218,54')}${resH(240, 54, 44)}${wire('262,54 298,54 298,130 193,130')}
      ${acH(180, 130)}${wire('167,130 64,130 64,54')}
      ${txt(119, 76, 'L = 1 H', 11.5, C_BLUE)}${txt(180, 78, 'C = 20 μF', 11.5, C_BLUE)}${txt(240, 76, 'R = 300 Ω', 11.5, C_BLUE)}
      ${txt(180, 162, 'V = 50√2 sin 100t volt', 12, C_BLUE)}`,
      360,
      182
    ),
  },
  156: {
    imageName: 'ac_q156_lr_max_rate.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,52 114,52')}${indH(139, 52, 50, 4)}${wire('164,52 214,52')}${resH(236, 52, 44)}${wire('258,52 288,52 288,132 190,132')}
      ${batH(186, 132, true)}${wire('182,132 84,132 84,52')}
      ${txt(139, 76, 'L = 4 H', 12, C_BLUE)}${txt(236, 76, 'R = 25 Ω', 12, C_BLUE)}${txt(186, 160, 'E', 12.5, C_BLUE)}`,
      360,
      178
    ),
  },
  168: {
    imageName: 'ac_q168_two_inductor_steady.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('68,46 98,46')}${indH(123, 46, 50, 5)}${wire('148,46 218,46')}${resH(240, 46, 44)}${wire('262,46 296,46 296,174 226,174')}
      ${swH(213, 174, true)}${wire('200,174 148,174')}${batH(144, 174, true)}${wire('140,174 68,174 68,46')}
      ${seg(176, 46, 176, 58)}${resV(176, 80, 44)}${seg(176, 102, 176, 124)}
      ${wire('68,124 98,124')}${resH(120, 124, 44)}${wire('142,124 214,124')}${indH(239, 124, 50, 5)}${wire('264,124 296,124')}
      ${txt(123, 28, 'L', 12, C_BLUE)}${txt(240, 28, 'R', 12, C_BLUE)}
      ${txt(158, 84, 'R', 12, C_BLUE)}${txt(120, 108, 'R', 12, C_BLUE)}${txt(239, 106, 'L', 12, C_BLUE)}
      ${txt(144, 198, '12 V', 11.5, C_BLUE)}${txt(213, 196, 'k', 11.5, C_BLUE)}`,
      360,
      208
    ),
  },
  173: {
    imageName: 'ac_q173_high_freq_ladder.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('42,40 50,40')}${resH(65, 40, 26)}${wire('78,40 84,40')}${indH(101, 40, 34, 4)}${wire('118,40 130,40')}${capH(134, 40, 5, 16)}${wire('138,40 162,40')}${resH(177, 40, 26)}${wire('190,40 202,40')}${indH(219, 40, 34, 4)}${wire('236,40 264,40')}${resH(279, 40, 26)}${wire('292,40 318,40 318,124')}
      ${wire('42,40 42,124 54,124')}${capH(58, 124, 5, 16)}${wire('62,124 88,124')}${resH(103, 124, 26)}${wire('116,124 130,124')}${capH(134, 124, 5, 16)}${wire('138,124 162,124')}${resH(177, 124, 26)}${wire('190,124 214,124')}${capH(218, 124, 5, 16)}${wire('222,124 264,124')}${resH(279, 124, 26)}${wire('292,124 318,124')}
      ${seg(156, 40, 156, 78)}${capV(156, 82, 5, 16)}${seg(156, 86, 156, 124)}
      ${seg(248, 40, 248, 78)}${capV(248, 82, 5, 16)}${seg(248, 86, 248, 124)}
      ${wire('42,124 42,172 167,172')}${acH(180, 172)}${wire('193,172 318,172 318,124')}
      ${txt(65, 25, '8 Ω', 9, C_BLUE)}${txt(101, 25, '20 mH', 9, C_BLUE)}${txt(136, 25, '6 μF', 9, C_BLUE)}${txt(177, 25, '4 Ω', 9, C_BLUE)}${txt(219, 25, '50 mH', 9, C_BLUE)}${txt(279, 25, '8 Ω', 9, C_BLUE)}
      ${txt(136, 85, '0.5 μF', 8.5, C_BLUE)}${txt(228, 85, '0.5 μF', 8.5, C_BLUE)}
      ${txt(58, 146, '0.5 μF', 8.5, C_BLUE)}${txt(103, 146, '1 Ω', 9, C_BLUE)}${txt(136, 146, '0.8 μF', 8.5, C_BLUE)}${txt(177, 146, '4 Ω', 9, C_BLUE)}${txt(218, 146, '0.8 μF', 8.5, C_BLUE)}${txt(279, 146, '2 Ω', 9, C_BLUE)}
      ${txt(180, 198, '220 V', 11, C_BLUE)}`,
      360,
      208
    ),
  },
  176: {
    imageName: 'ac_q176_lcr_vr_vl_vc.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('90,46 138,46')}${resH(160, 46, 44)}${wire('182,46 244,46 244,78')}${capV(244, 82, 7, 22)}${wire('244,86 244,112')}${indV(244, 134, 44, 4)}${wire('244,156 244,174 90,174 90,122')}
      ${acH(90, 109)}${seg(90, 46, 90, 96)}
      ${txt(160, 28, 'V_R', 11.5, C_BLUE)}${txt(160, 66, '5 Ω', 11.5, C_BLUE)}
      ${txt(222, 86, 'C', 11.5, C_BLUE)}${txt(264, 86, 'V_C', 11.5, C_BLUE)}
      ${txt(222, 138, 'L', 11.5, C_BLUE)}${txt(264, 138, 'V_L', 11.5, C_BLUE)}
      ${txt(48, 106, '220 V,', 11, C_BLUE)}${txt(48, 122, '50 Hz', 11, C_BLUE)}`,
      340,
      190
    ),
  },
  177: {
    imageName: 'ac_q177_lcr_heating.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,54 94,54')}${indH(119, 54, 50, 5)}${wire('144,54 176,54')}${capH(180, 54, 7, 22)}${wire('184,54 218,54')}${resH(240, 54, 44)}${wire('262,54 298,54 298,132 193,132')}
      ${acH(180, 132)}${wire('167,132 64,132 64,54')}
      ${txt(119, 76, '100 mH', 11.5, C_BLUE)}${txt(180, 78, '100 μF', 11.5, C_BLUE)}${txt(240, 76, '120 Ω', 11.5, C_BLUE)}
      ${txt(180, 164, 'V = 20√2 sin(100t)', 12, C_BLUE)}`,
      360,
      182
    ),
  },
  179: {
    imageName: 'ac_q179_lamp_resistor.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('74,56 122,56')}${lamp(135, 56)}${wire('148,56 218,56')}${resH(240, 56, 44)}${wire('262,56 298,56 298,132 193,132')}
      ${acH(180, 132)}${wire('167,132 74,132 74,56')}
      ${txt(92, 46, '25 V, 5 W', 11, C_BLUE)}${txt(166, 46, 'Lamp', 11, C_BLUE)}
      ${txt(240, 78, 'R', 12, C_BLUE)}${txt(180, 162, '220 V, 50 Hz', 11.5, C_BLUE)}`,
      360,
      180
    ),
  },
  180: {
    imageName: 'ac_q180_tank_circuit_55ohm.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,34 155,34')}${indH(180, 34, 50, 4)}${wire('205,34 294,34 294,158 193,158')}
      ${wire('126,34 126,92 176,92')}${capH(180, 92, 7, 22)}${wire('184,92 240,92 240,34')}
      ${wire('240,62 294,62')}
      ${resH(268, 62, 36)}
      ${wire('64,34 64,158 167,158')}${acH(180, 158)}
      ${txt(180, 54, 'L', 12, C_BLUE)}${txt(180, 114, 'C', 12, C_BLUE)}${txt(268, 82, '55 Ω', 11.5, C_BLUE)}
      ${txt(180, 186, 'AC Source (110 V, 50 Hz)', 11.5, C_BLUE)}`,
      360,
      198
    ),
  },
  181: {
    imageName: 'ac_q181_series_lcr_10ohm.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,54 94,54')}${indH(119, 54, 50, 5)}${wire('144,54 176,54')}${capH(180, 54, 7, 22)}${wire('184,54 218,54')}${resH(240, 54, 44)}${wire('262,54 298,54 298,132 193,132')}
      ${acH(180, 132)}${wire('167,132 64,132 64,54')}
      ${txt(119, 76, '100 mH', 11.5, C_BLUE)}${txt(180, 78, '100 μF', 11.5, C_BLUE)}${txt(240, 76, '10 Ω', 11.5, C_BLUE)}
      ${txt(180, 162, '220 V, 50 Hz', 12, C_BLUE)}`,
      360,
      180
    ),
  },
  182: {
    imageName: 'ac_q182_pure_inductor.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('84,52 152,52')}${indH(180, 52, 56, 5)}${wire('208,52 276,52 276,136 193,136')}
      ${acH(180, 136)}${wire('167,136 84,136 84,52')}
      ${txt(180, 92, 'L = 200 mH', 13, C_BLUE)}`,
      360,
      168
    ),
  },
  183: {
    imageName: 'ac_q183_high_freq_network.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('64,46 84,46')}${resH(104, 46, 36)}${wire('122,46 146,46')}${capH(150, 46, 6, 18)}${wire('154,46 198,46')}${resH(218, 46, 36)}${wire('236,46 266,46')}${capH(270, 46, 6, 18)}${wire('274,46 300,46 300,114')}
      ${wire('64,46 64,114 84,114')}${resH(104, 114, 36)}${wire('122,114 134,114')}${indH(154, 114, 40, 4)}${wire('174,114 198,114')}${resH(218, 114, 36)}${wire('236,114 266,114')}${capH(270, 114, 6, 18)}${wire('274,114 300,114')}
      ${seg(184, 46, 184, 76)}${capV(184, 80, 6, 18)}${seg(184, 84, 184, 114)}
      ${wire('64,114 64,162 167,162')}${acH(180, 162)}${wire('193,162 300,162 300,114')}
      ${txt(104, 30, '1 Ω', 10, C_TEXT)}${txt(150, 30, '0.5 F', 10, C_TEXT)}${txt(218, 30, '2 Ω', 10, C_TEXT)}${txt(270, 30, '0.5 F', 10, C_TEXT)}
      ${txt(206, 84, '0.5 F', 10, C_TEXT)}
      ${txt(104, 98, '1 Ω', 10, C_TEXT)}${txt(154, 98, '20 H', 10, C_TEXT)}${txt(218, 98, '2 Ω', 10, C_TEXT)}${txt(270, 98, '0.5 F', 10, C_TEXT)}
      ${txt(180, 190, '220 V', 11.5, C_TEXT)}`,
      360,
      200
    ),
  },
  186: {
    imageName: 'ac_q186_two_way_switch_lr.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 48, 58, 102)}${batV(58, 106, true)}${seg(58, 110, 58, 174)}
      ${wire('58,48 92,48')}${resH(114, 48, 44)}${wire('136,48 164,48')}${dot(164, 48, 2.8, C_TEXT)}
      ${dot(186, 48, 2.8, C_TEXT)}${wire('186,48 258,48 258,92')}${resV(258, 114, 44)}${wire('258,136 258,174 58,174')}
      ${seg(175, 68, 164, 48, C_BLUE, 2.0)}${dot(175, 68, 2.8, C_TEXT)}
      ${seg(175, 68, 175, 84)}${indV(175, 108, 48, 4)}${seg(175, 132, 175, 174)}
      ${txt(36, 110, '6 V', 11.5, C_TEXT)}${txt(114, 30, 'R = 6 Ω', 11.5, C_TEXT)}
      ${txt(160, 38, 'T₂', 11.5, C_TEXT)}${txt(190, 38, 'T₃', 11.5, C_TEXT)}
      ${txt(162, 68, 'S', 11.5, C_TEXT)}${txt(190, 72, 'T₁', 11.5, C_TEXT)}
      ${txt(156, 112, 'L', 11.5, C_TEXT)}${txt(288, 118, 'r = 3 Ω', 11.5, C_TEXT)}`,
      340,
      190
    ),
  },
  187: {
    imageName: 'ac_q187_equal_power_ab.svg',
    image: svgDataUri(
      `${DEFS}
      <!-- figure (a) -->
      ${wire('28,54 58,54')}${resH(80, 54, 44)}${wire('102,54 132,54 132,126 93,126')}${acH(80, 126)}${wire('67,126 28,126 28,54')}
      ${txt(80, 36, '5 Ω', 11.5, C_TEXT)}${txt(80, 76, 'R', 11.5, C_TEXT)}
      ${txt(80, 152, '220 V', 11, C_TEXT)}${txt(80, 174, 'figure (a)', 11.5, C_TEXT)}
      <!-- figure (b) -->
      ${wire('176,54 196,54')}${capH(200, 54, 7, 22)}${wire('204,54 228,54')}${resH(250, 54, 44)}${wire('272,54 290,54')}${indH(314, 54, 48, 4)}${wire('338,54 352,54 352,126 277,126')}${acH(264, 126)}${wire('251,126 176,126 176,54')}
      ${txt(200, 34, '40 μF', 11, C_TEXT)}${txt(250, 34, '5 Ω', 11, C_TEXT)}${txt(314, 34, '0.1 H', 11, C_TEXT)}
      ${txt(200, 76, 'C', 11, C_TEXT)}${txt(250, 76, 'R', 11, C_TEXT)}${txt(314, 76, 'L', 11, C_TEXT)}
      ${txt(264, 152, '220 V', 11, C_TEXT)}${txt(264, 174, 'figure (b)', 11.5, C_TEXT)}`,
      374,
      188
    ),
  },
  199: {
    imageName: 'ac_q199_power_vs_freq_qfactor.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="86" y="20" width="224" height="140" fill="none" stroke="${C_BLUE}" stroke-width="1.2"/>
      ${seg(114, 20, 114, 160, '#93c5fd', 0.9)}${seg(142, 20, 142, 160, '#93c5fd', 0.9)}${seg(170, 20, 170, 160, '#93c5fd', 0.9)}${seg(198, 20, 198, 160, '#93c5fd', 0.9)}${seg(226, 20, 226, 160, '#93c5fd', 0.9)}${seg(254, 20, 254, 160, '#93c5fd', 0.9)}${seg(282, 20, 282, 160, '#93c5fd', 0.9)}
      ${seg(86, 42, 310, 42, '#93c5fd', 0.9)}${seg(86, 65, 310, 65, '#93c5fd', 0.9)}${seg(86, 88, 310, 88, '#93c5fd', 0.9)}${seg(86, 112, 310, 112, '#93c5fd', 0.9)}${seg(86, 136, 310, 136, '#93c5fd', 0.9)}
      <path d="M 86 136 C 122 130, 154 34, 198 34 C 242 34, 274 130, 310 136" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${seg(136, 82, 260, 82, C_BLUE, 1.3, '3 3')}
      ${seg(136, 82, 136, 160, C_BLUE, 1.3, '3 3')}
      ${seg(260, 82, 260, 160, C_BLUE, 1.3, '3 3')}
      ${txt(68, 46, '1.0', 11, C_BLUE)}${txt(68, 92, '0.5', 11, C_BLUE)}${txt(68, 140, '0.0', 11, C_BLUE)}
      <text x="26" y="92" font-size="11" font-weight="600" fill="${C_BLUE}" text-anchor="middle" transform="rotate(-90 26 92)">average power (μW)</text>
      ${txt(114, 176, '3', 11, C_BLUE)}${txt(156, 176, '4', 11, C_BLUE)}${txt(198, 176, '5', 11, C_BLUE)}${txt(240, 176, '6', 11, C_BLUE)}${txt(282, 176, '7', 11, C_BLUE)}
      ${txt(198, 196, 'frequency (kHz)', 12, C_BLUE)}`,
      344,
      206
    ),
  },
  202: {
    imageName: 'ac_q202_rlc_q_bandwidth.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('100,46 158,46')}${resH(180, 46, 44)}${wire('202,46 260,46 260,96')}${capV(260, 100, 7, 22)}${wire('260,104 260,152 205,152')}${indH(180, 152, 50, 5)}${wire('155,152 100,152 100,114')}
      ${acH(100, 101)}${seg(100, 46, 100, 88)}
      ${txt(62, 105, '230 V', 12.5, C_BLUE)}
      ${txt(180, 28, '10 Ω', 12, C_BLUE)}${txt(292, 104, '27 μF', 12, C_BLUE)}${txt(180, 176, '3.0 H', 12, C_BLUE)}`,
      348,
      192
    ),
  },
};
