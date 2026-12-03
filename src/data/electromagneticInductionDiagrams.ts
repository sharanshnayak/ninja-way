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
    <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.2"/>
  </pattern>
</defs>
`;

const C_WIRE = '#1e293b';
const C_BLUE = '#2563eb';
const C_TEXT = '#0f172a';
const C_MUTED = '#64748b';
const C_FIELD = '#64748b';

function wire(pts: string, color = C_WIRE, sw = 1.7): string {
  return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function seg(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = C_WIRE,
  sw = 1.7,
  dash = ''
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${
    dash ? ` stroke-dasharray="${dash}"` : ''
  } stroke-linecap="round"/>`;
}

function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = C_TEXT,
  sw = 1.6,
  both = false
): string {
  const m = color === C_BLUE ? 'url(#arrBlue)' : 'url(#arr)';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}"${
    both ? ` marker-start="${m}"` : ''
  } marker-end="${m}" stroke-linecap="round"/>`;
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
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}"${
    italic ? ' font-style="italic"' : ''
  } text-anchor="${anchor}" fill="${fill}">${t}</text>`;
}

function dot(cx: number, cy: number, r = 2.6, fill = C_WIRE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function ringDot(cx: number, cy: number, r = 6, color = C_FIELD): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="1.2"/>${dot(cx, cy, 1.8, color)}`;
}

function ringCross(cx: number, cy: number, r = 6, color = C_FIELD): string {
  const d = r * 0.65;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="1.1"/>${seg(cx - d, cy - d, cx + d, cy + d, color, 1.1)}${seg(cx - d, cy + d, cx + d, cy - d, color, 1.1)}`;
}

function crossMark(cx: number, cy: number, s = 4, color = C_FIELD): string {
  return `${seg(cx - s, cy - s, cx + s, cy + s, color, 1.3)}${seg(cx - s, cy + s, cx + s, cy - s, color, 1.3)}`;
}

function plusMark(cx: number, cy: number, s = 4, color = C_FIELD): string {
  return `${seg(cx - s, cy, cx + s, cy, color, 1.3)}${seg(cx, cy - s, cx, cy + s, color, 1.3)}`;
}

function crossGrid(
  x0: number,
  y0: number,
  cols: number,
  rows: number,
  dx: number,
  dy: number,
  circled = false,
  color = C_FIELD
): string {
  let out = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x0 + c * dx;
      const cy = y0 + r * dy;
      out += circled ? ringCross(cx, cy, 6.2, color) : crossMark(cx, cy, 3.8, color);
    }
  }
  return out;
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

function meter(cx: number, cy: number, label: string, r = 11, color = C_BLUE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.6"/>${txt(cx, cy + 4, label, 10.5, color, '700')}`;
}

function swH(cx: number, y: number, open = true, color = C_BLUE): string {
  const x1 = cx - 13;
  const x2 = cx + 13;
  return `${dot(x1, y, 2.4, color)}${dot(x2, y, 2.4, color)}${open ? seg(x1, y, x2 - 2, y - 9, color, 1.8) : seg(x1, y, x2, y, color, 1.8)}`;
}

function miniAxes(ox: number, oy: number, w: number, h: number, xLbl: string, yLbl: string): string {
  return `${arrow(ox, oy, ox + w, oy, C_WIRE, 1.3)}${arrow(ox, oy, ox, oy - h, C_WIRE, 1.3)}${txt(ox + w + 8, oy + 4, xLbl, 10.5, C_MUTED)}${txt(ox - 10, oy - h + 4, yLbl, 10.5, C_MUTED)}`;
}

export const ELECTROMAGNETIC_INDUCTION_DIAGRAMS: Record<
  number,
  { image: string; imageName: string }
> = {
  9: {
    imageName: 'emi_q009_vertical_rails.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(68, 42, 7, 5, 36, 30)}
      ${seg(120, 44, 152, 44)}${resH(174, 44, 44, C_BLUE)}${seg(196, 44, 228, 44)}
      ${seg(120, 44, 120, 176)}${seg(228, 44, 228, 176)}
      ${seg(96, 120, 252, 120, C_BLUE, 3.2)}
      ${dot(120, 44)}${dot(228, 44)}
      ${arrow(120, 148, 228, 148, C_TEXT, 1.2, true)}
      ${arrow(96, 98, 252, 98, C_TEXT, 1.2, true)}
      ${arrow(174, 120, 174, 142, C_BLUE, 1.7)}
      ${txt(174, 26, 'R', 12.5, C_BLUE)}
      ${txt(110, 42, 'P', 12, C_TEXT)}${txt(238, 42, 'Q', 12, C_TEXT)}
      ${txt(110, 182, 'X', 12, C_TEXT)}${txt(238, 182, 'Y', 12, C_TEXT)}
      ${txt(84, 124, 'C', 12, C_BLUE)}${txt(264, 124, 'D', 12, C_BLUE)}
      ${txt(174, 92, 'L', 12, C_TEXT, '600', 'middle', true)}
      ${txt(174, 162, 'l', 12, C_TEXT, '600', 'middle', true)}
      ${txt(186, 138, 'v', 11.5, C_BLUE, '600', 'start', true)}
      ${txt(318, 60, 'B (into page)', 11, C_MUTED)}`,
      360,
      200
    ),
  },
  12: {
    imageName: 'emi_q012_u_rail_force.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(64, 42, 7, 5, 38, 30, true)}
      ${wire('286,52 96,52 96,78')}${resV(96, 100, 44, C_BLUE)}${wire('96,122 96,148 286,148')}
      ${seg(212, 42, 212, 158, C_BLUE, 3.2)}
      ${arrow(212, 100, 254, 100, C_TEXT, 1.8)}
      ${txt(74, 104, '2 Ω', 12, C_BLUE)}
      ${txt(212, 34, 'A', 12, C_BLUE)}${txt(212, 173, 'B', 12, C_BLUE)}
      ${txt(262, 104, 'v', 12, C_TEXT, '700', 'start', true)}
      ${txt(322, 60, 'B = 0.10 T', 11, C_MUTED)}`,
      360,
      194
    ),
  },
  18: {
    imageName: 'emi_q018_emf_time_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${miniAxes(40, 88, 104, 62, 't', 'ε')}
      ${seg(40, 88, 128, 34, C_BLUE, 2)}
      ${txt(92, 104, '(A)', 11.5, C_TEXT)}

      ${miniAxes(210, 88, 104, 62, 't', 'ε')}
      ${seg(210, 50, 300, 50, C_BLUE, 2)}
      ${txt(262, 104, '(B)', 11.5, C_TEXT)}

      ${miniAxes(40, 186, 104, 62, 't', 'ε')}
      <path d="M 40 186 Q 94 180 128 130" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${txt(92, 202, '(C)', 11.5, C_TEXT)}

      ${miniAxes(210, 186, 104, 62, 't', 'ε')}
      <path d="M 220 132 Q 246 176 304 182" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${txt(262, 202, '(D)', 11.5, C_TEXT)}`,
      360,
      214
    ),
  },
  19: {
    imageName: 'emi_q019_square_entering_field.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(146, 52, 5, 4, 34, 30)}
      ${seg(132, 42, 132, 162, C_MUTED, 1.3, '4,3')}
      ${seg(296, 42, 296, 162, C_MUTED, 1.3, '4,3')}
      <rect x="72" y="72" width="60" height="60" fill="none" stroke="${C_BLUE}" stroke-width="2.2"/>
      ${arrow(94, 102, 128, 102, C_TEXT, 1.6)}
      ${arrow(132, 174, 296, 174, C_TEXT, 1.2, true)}
      ${txt(214, 28, 'B = 1.0 T', 12, C_TEXT)}
      ${txt(52, 106, '15 cm', 11.5, C_BLUE, '600', 'end')}
      ${txt(94, 64, '2 cm/s', 11.5, C_TEXT)}
      ${txt(214, 190, '50 cm', 12, C_TEXT)}`,
      360,
      204
    ),
  },
  21: {
    imageName: 'emi_q021_concentric_loops.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="180" cy="96" r="68" fill="none" stroke="${C_WIRE}" stroke-width="2"/>
      <circle cx="180" cy="96" r="22" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${dot(180, 96, 2.5, C_TEXT)}
      ${arrow(180, 96, 228, 48, C_TEXT, 1.4)}
      ${arrow(180, 96, 162, 108, C_BLUE, 1.4)}
      ${txt(180, 112, 'O', 11.5, C_TEXT)}
      ${txt(214, 72, 'b', 12, C_TEXT, '600', 'start', true)}
      ${txt(166, 98, 'a', 11.5, C_BLUE, '600', 'end', true)}
      ${txt(256, 84, 'B', 12.5, C_TEXT)}
      ${txt(208, 96, 'A', 12, C_BLUE)}
      ${txt(180, 186, 'b ≫ a', 12.5, C_TEXT)}`,
      360,
      200
    ),
  },
  33: {
    imageName: 'emi_q033_circle_in_square.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="112" y="34" width="136" height="136" fill="none" stroke="${C_WIRE}" stroke-width="2"/>
      <circle cx="180" cy="102" r="24" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${dot(180, 102, 2.4, C_TEXT)}
      ${arrow(180, 102, 198, 86, C_BLUE, 1.4)}
      ${txt(180, 26, 'L', 12.5, C_TEXT, '600', 'middle', true)}
      ${txt(180, 186, 'L', 12.5, C_TEXT, '600', 'middle', true)}
      ${txt(100, 106, 'L', 12.5, C_TEXT, '600', 'end', true)}
      ${txt(260, 106, 'L', 12.5, C_TEXT, '600', 'start', true)}
      ${txt(196, 102, 'R', 11.5, C_BLUE, '600', 'start')}
      ${txt(172, 106, 'O', 11, C_TEXT)}`,
      360,
      202
    ),
  },
  35: {
    imageName: 'emi_q035_rotating_rod.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(72, 34, 7, 5, 36, 32)}
      <circle cx="180" cy="100" r="62" fill="none" stroke="${C_MUTED}" stroke-width="1.3" stroke-dasharray="4,3"/>
      ${dot(180, 100, 3, C_TEXT)}
      ${seg(180, 100, 224, 56, C_BLUE, 2.8)}
      <path d="M 218 40 A 68 68 0 0 1 244 82" fill="none" stroke="${C_TEXT}" stroke-width="1.5" marker-end="url(#arr)"/>
      ${txt(212, 86, 'L', 12.5, C_BLUE, '700', 'start')}
      ${txt(242, 52, 'ω', 13, C_TEXT)}
      ${txt(312, 60, 'B (inward)', 11, C_MUTED)}`,
      360,
      196
    ),
  },
  37: {
    imageName: 'emi_q037_square_in_square.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="114" y="34" width="132" height="132" fill="none" stroke="${C_WIRE}" stroke-width="2"/>
      <rect x="162" y="82" width="36" height="36" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${dot(180, 100, 2.5, C_TEXT)}
      ${arrow(114, 182, 246, 182, C_TEXT, 1.2, true)}
      ${arrow(162, 68, 198, 68, C_BLUE, 1.2, true)}
      ${txt(180, 196, 'L', 12.5, C_TEXT, '600', 'middle', true)}
      ${txt(180, 62, 'l', 12, C_BLUE, '600', 'middle', true)}
      ${txt(180, 114, 'O', 11, C_TEXT)}`,
      360,
      208
    ),
  },
  39: {
    imageName: 'emi_q039_opposing_inductors.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('52,102 104,102')}${indH(132, 102, 56, 4, C_BLUE)}
      ${wire('160,102 200,102')}${indH(228, 102, 56, 4, C_BLUE)}
      ${wire('256,102 308,102')}
      ${dot(52, 102)}${dot(308, 102)}
      ${arrow(82, 120, 82, 82, C_TEXT, 1.5)}
      ${arrow(180, 82, 180, 120, C_TEXT, 1.5)}
      ${txt(132, 74, 'L₁', 12.5, C_BLUE)}
      ${txt(228, 74, 'L₂', 12.5, C_BLUE)}
      ${txt(180, 146, 'Mutual inductance M (opposing flux)', 11, C_MUTED)}`,
      360,
      174
    ),
  },
  42: {
    imageName: 'emi_q042_bridge_loop_motion.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(266, 36, 3, 5, 28, 30)}
      ${dot(46, 100)}${dot(150, 100)}
      ${wire('46,100 98,52 150,100 98,148 46,100')}
      ${dot(98, 52)}${dot(98, 148)}
      ${resH(72, 76, 30, C_BLUE)}
      ${resH(124, 76, 30, C_BLUE)}
      ${resH(72, 124, 30, C_BLUE)}
      ${resH(124, 124, 30, C_BLUE)}
      ${wire('98,52 98,38 206,38 206,56')}
      ${wire('98,148 98,162 206,162 206,144')}
      <rect x="206" y="56" width="88" height="88" fill="none" stroke="${C_WIRE}" stroke-width="2"/>
      ${arrow(294, 100, 330, 100, C_BLUE, 1.7)}
      ${txt(98, 30, 'P', 12, C_TEXT)}${txt(98, 178, 'Q', 12, C_TEXT)}
      ${txt(62, 62, '4 Ω', 10.5, C_BLUE)}${txt(134, 62, '4 Ω', 10.5, C_BLUE)}
      ${txt(62, 142, '4 Ω', 10.5, C_BLUE)}${txt(134, 142, '4 Ω', 10.5, C_BLUE)}
      ${txt(322, 92, 'v₀', 12, C_BLUE)}
      ${txt(250, 160, '20 cm', 11, C_MUTED)}`,
      360,
      194
    ),
  },
  43: {
    imageName: 'emi_q043_coil_induced_current.svg',
    image: svgDataUri(
      `${DEFS}
      <ellipse cx="180" cy="112" rx="74" ry="26" fill="none" stroke="${C_WIRE}" stroke-width="2.2"/>
      ${arrow(180, 152, 180, 44, C_BLUE, 2.2)}
      <path d="M 118 96 A 70 24 0 0 1 242 96" fill="none" stroke="${C_TEXT}" stroke-width="1.6" marker-start="url(#arr)"/>
      ${txt(194, 54, 'B⃗', 13, C_BLUE)}
      ${txt(262, 116, 'Coil', 12, C_TEXT, '600', 'start')}
      ${txt(116, 78, 'Induced current', 11.5, C_TEXT, '600', 'end')}`,
      360,
      176
    ),
  },
  45: {
    imageName: 'emi_q045_ring_entering_field.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="180" y="28" width="140" height="140" fill="url(#hatch)" opacity="0.55"/>
      ${seg(180, 28, 180, 172, C_WIRE, 1.5, '4,3')}
      <circle cx="180" cy="98" r="46" fill="none" stroke="${C_BLUE}" stroke-width="2.2"/>
      ${dot(180, 98, 2.8, C_TEXT)}
      ${arrow(180, 98, 246, 98, C_TEXT, 1.7)}
      ${arrow(58, 168, 326, 168, C_WIRE, 1.4)}
      ${txt(170, 92, 'O', 12, C_TEXT)}
      ${txt(244, 90, 'v⃗', 12.5, C_TEXT)}
      ${txt(180, 22, 'x = 0', 11.5, C_MUTED)}
      ${txt(268, 56, 'B = 1 T (x &gt; 0)', 11.5, C_TEXT)}
      ${txt(334, 172, 'x', 12, C_WIRE)}`,
      360,
      194
    ),
  },
  46: {
    imageName: 'emi_q046_magnet_through_loop.svg',
    image: svgDataUri(
      `${DEFS}
      <ellipse cx="104" cy="52" rx="14" ry="30" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${seg(60, 52, 290, 52, C_MUTED, 1.1, '4,3')}
      <rect x="184" y="40" width="76" height="24" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.8"/>
      ${arrow(184, 52, 152, 52, C_TEXT, 1.6)}
      ${txt(198, 56, 'N', 12, C_TEXT)}${txt(246, 56, 'S', 12, C_TEXT)}
      ${txt(166, 36, 'v', 11.5, C_TEXT)}${txt(104, 16, 'loop (R)', 11, C_BLUE)}
      ${txt(222, 80, 'l', 11, C_MUTED)}

      ${miniAxes(24, 152, 68, 42, 't', 'emf')}
      <path d="M 30 152 Q 38 118 46 152 M 58 152 Q 66 118 74 152" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(56, 172, '(A)', 10.5, C_TEXT)}

      ${miniAxes(108, 152, 68, 42, 't', 'emf')}
      <path d="M 114 152 Q 122 118 130 152 M 142 152 Q 150 184 158 152" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(140, 172, '(B)', 10.5, C_TEXT)}

      ${miniAxes(194, 152, 68, 42, 't', 'emf')}
      <path d="M 200 152 Q 208 184 216 152 M 228 152 Q 236 118 244 152" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(226, 172, '(C)', 10.5, C_TEXT)}

      ${miniAxes(280, 152, 68, 42, 't', 'emf')}
      <path d="M 286 152 Q 294 184 302 152 M 314 152 Q 322 184 330 152" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(312, 172, '(D)', 10.5, C_TEXT)}`,
      360,
      194
    ),
  },
  48: {
    imageName: 'emi_q048_arm_pq_field_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${ringDot(44, 62)}${ringDot(72, 62)}${ringDot(100, 62)}
      ${ringDot(44, 96)}${ringDot(72, 96)}${ringDot(100, 96)}
      ${ringDot(44, 130)}${ringDot(72, 130)}${ringDot(100, 130)}
      ${wire('156,56 32,56 32,136 156,136')}
      ${seg(72, 48, 72, 144, C_BLUE, 2.8)}
      ${seg(112, 44, 112, 154, C_MUTED, 1.1, '3,3')}
      ${seg(156, 44, 156, 154, C_MUTED, 1.1, '3,3')}
      ${txt(72, 42, 'P', 11.5, C_BLUE)}${txt(72, 156, 'Q', 11.5, C_BLUE)}
      ${txt(32, 168, '0', 10.5, C_MUTED)}${txt(112, 168, 'b', 10.5, C_MUTED)}${txt(156, 168, '2b', 10.5, C_MUTED)}

      ${seg(200, 56, 336, 56, C_WIRE, 1.2)}${wire('200,56 234,30 296,30 330,56', C_BLUE, 1.8)}
      ${txt(190, 44, 'A', 11.5, C_TEXT)}
      ${seg(200, 108, 336, 108, C_WIRE, 1.2)}${wire('200,88 234,88 234,108 266,108 296,108 296,128 330,128', C_BLUE, 1.8)}
      ${txt(190, 104, 'B', 11.5, C_TEXT)}
      ${seg(200, 162, 336, 162, C_WIRE, 1.2)}${wire('200,142 234,142 234,162 296,162 296,142 330,142', C_BLUE, 1.8)}
      ${txt(190, 154, 'C', 11.5, C_TEXT)}
      ${txt(200, 180, '0', 10, C_MUTED)}${txt(234, 180, 'b', 10, C_MUTED)}${txt(266, 180, '2b', 10, C_MUTED)}${txt(296, 180, 'b', 10, C_MUTED)}${txt(330, 180, '0', 10, C_MUTED)}`,
      360,
      196
    ),
  },
  50: {
    imageName: 'emi_q050_nonuniform_field_loop.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(96, 152, 266, 152, C_WIRE, 1.6)}
      ${arrow(96, 152, 96, 28, C_WIRE, 1.6)}
      <rect x="96" y="64" width="88" height="88" fill="none" stroke="${C_BLUE}" stroke-width="2.2"/>
      ${arrow(184, 108, 224, 108, C_BLUE, 1.7)}
      ${ringDot(246, 70, 7, C_TEXT)}
      ${txt(84, 164, 'O', 11.5, C_TEXT)}
      ${txt(274, 156, 'x', 12, C_WIRE)}
      ${txt(96, 20, 'y', 12, C_WIRE)}
      ${txt(258, 74, 'z', 12, C_TEXT, '600', 'start')}
      ${txt(140, 56, 'd', 12, C_BLUE)}${txt(194, 128, 'd', 12, C_BLUE)}
      ${txt(224, 98, 'v⃗ = v₀ î', 11.5, C_BLUE, '600', 'start')}`,
      360,
      188
    ),
  },
  51: {
    imageName: 'emi_q051_rails_two_resistors.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(72, 42, 7, 4, 36, 32)}
      ${seg(74, 52, 286, 52)}${seg(74, 148, 286, 148)}
      ${seg(74, 52, 74, 78)}${resV(74, 100, 44, C_BLUE)}${seg(74, 122, 74, 148)}
      ${seg(286, 52, 286, 78)}${resV(286, 100, 44, C_BLUE)}${seg(286, 122, 286, 148)}
      ${seg(180, 46, 180, 154, C_BLUE, 3.2)}
      ${arrow(180, 100, 140, 100, C_TEXT, 1.7)}
      ${txt(54, 104, 'R₁', 12, C_BLUE)}${txt(306, 104, 'R₂', 12, C_BLUE)}
      ${txt(192, 92, 'L', 12, C_BLUE)}
      ${txt(132, 96, 'v', 12, C_TEXT, '700', 'end', true)}
      ${txt(322, 60, 'B⃗ (into page)', 10.5, C_MUTED)}`,
      360,
      186
    ),
  },
  53: {
    imageName: 'emi_q053_rl_ladder_switch.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 42, 58, 58)}${meter(58, 70, 'A', 10)}${seg(58, 82, 58, 100)}${batV(58, 104, true)}${seg(58, 108, 58, 166)}
      ${arrow(58, 144, 58, 124, C_TEXT, 1.5)}
      ${seg(58, 42, 94, 42)}${swH(107, 42, true)}${seg(120, 42, 294, 42)}
      ${seg(58, 166, 86, 166)}${resH(108, 166, 44)}${seg(130, 166, 294, 166)}
      ${seg(156, 42, 156, 82)}${resV(156, 104, 44)}${seg(156, 126, 156, 166)}
      ${seg(224, 42, 224, 54)}${indV(224, 76, 44, 4)}${seg(224, 98, 224, 110)}${resV(224, 132, 44)}${seg(224, 154, 224, 166)}
      ${seg(294, 42, 294, 54)}${resV(294, 76, 44)}${seg(294, 98, 294, 110)}${indV(294, 132, 44, 4)}${seg(294, 154, 294, 166)}
      ${dot(156, 42)}${dot(224, 42)}${dot(156, 166)}${dot(224, 166)}
      ${txt(40, 108, 'E', 12, C_TEXT)}${txt(46, 138, 'i', 11.5, C_TEXT, '600', 'end', true)}
      ${txt(107, 26, 'S', 11.5, C_TEXT)}${txt(108, 188, 'R', 11.5, C_BLUE)}
      ${txt(140, 108, 'R', 11.5, C_BLUE)}
      ${txt(206, 78, 'L', 11.5, C_BLUE)}${txt(206, 134, 'R', 11.5, C_BLUE)}
      ${txt(312, 78, 'R', 11.5, C_BLUE)}${txt(312, 134, 'L', 11.5, C_BLUE)}`,
      360,
      202
    ),
  },
  54: {
    imageName: 'emi_q054_wire_and_c_rail.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(82, 22, 82, 40, C_WIRE, 1.8, '3,3')}${seg(82, 40, 82, 164, C_WIRE, 2)}${seg(82, 164, 82, 182, C_WIRE, 1.8, '3,3')}
      ${arrow(82, 128, 82, 74, C_TEXT, 1.8)}
      ${wire('276,56 172,56 172,148 276,148')}
      ${seg(246, 46, 246, 158, C_BLUE, 3.0)}
      ${arrow(246, 102, 282, 102, C_TEXT, 1.6)}
      ${arrow(82, 164, 246, 164, C_TEXT, 1.2, true)}
      ${txt(70, 96, 'I', 12.5, C_TEXT)}
      ${txt(158, 106, 'C', 12.5, C_TEXT)}
      ${txt(234, 86, 'l, R', 11.5, C_BLUE, '600', 'end')}
      ${txt(288, 106, 'v', 12, C_TEXT, '700', 'start', true)}
      ${txt(164, 180, 'r', 12, C_TEXT, '600', 'middle', true)}`,
      360,
      196
    ),
  },
  55: {
    imageName: 'emi_q055_galvanometer_magnet_dials.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('74,56 44,56 44,88 122,88')}${meter(144, 88, 'G', 12)}${wire('166,88 232,88 232,56 198,56')}
      ${indH(136, 56, 124, 8, C_BLUE)}
      <rect x="256" y="44" width="44" height="16" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.6"/>
      ${arrow(256, 52, 224, 52, C_TEXT, 1.5)}
      ${txt(268, 56, 'N', 10.5)}${txt(288, 56, 'S', 10.5)}
      ${txt(240, 38, '(a)', 10, C_MUTED)}${txt(136, 34, '(b)', 10, C_MUTED)}${txt(64, 38, '(c)', 10, C_MUTED)}

      ${txt(28, 134, '(A)', 10.5)}${meter(66, 130, '↑', 10, C_WIRE)}${meter(94, 130, '↑', 10, C_WIRE)}${meter(122, 130, '↑', 10, C_WIRE)}
      ${txt(200, 134, '(B)', 10.5)}${meter(238, 130, '↑', 10, C_WIRE)}${meter(266, 130, '↑', 10, C_WIRE)}${meter(294, 130, '↗', 10, C_WIRE)}
      ${txt(28, 174, '(C)', 10.5)}${meter(66, 170, '↗', 10, C_BLUE)}${meter(94, 170, '↑', 10, C_BLUE)}${meter(122, 170, '↖', 10, C_BLUE)}
      ${txt(200, 174, '(D)', 10.5)}${meter(238, 170, '↗', 10, C_WIRE)}${meter(266, 170, '↓', 10, C_WIRE)}${meter(294, 170, '↙', 10, C_WIRE)}`,
      360,
      196
    ),
  },
  57: {
    imageName: 'emi_q057_elliptical_loop_3d.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(78, 128, 78, 54, C_WIRE, 1.5)}
      ${arrow(78, 128, 140, 128, C_WIRE, 1.5)}
      ${arrow(78, 128, 42, 160, C_WIRE, 1.5)}
      ${txt(78, 44, 'z', 11.5, C_WIRE)}${txt(148, 132, 'x', 11.5, C_WIRE)}${txt(36, 168, 'y', 11.5, C_WIRE)}

      <ellipse cx="238" cy="112" rx="76" ry="34" fill="none" stroke="${C_BLUE}" stroke-width="2.1"/>
      ${seg(162, 112, 314, 112, C_MUTED, 1.1, '3,3')}
      ${seg(238, 78, 238, 146, C_MUTED, 1.1, '3,3')}
      ${arrow(204, 142, 204, 34, C_TEXT, 1.5)}
      ${arrow(238, 142, 238, 34, C_TEXT, 1.5)}
      ${arrow(272, 142, 272, 34, C_TEXT, 1.5)}
      ${txt(292, 108, 'a', 11.5, C_BLUE)}${txt(246, 136, 'b', 11.5, C_BLUE)}
      ${txt(272, 26, 'B⃗', 12.5, C_TEXT)}`,
      360,
      184
    ),
  },
  58: {
    imageName: 'emi_q058_lr_series_switch.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('78,56 106,56')}${indH(134, 56, 56, 4, C_BLUE)}${wire('162,56 212,56')}${resH(236, 56, 48, C_BLUE)}${wire('260,56 286,56 286,142 222,142')}
      ${wire('78,56 78,142 132,142')}${batH(136, 142, true)}${wire('140,142 196,142')}${swH(209, 142, true)}
      ${txt(134, 34, 'L', 12, C_BLUE)}${txt(236, 36, 'R', 12, C_BLUE)}
      ${txt(136, 168, 'ε', 12.5, C_TEXT)}${txt(209, 166, 'S', 11.5, C_TEXT)}`,
      360,
      186
    ),
  },
  59: {
    imageName: 'emi_q059_notched_loop.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(72, 42, 7, 4, 36, 30)}
      ${wire('70,62 290,62 260,98 290,134 70,134 100,98 70,62', C_BLUE, 2.2)}
      ${arrow(70, 44, 290, 44, C_TEXT, 1.2, true)}
      ${arrow(50, 62, 50, 134, C_TEXT, 1.2, true)}
      ${arrow(260, 152, 290, 152, C_TEXT, 1.2, true)}
      ${txt(180, 36, '16 cm', 11.5, C_TEXT)}
      ${txt(42, 102, '4 cm', 11.5, C_TEXT, '600', 'end')}
      ${txt(275, 168, '2 cm', 11, C_TEXT)}
      ${txt(312, 54, 'B', 12, C_MUTED)}`,
      360,
      186
    ),
  },
  63: {
    imageName: 'emi_q063_loop_wheatstone.svg',
    image: svgDataUri(
      `${DEFS}
      ${ringDot(44, 54)}${ringDot(72, 54)}${ringDot(100, 54)}
      ${ringDot(44, 88)}${ringDot(72, 88)}${ringDot(100, 88)}
      ${ringDot(44, 122)}${ringDot(72, 122)}${ringDot(100, 122)}
      <rect x="64" y="64" width="60" height="60" fill="none" stroke="${C_BLUE}" stroke-width="2"/>
      ${arrow(124, 94, 156, 94, C_TEXT, 1.5)}
      ${wire('124,64 252,44')}${wire('124,124 252,148')}
      ${wire('198,96 252,44 306,96 252,148 198,96')}
      ${resH(225, 70, 26, C_BLUE)}${resH(279, 70, 26, C_BLUE)}
      ${resH(225, 122, 26, C_BLUE)}${resH(279, 122, 26, C_BLUE)}
      ${seg(198, 96, 230, 96)}${resH(252, 96, 44, C_BLUE)}${seg(274, 96, 306, 96)}
      ${dot(198, 96)}${dot(252, 44)}${dot(306, 96)}${dot(252, 148)}
      ${txt(94, 144, 'L (5 cm)', 11, C_BLUE)}${txt(154, 84, 'v', 11, C_TEXT)}
      ${txt(186, 100, 'A', 11.5)}${txt(252, 34, 'B', 11.5)}${txt(318, 100, 'C', 11.5)}${txt(252, 164, 'D', 11.5)}
      ${txt(214, 58, '1 Ω', 10, C_BLUE)}${txt(290, 58, '2 Ω', 10, C_BLUE)}
      ${txt(214, 138, '1 Ω', 10, C_BLUE)}${txt(290, 138, '2 Ω', 10, C_BLUE)}
      ${txt(252, 84, '3 Ω', 10, C_BLUE)}`,
      360,
      180
    ),
  },
  65: {
    imageName: 'emi_q065_solenoid_induced_current_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${miniAxes(40, 62, 104, 42, 't', 'I')}
      ${seg(40, 62, 40, 96, C_WIRE, 1.3)}
      <path d="M 40 84 Q 54 62 72 44 Q 94 26 128 58" fill="none" stroke="${C_BLUE}" stroke-width="1.9"/>
      ${txt(92, 102, '(A)', 11)}

      ${miniAxes(212, 62, 104, 42, 't', 'I')}
      ${seg(212, 62, 212, 96, C_WIRE, 1.3)}
      <path d="M 212 36 Q 226 62 244 82 Q 266 96 300 66" fill="none" stroke="${C_BLUE}" stroke-width="1.9"/>
      ${txt(264, 102, '(B)', 11)}

      ${miniAxes(40, 164, 104, 42, 't', 'I')}
      <path d="M 40 164 Q 62 122 92 146 Q 112 162 132 164" fill="none" stroke="${C_BLUE}" stroke-width="1.9"/>
      ${txt(92, 194, '(C)', 11)}

      ${miniAxes(212, 164, 104, 42, 't', 'I')}
      ${seg(212, 164, 212, 198, C_WIRE, 1.3)}
      <path d="M 212 164 Q 234 198 264 176 Q 284 166 304 164" fill="none" stroke="${C_BLUE}" stroke-width="1.9"/>
      ${txt(264, 194, '(D)', 11)}`,
      360,
      208
    ),
  },
  67: {
    imageName: 'emi_q067_lr_energy_circuit.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('86,102 86,52 154,52')}${resH(180, 52, 52, C_BLUE)}${wire('206,52 274,52 274,78')}
      ${indV(274, 104, 52, 4, C_BLUE)}${wire('274,130 274,156 86,156 86,110')}
      ${batV(86, 106, true)}
      ${arrow(108, 52, 138, 52, C_TEXT, 1.5)}
      ${txt(68, 110, 'E', 12.5, C_TEXT)}
      ${txt(124, 42, 'i', 12, C_TEXT, '600', 'middle', true)}
      ${txt(180, 34, '10 Ω', 12, C_BLUE)}
      ${txt(296, 108, '20 H', 12, C_BLUE, '600', 'start')}`,
      360,
      186
    ),
  },
  68: {
    imageName: 'emi_q068_damped_spring_strip.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(114, 42, 6, 4, 34, 30)}
      ${seg(56, 46, 56, 146, C_WIRE, 2.6)}
      ${wire('126,56 304,56 304,136 126,136')}
      ${seg(246, 48, 246, 144, C_BLUE, 3.2)}
      ${wire('56,96 86,96 94,88 106,104 118,88 130,104 142,88 154,104 166,88 178,104 186,96 246,96', C_WIRE, 1.6)}
      ${txt(136, 80, 'k = 0.5 N/m', 11, C_TEXT)}
      ${txt(260, 100, '10 cm', 11.5, C_BLUE, '600', 'start')}
      ${txt(284, 36, 'B = 0.1 T', 11.5, C_MUTED)}`,
      360,
      174
    ),
  },
  76: {
    imageName: 'emi_q076_inclined_rails.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 152, 290, 152, C_MUTED, 1.3, '4,3')}
      ${wire('84,140 242,48')}${wire('136,152 294,60')}
      ${wire('84,140 98,143')}${resH(110, 146, 26, C_BLUE)}${wire('122,149 136,152')}
      ${seg(170, 90, 222, 102, C_BLUE, 3.4)}
      ${arrow(182, 80, 146, 36, C_TEXT, 1.8)}
      <path d="M 102 152 A 28 28 0 0 0 98 134" fill="none" stroke="${C_WIRE}" stroke-width="1.4"/>
      ${txt(116, 144, 'θ', 12, C_TEXT)}
      ${txt(110, 168, 'R', 12, C_BLUE)}
      ${txt(214, 114, 'l, m', 12, C_BLUE)}
      ${txt(140, 32, 'B⃗', 13, C_TEXT)}`,
      360,
      188
    ),
  },
  79: {
    imageName: 'emi_q079_current_time_triangle.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(68, 150, 316, 150, C_WIRE, 1.6)}
      ${arrow(68, 150, 68, 30, C_WIRE, 1.6)}
      ${seg(68, 56, 268, 150, C_BLUE, 2.4)}
      ${txt(54, 60, '10', 12, C_TEXT, '600', 'end')}
      ${txt(268, 168, '0.5 sec', 12, C_TEXT)}
      ${txt(54, 154, '0', 11.5, C_MUTED, '600', 'end')}
      ${txt(146, 26, 'Current (amp.)', 12, C_TEXT)}
      ${txt(324, 154, 'Time', 12, C_WIRE, '600', 'start')}`,
      360,
      188
    ),
  },
  81: {
    imageName: 'emi_q081_moving_metallic_sheet.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(68, 42, 7, 4, 38, 34)}
      <rect x="166" y="48" width="28" height="106" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="2"/>
      ${arrow(180, 48, 180, 18, C_TEXT, 1.8)}
      ${txt(192, 26, 'v', 12.5, C_TEXT, '700', 'start', true)}
      ${txt(154, 104, 'σ₁', 13, C_TEXT, '700', 'end')}
      ${txt(206, 104, 'σ₂', 13, C_TEXT, '700', 'start')}
      ${txt(306, 56, 'B (into page)', 11, C_MUTED)}`,
      360,
      182
    ),
  },
  84: {
    imageName: 'emi_q084_wire_moving_square.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(82, 24, 82, 174, C_WIRE, 2)}
      ${arrow(82, 128, 82, 68, C_TEXT, 1.8)}
      <rect x="186" y="64" width="68" height="68" fill="none" stroke="${C_BLUE}" stroke-width="2.1"/>
      ${arrow(254, 98, 294, 98, C_TEXT, 1.6)}
      ${arrow(82, 150, 186, 150, C_TEXT, 1.2, true)}
      ${txt(64, 98, 'I = 1 A', 11.5, C_TEXT, '600', 'end')}
      ${txt(134, 166, 'x = 10 cm', 11.5, C_TEXT)}
      ${txt(220, 56, '10 cm', 11.5, C_BLUE)}
      ${txt(304, 102, 'v = 10 m/s', 11.5, C_TEXT, '600', 'start')}`,
      360,
      188
    ),
  },
  85: {
    imageName: 'emi_q085_circular_field_er_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      <circle cx="180" cy="40" r="28" fill="none" stroke="${C_WIRE}" stroke-width="1.8"/>
      ${crossMark(168, 32, 3)}${crossMark(180, 32, 3)}${crossMark(192, 32, 3)}
      ${crossMark(168, 48, 3)}${crossMark(180, 48, 3)}${crossMark(192, 48, 3)}
      ${arrow(180, 40, 200, 20, C_BLUE, 1.3)}
      ${txt(214, 34, 'R', 11, C_BLUE)}

      ${miniAxes(24, 134, 68, 42, 'r', 'E')}
      <path d="M 24 134 L 50 96 Q 60 124 88 130" fill="none" stroke="${C_BLUE}" stroke-width="1.8"/>
      ${seg(50, 96, 50, 134, C_MUTED, 1, '2,2')}${txt(50, 146, 'R', 9.5, C_MUTED)}
      ${txt(56, 166, '(A)', 10.5)}

      ${miniAxes(110, 134, 68, 42, 'r', 'E')}
      ${wire('110,134 136,96 174,134', C_BLUE, 1.8)}
      ${seg(136, 96, 136, 134, C_MUTED, 1, '2,2')}${txt(136, 146, 'R', 9.5, C_MUTED)}
      ${txt(142, 166, '(B)', 10.5)}

      ${miniAxes(196, 134, 68, 42, 'r', 'E')}
      ${wire('196,134 222,98 260,98', C_BLUE, 1.8)}
      ${seg(222, 98, 222, 134, C_MUTED, 1, '2,2')}${txt(222, 146, 'R', 9.5, C_MUTED)}
      ${txt(228, 166, '(C)', 10.5)}

      ${miniAxes(282, 134, 68, 42, 'r', 'E')}
      <path d="M 282 134 Q 302 128 308 96 Q 318 124 346 130" fill="none" stroke="${C_BLUE}" stroke-width="1.8"/>
      ${seg(308, 96, 308, 134, C_MUTED, 1, '2,2')}${txt(308, 146, 'R', 9.5, C_MUTED)}
      ${txt(314, 166, '(D)', 10.5)}`,
      360,
      186
    ),
  },
  87: {
    imageName: 'emi_q087_mutual_emf_current_graphs.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(100, 48, 268, 48, C_WIRE, 1.3)}${arrow(100, 74, 100, 16, C_WIRE, 1.3)}
      ${wire('100,26 144,26 144,48 188,48 188,68 232,68 232,48', C_BLUE, 1.8)}
      ${txt(84, 34, 'V(t)', 10.5, C_TEXT)}${txt(278, 52, 't', 10.5, C_WIRE)}

      ${miniAxes(28, 142, 68, 42, 't', 'I')}
      ${wire('28,112 46,142 64,142 74,116 88,142', C_BLUE, 1.6)}
      ${txt(60, 166, '(A)', 10.5)}

      ${miniAxes(114, 142, 68, 42, 't', 'I')}
      <path d="M 114 142 Q 124 114 134 142 L 150 142 L 176 112" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(146, 166, '(B)', 10.5)}

      ${miniAxes(200, 142, 68, 42, 't', 'I')}
      ${wire('200,112 220,142 238,142 256,112 268,112', C_BLUE, 1.6)}
      ${txt(232, 166, '(C)', 10.5)}

      ${miniAxes(286, 142, 68, 42, 't', 'I')}
      <path d="M 286 142 Q 294 114 316 114 L 316 142 L 348 142" fill="none" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${txt(318, 166, '(D)', 10.5)}`,
      360,
      186
    ),
  },
  89: {
    imageName: 'emi_q089_rod_and_string.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 134, 308, 134, C_WIRE, 2)}
      ${seg(96, 134, 96, 180, C_WIRE, 2)}${seg(272, 134, 272, 180, C_WIRE, 2)}
      ${seg(114, 68, 114, 134, C_WIRE, 2.2)}
      ${seg(114, 86, 206, 86, C_MUTED, 1.6)}
      <rect x="206" y="81" width="64" height="10" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.8"/>
      <path d="M 96 64 A 22 10 0 1 1 132 64" fill="none" stroke="${C_TEXT}" stroke-width="1.4" marker-end="url(#arr)"/>
      ${arrow(180, 118, 180, 32, C_TEXT, 1.5)}
      ${txt(136, 56, 'ω', 12, C_TEXT)}
      ${txt(160, 78, '2l', 11.5, C_MUTED)}
      ${txt(238, 74, 'l', 12, C_BLUE)}
      ${txt(192, 42, 'B', 12.5, C_TEXT)}`,
      360,
      194
    ),
  },
  90: {
    imageName: 'emi_q090_inductor_rails_oscillation.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(156, 28, 5, 3, 28, 22, true)}
      ${wire('286,28 130,28 130,34')}${indV(130, 50, 32, 4, C_BLUE)}${wire('130,66 130,72 286,72')}
      ${seg(218, 22, 218, 78, C_BLUE, 2.8)}
      ${arrow(218, 50, 250, 50, C_TEXT, 1.5)}
      ${txt(114, 54, 'L', 11.5, C_BLUE)}${txt(256, 54, 'v₀', 11, C_TEXT)}

      ${miniAxes(24, 146, 68, 40, 't', 'x')}
      <path d="M 24 146 Q 48 112 86 112" fill="none" stroke="${C_BLUE}" stroke-width="1.7"/>
      ${txt(56, 168, '(A)', 10.5)}

      ${miniAxes(110, 146, 68, 40, 't', 'x')}
      <path d="M 110 146 Q 134 114 148 124 Q 160 132 174 140" fill="none" stroke="${C_BLUE}" stroke-width="1.7"/>
      ${txt(142, 168, '(B)', 10.5)}

      ${miniAxes(196, 146, 68, 40, 't', 'x')}
      <path d="M 196 146 Q 214 116 236 116 L 260 116" fill="none" stroke="${C_BLUE}" stroke-width="1.7"/>
      ${txt(228, 168, '(C)', 10.5)}

      ${miniAxes(282, 146, 68, 40, 't', 'x')}
      <path d="M 282 146 Q 294 112 306 146 T 330 146 T 346 128" fill="none" stroke="${C_BLUE}" stroke-width="1.7"/>
      ${txt(314, 168, '(D)', 10.5)}`,
      360,
      186
    ),
  },
  92: {
    imageName: 'emi_q092_current_time_decay.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(70, 148, 310, 148, C_WIRE, 1.6)}
      ${arrow(70, 148, 70, 32, C_WIRE, 1.6)}
      ${seg(70, 56, 260, 148, C_BLUE, 2.4)}
      ${txt(56, 60, '4', 12, C_TEXT, '600', 'end')}
      ${txt(260, 166, '0.1', 12, C_TEXT)}
      ${txt(56, 152, '0', 11.5, C_MUTED, '600', 'end')}
      ${txt(70, 22, 'i (A)', 12, C_TEXT)}
      ${txt(322, 152, 't (s)', 12, C_WIRE)}`,
      360,
      186
    ),
  },
  95: {
    imageName: 'emi_q095_three_arm_loop.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(72, 42, 7, 4, 36, 32)}
      ${wire('82,52 278,52')}${wire('82,148 278,148')}
      ${seg(82, 52, 82, 78)}${resV(82, 100, 44, C_BLUE)}${seg(82, 122, 82, 148)}
      ${seg(180, 48, 180, 78, C_BLUE, 2.2)}${resV(180, 100, 44, C_BLUE)}${seg(180, 122, 180, 152, C_BLUE, 2.2)}
      ${seg(278, 52, 278, 78)}${resV(278, 100, 44, C_BLUE)}${seg(278, 122, 278, 148)}
      ${arrow(180, 100, 214, 100, C_TEXT, 1.6)}
      ${arrow(180, 70, 180, 56, C_BLUE, 1.5)}
      ${arrow(140, 148, 114, 148, C_TEXT, 1.4)}
      ${arrow(220, 148, 246, 148, C_TEXT, 1.4)}
      ${txt(62, 104, 'R Ω', 11, C_BLUE)}${txt(298, 104, 'R Ω', 11, C_BLUE)}
      ${txt(180, 40, 'P', 11.5, C_BLUE)}${txt(180, 166, 'Q', 11.5, C_BLUE)}
      ${txt(162, 104, 'R Ω', 11, C_BLUE, '600', 'end')}
      ${txt(222, 104, 'v', 11.5, C_TEXT, '700', 'start', true)}
      ${txt(168, 66, 'I', 11, C_BLUE)}${txt(126, 164, 'I₁', 11, C_TEXT)}${txt(234, 164, 'I₂', 11, C_TEXT)}`,
      360,
      188
    ),
  },
  99: {
    imageName: 'emi_q099_shorted_battery_lr.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('86,54 150,54')}${indH(180, 54, 60, 4, C_BLUE)}${wire('210,54 274,54 274,78')}
      ${resV(274, 100, 44, C_BLUE)}${wire('274,122 274,148 184,148')}
      ${wire('86,54 86,148 176,148')}${batH(180, 148, true)}
      ${seg(132, 148, 228, 148, C_MUTED, 1.4, '4,3')}
      ${dot(132, 148)}${dot(228, 148)}
      ${txt(180, 32, 'L = 100 mH', 11.5, C_BLUE)}
      ${txt(294, 104, 'R = 100 Ω', 11.5, C_BLUE, '600', 'start')}
      ${txt(132, 166, 'A', 11.5)}${txt(228, 166, 'B', 11.5)}
      ${txt(180, 174, 'E = 100 V', 11.5, C_TEXT)}`,
      360,
      194
    ),
  },
  101: {
    imageName: 'emi_q101_sliding_u_tubes.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(66, 38, 7, 4, 38, 34)}
      ${wire('204,52 98,52 98,148 204,148', C_BLUE, 2.2)}
      ${wire('156,62 262,62 262,138 156,138', C_WIRE, 2.2)}
      ${arrow(98, 100, 134, 100, C_BLUE, 1.7)}
      ${arrow(262, 100, 226, 100, C_TEXT, 1.7)}
      ${txt(138, 92, 'v', 12, C_BLUE, '700', 'start', true)}
      ${txt(222, 92, 'v', 12, C_TEXT, '700', 'end', true)}
      ${txt(84, 104, 'l', 12, C_BLUE, '600', 'end', true)}
      ${txt(276, 104, 'l', 12, C_TEXT, '600', 'start', true)}
      ${txt(312, 54, 'B', 12, C_MUTED)}`,
      360,
      184
    ),
  },
  107: {
    imageName: 'emi_q107_half_inside_square.svg',
    image: svgDataUri(
      `${DEFS}
      ${plusMark(74, 48)}${plusMark(108, 48)}${plusMark(142, 48)}
      ${plusMark(74, 84)}${plusMark(108, 84)}${plusMark(142, 84)}
      ${plusMark(74, 120)}${plusMark(108, 120)}${plusMark(142, 120)}
      ${plusMark(74, 156)}${plusMark(108, 156)}${plusMark(142, 156)}
      ${seg(168, 32, 168, 172, C_MUTED, 1.3, '4,3')}
      <rect x="124" y="58" width="88" height="88" fill="none" stroke="${C_BLUE}" stroke-width="2.2"/>
      ${arrow(212, 102, 254, 102, C_TEXT, 1.7)}
      ${txt(264, 106, 'v', 12.5, C_TEXT, '700', 'start', true)}
      ${txt(186, 48, 'L', 12, C_BLUE)}`,
      360,
      188
    ),
  },
  108: {
    imageName: 'emi_q108_three_inductors_ladder.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(56, 100, 82, 100)}${indH(110, 100, 56, 4, C_BLUE)}
      ${seg(138, 100, 152, 100)}${indH(180, 100, 56, 4, C_BLUE)}
      ${seg(208, 100, 222, 100)}${indH(250, 100, 56, 4, C_BLUE)}
      ${seg(278, 100, 304, 100)}
      ${wire('70,100 70,56 215,56 215,100')}
      ${wire('145,100 145,144 290,144 290,100')}
      ${dot(56, 100)}${dot(70, 100)}${dot(145, 100)}${dot(215, 100)}${dot(290, 100)}${dot(304, 100)}
      ${txt(44, 104, 'A', 12.5)}${txt(316, 104, 'D', 12.5)}
      ${txt(110, 80, '3 H', 11.5, C_BLUE)}${txt(180, 80, '3 H', 11.5, C_BLUE)}${txt(250, 80, '3 H', 11.5, C_BLUE)}`,
      360,
      184
    ),
  },
  110: {
    imageName: 'emi_q110_l1_series_l2_l3_parallel.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(58, 96, 86, 96)}${indH(114, 96, 56, 4, C_BLUE)}${seg(142, 96, 174, 96)}
      ${wire('174,96 174,62 200,62')}${indH(228, 62, 56, 4, C_BLUE)}${wire('256,62 282,62 282,96')}
      ${wire('174,96 174,130 200,130')}${indH(228, 130, 56, 4, C_BLUE)}${wire('256,130 282,130 282,96')}
      ${seg(282, 96, 308, 96)}
      ${dot(58, 96)}${dot(174, 96)}${dot(282, 96)}${dot(308, 96)}
      ${txt(114, 76, 'L₁', 12.5, C_BLUE)}
      ${txt(228, 42, 'L₂', 12.5, C_BLUE)}
      ${txt(228, 154, 'L₃', 12.5, C_BLUE)}`,
      360,
      182
    ),
  },
  114: {
    imageName: 'emi_q114_bent_wire_abcde.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(58, 36, 7, 5, 40, 32)}
      ${wire('64,134 114,134 148,70 182,134 232,134', C_BLUE, 2.6)}
      ${dot(64, 134, 3, C_BLUE)}${dot(114, 134, 3, C_BLUE)}${dot(148, 70, 3, C_BLUE)}${dot(182, 134, 3, C_BLUE)}${dot(232, 134, 3, C_BLUE)}
      ${arrow(232, 134, 272, 134, C_TEXT, 1.7)}
      ${txt(64, 152, 'A', 11.5)}${txt(114, 152, 'B', 11.5)}${txt(148, 58, 'C (90°)', 11)}${txt(182, 152, 'D', 11.5)}${txt(232, 152, 'E', 11.5)}
      ${txt(280, 138, 'v', 12, C_TEXT, '700', 'start', true)}
      ${txt(292, 54, 'B = 1/√2 T', 11, C_MUTED)}`,
      360,
      184
    ),
  },
  115: {
    imageName: 'emi_q115_v_shaped_rails.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(72, 34, 7, 5, 36, 30)}
      ${wire('108,34 180,156 252,34', C_WIRE, 2)}
      ${seg(114, 80, 246, 80, C_BLUE, 3.2)}
      ${arrow(180, 80, 180, 44, C_TEXT, 1.7)}
      ${txt(256, 84, 'M', 12, C_BLUE, '700', 'start')}
      ${txt(190, 52, 'v', 12, C_TEXT, '700', 'start', true)}
      ${txt(312, 56, 'B (inward)', 11, C_MUTED)}`,
      360,
      180
    ),
  },
  116: {
    imageName: 'emi_q116_lr_variable_resistor.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('92,102 92,52 152,52')}${indH(180, 52, 56, 4, C_BLUE)}${wire('208,52 268,52 268,152 204,152')}
      ${wire('92,106 92,152 156,152')}${resH(180, 152, 48, C_BLUE)}
      ${batV(92, 104, true)}
      ${arrow(196, 134, 166, 168, C_TEXT, 1.5)}
      ${txt(180, 32, '3 H', 12, C_BLUE)}
      ${txt(74, 108, '12 V', 12, C_TEXT, '600', 'end')}
      ${txt(180, 180, 'R = 12 Ω', 12, C_BLUE)}`,
      360,
      196
    ),
  },
  117: {
    imageName: 'emi_q117_pulling_loop_pqrs.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(182, 44, 4, 4, 34, 32)}
      ${seg(168, 32, 168, 162, C_MUTED, 1.3, '4,3')}
      <rect x="132" y="58" width="84" height="84" fill="none" stroke="${C_BLUE}" stroke-width="2.2"/>
      ${arrow(132, 100, 94, 100, C_TEXT, 1.7)}
      ${txt(124, 52, 'P', 11.5, C_BLUE)}${txt(224, 52, 'Q', 11.5, C_BLUE)}
      ${txt(224, 152, 'R', 11.5, C_BLUE)}${txt(124, 152, 'S', 11.5, C_BLUE)}
      ${txt(84, 104, 'v', 12, C_TEXT, '700', 'end', true)}
      ${txt(302, 54, 'B = 0.5 T', 11, C_MUTED)}`,
      360,
      180
    ),
  },
  131: {
    imageName: 'emi_q131_moving_cube_3d.svg',
    image: svgDataUri(
      `${DEFS}
      <rect x="148" y="68" width="64" height="64" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.8"/>
      <polygon points="148,68 172,48 236,48 212,68" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.6"/>
      <polygon points="212,68 236,48 236,112 212,132" fill="#bfdbfe" stroke="${C_BLUE}" stroke-width="1.6"/>
      ${arrow(180, 100, 180, 22, C_TEXT, 1.7)}
      ${arrow(180, 100, 280, 100, C_WIRE, 1.5)}
      ${arrow(180, 100, 104, 162, C_TEXT, 1.7)}
      ${txt(192, 26, 'Y (v⃗)', 12, C_TEXT, '600', 'start')}
      ${txt(290, 104, 'X', 12, C_WIRE)}
      ${txt(96, 174, 'Z (B⃗)', 12, C_TEXT)}
      ${txt(250, 86, '15 cm', 11, C_BLUE, '600', 'start')}`,
      360,
      192
    ),
  },
  132: {
    imageName: 'emi_q132_bt_linear_graph.svg',
    image: svgDataUri(
      `${DEFS}
      ${arrow(64, 154, 304, 154, C_WIRE, 1.6)}
      ${arrow(64, 154, 64, 24, C_WIRE, 1.6)}
      ${seg(64, 154, 264, 42, C_BLUE, 2.3)}
      ${seg(144, 109, 144, 154, C_MUTED, 1, '3,3')}${seg(64, 109, 144, 109, C_MUTED, 1, '3,3')}
      ${seg(224, 64, 224, 154, C_MUTED, 1, '3,3')}${seg(64, 64, 224, 64, C_MUTED, 1, '3,3')}
      ${txt(52, 113, '4', 11, C_TEXT, '600', 'end')}${txt(52, 68, '8', 11, C_TEXT, '600', 'end')}
      ${txt(144, 170, '2', 11, C_TEXT)}${txt(224, 170, '4', 11, C_TEXT)}${txt(264, 170, '5', 11, C_MUTED)}
      ${txt(52, 158, '0', 11, C_MUTED, '600', 'end')}
      ${txt(64, 18, 'B (mT)', 11.5, C_TEXT)}${txt(314, 158, 't (s)', 11.5, C_WIRE)}`,
      360,
      188
    ),
  },
  134: {
    imageName: 'emi_q134_rod_xy_circuit.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(64, 42, 7, 4, 38, 32)}
      ${wire('286,54 96,54 96,78')}${resV(96, 100, 44, C_BLUE)}${wire('96,122 96,146 286,146')}
      ${seg(212, 44, 212, 156, C_BLUE, 3.2)}
      ${arrow(212, 100, 254, 100, C_TEXT, 1.7)}
      ${txt(74, 104, '5 Ω', 12, C_BLUE)}
      ${txt(212, 36, 'X', 12, C_BLUE)}${txt(212, 170, 'Y', 12, C_BLUE)}
      ${txt(262, 104, 'v = 4 m/s', 11.5, C_TEXT, '600', 'start')}
      ${txt(316, 54, 'B = 0.15 T', 11, C_MUTED)}`,
      360,
      186
    ),
  },
  136: {
    imageName: 'emi_q136_branch_vab.svg',
    image: svgDataUri(
      `${DEFS}
      ${wire('278,56 238,56')}${resH(214, 56, 48, C_BLUE)}${wire('190,56 154,56')}${indH(126, 56, 56, 4, C_BLUE)}
      ${wire('98,56 70,56 70,136 168,136')}${batH(172, 136, false)}${wire('176,136 278,136')}
      ${dot(278, 56, 3, C_TEXT)}${dot(278, 136, 3, C_TEXT)}
      ${arrow(244, 56, 266, 56, C_TEXT, 1.5)}
      ${txt(290, 60, 'A', 12.5, C_TEXT)}${txt(290, 140, 'B', 12.5, C_TEXT)}
      ${txt(126, 34, 'L = 6 H', 11.5, C_BLUE)}${txt(214, 34, 'R = 12 Ω', 11.5, C_BLUE)}
      ${txt(254, 44, 'I = 2 A', 11, C_TEXT)}
      ${txt(172, 164, 'E = 12 V', 11.5, C_TEXT)}`,
      360,
      184
    ),
  },
  138: {
    imageName: 'emi_q138_two_loop_switch_lr.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(66, 48, 110, 48)}${swH(123, 48, true)}${seg(136, 48, 210, 48)}${indH(238, 48, 56, 4, C_BLUE)}${seg(266, 48, 298, 48)}
      ${seg(66, 48, 66, 76)}${resV(66, 98, 44, C_BLUE)}${seg(66, 120, 66, 152)}
      ${seg(180, 48, 180, 76)}${resV(180, 98, 44, C_BLUE)}${seg(180, 120, 180, 152)}
      ${seg(298, 48, 298, 76)}${resV(298, 98, 44, C_BLUE)}${seg(298, 120, 298, 152)}
      ${seg(66, 152, 118, 152)}${batH(122, 152, true)}${seg(126, 152, 214, 152)}${resH(238, 152, 48, C_BLUE)}${seg(262, 152, 298, 152)}
      ${dot(180, 48)}${dot(180, 152)}
      ${txt(48, 102, '2 Ω', 11.5, C_BLUE)}${txt(162, 102, '4 Ω', 11.5, C_BLUE)}${txt(318, 102, '2 Ω', 11.5, C_BLUE)}
      ${txt(123, 32, 'S', 11.5, C_TEXT)}${txt(238, 28, '2 H', 11.5, C_BLUE)}
      ${txt(122, 176, '6 V', 11.5, C_TEXT)}${txt(238, 176, '2 Ω', 11.5, C_BLUE)}`,
      360,
      194
    ),
  },
  147: {
    imageName: 'emi_q147_loop_flux_resistor.svg',
    image: svgDataUri(
      `${DEFS}
      ${crossGrid(92, 68, 6, 3, 36, 26)}
      ${wire('84,48 156,48')}${resH(180, 48, 48, C_BLUE)}${wire('204,48 276,48 276,144 84,144 84,48')}
      ${txt(180, 30, 'R = 2 Ω', 12, C_BLUE)}
      ${txt(180, 166, 'φ_B(t) = 10t² + 20t (mWb)', 11.5, C_MUTED)}`,
      360,
      184
    ),
  },
  150: {
    imageName: 'emi_q150_branch_vp_vq.svg',
    image: svgDataUri(
      `${DEFS}
      ${seg(42, 98, 86, 98)}${indH(114, 98, 56, 4, C_BLUE)}${seg(142, 98, 180, 98)}${batH(184, 98, true)}${seg(188, 98, 224, 98)}${resH(248, 98, 48, C_BLUE)}${seg(272, 98, 318, 98)}
      ${dot(42, 98, 3, C_TEXT)}${dot(318, 98, 3, C_TEXT)}
      ${arrow(310, 82, 278, 82, C_TEXT, 1.5)}
      ${txt(30, 102, 'P', 12.5, C_TEXT)}${txt(330, 102, 'Q', 12.5, C_TEXT)}
      ${txt(114, 74, '50 mH', 11.5, C_BLUE)}
      ${txt(184, 74, '30 V', 11.5, C_TEXT)}
      ${txt(248, 126, '2 Ω', 11.5, C_BLUE)}
      ${txt(294, 74, 'I = 1 A', 11.5, C_TEXT)}`,
      360,
      160
    ),
  },
};
