export function svgUri(body: string, width = 360, height = 220): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="background:#ffffff;font-family:Inter,Arial,sans-serif">${body}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CE_DEFS = `
<defs>
  <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
  </marker>
  <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
  </marker>
</defs>`;

// Horizontal resistor centered at (cx, y), total span 48px (wire stubs included or exact endpoints)
export function resH(x1: number, x2: number, y: number, label = '', labelY = -12, color = '#2563eb'): string {
  const mx = (x1 + x2) / 2;
  const rx1 = mx - 18;
  const rx2 = mx + 18;
  const pts = `${rx1},${y} ${rx1 + 3},${y - 6} ${rx1 + 9},${y + 6} ${rx1 + 15},${y - 6} ${rx1 + 21},${y + 6} ${rx1 + 27},${y - 6} ${rx1 + 33},${y + 6} ${rx2},${y}`;
  return `<line x1="${x1}" y1="${y}" x2="${rx1}" y2="${y}" stroke="${color}" stroke-width="1.8"/>
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="${rx2}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="1.8"/>
    ${label ? `<text x="${mx}" y="${y + labelY}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e3a8a">${label}</text>` : ''}`;
}

// Vertical resistor between (x, y1) and (x, y2)
export function resV(x: number, y1: number, y2: number, label = '', dx = 14, color = '#2563eb'): string {
  const my = (y1 + y2) / 2;
  const ry1 = my - 18;
  const ry2 = my + 18;
  const pts = `${x},${ry1} ${x - 6},${ry1 + 3} ${x + 6},${ry1 + 9} ${x - 6},${ry1 + 15} ${x + 6},${ry1 + 21} ${x - 6},${ry1 + 27} ${x + 6},${ry1 + 33} ${x},${ry2}`;
  const anchor = dx >= 0 ? 'start' : 'end';
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${ry1}" stroke="${color}" stroke-width="1.8"/>
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="${x}" y1="${ry2}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="1.8"/>
    ${label ? `<text x="${x + dx}" y="${my + 4}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="#1e3a8a">${label}</text>` : ''}`;
}

// Angled resistor between (x1,y1) and (x2,y2)
export function resA(x1: number, y1: number, x2: number, y2: number, label = '', ldx = 0, ldy = -10, color = '#2563eb'): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const half = 17;
  const sx = mx - ux * half;
  const sy = my - uy * half;
  const ex = mx + ux * half;
  const ey = my + uy * half;
  const steps = [3, 9, 15, 21, 27, 31];
  const amp = 5.5;
  let pts = `${sx.toFixed(1)},${sy.toFixed(1)}`;
  steps.forEach((d, i) => {
    const sign = i % 2 === 0 ? 1 : -1;
    const px = sx + ux * d + nx * amp * sign;
    const py = sy + uy * d + ny * amp * sign;
    pts += ` ${px.toFixed(1)},${py.toFixed(1)}`;
  });
  pts += ` ${ex.toFixed(1)},${ey.toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${color}" stroke-width="1.8"/>
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"/>
    ${label ? `<text x="${mx + ldx}" y="${my + ldy}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e3a8a">${label}</text>` : ''}`;
}

// Horizontal battery from x1 to x2; posLeft=true => long plate at mx-3, short thick at mx+3
export function cellH(x1: number, x2: number, y: number, label = '', posLeft = true, labelY = 24, color = '#2563eb'): string {
  const mx = (x1 + x2) / 2;
  const p1 = posLeft ? 13 : 7;
  const p2 = posLeft ? 7 : 13;
  const w1 = posLeft ? 1.8 : 3;
  const w2 = posLeft ? 3 : 1.8;
  return `<line x1="${x1}" y1="${y}" x2="${mx - 4}" y2="${y}" stroke="${color}" stroke-width="1.8"/>
    <line x1="${mx - 4}" y1="${y - p1}" x2="${mx - 4}" y2="${y + p1}" stroke="${color}" stroke-width="${w1}"/>
    <line x1="${mx + 4}" y1="${y - p2}" x2="${mx + 4}" y2="${y + p2}" stroke="${color}" stroke-width="${w2}"/>
    <line x1="${mx + 4}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="1.8"/>
    ${label ? `<text x="${mx}" y="${y + labelY}" text-anchor="middle" font-size="12" font-weight="600" fill="#1e3a8a">${label}</text>` : ''}`;
}

// Vertical battery from y1 to y2; posTop=true => long plate at my-3, short thick at my+3
export function cellV(x: number, y1: number, y2: number, label = '', posTop = true, dx = 14, color = '#2563eb'): string {
  const my = (y1 + y2) / 2;
  const p1 = posTop ? 13 : 7;
  const p2 = posTop ? 7 : 13;
  const w1 = posTop ? 1.8 : 3;
  const w2 = posTop ? 3 : 1.8;
  const anchor = dx >= 0 ? 'start' : 'end';
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${my - 4}" stroke="${color}" stroke-width="1.8"/>
    <line x1="${x - p1}" y1="${my - 4}" x2="${x + p1}" y2="${my - 4}" stroke="${color}" stroke-width="${w1}"/>
    <line x1="${x - p2}" y1="${my + 4}" x2="${x + p2}" y2="${my + 4}" stroke="${color}" stroke-width="${w2}"/>
    <line x1="${x}" y1="${my + 4}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="1.8"/>
    ${label ? `<text x="${x + dx}" y="${my + 4}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="#1e3a8a">${label}</text>` : ''}`;
}

export function meter(cx: number, cy: number, sym: string, r = 13, color = '#2563eb'): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${color}" stroke-width="1.8"/>
    <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">${sym}</text>`;
}

export function wire(x1: number, y1: number, x2: number, y2: number, color = '#2563eb'): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8"/>`;
}

export function dot(x: number, y: number, r = 3.2, color = '#1d4ed8'): string {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
}

export function txt(x: number, y: number, s: string, size = 12, anchor = 'middle', color = '#0f172a'): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="600" fill="${color}">${s}</text>`;
}

export const CE_DIAGRAMS_PART1: Record<number, { image: string; imageName: string }> = {
  3: {
    imageName: 'Q3 Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resH(165, 235, 44, '6Ω', -10)}
      ${cellH(235, 305, 44, '3V', true, -16)}
      ${wire(165, 44, 165, 108)}
      ${wire(305, 44, 305, 178)}
      ${resH(48, 165, 108, '3Ω', -10)}
      ${resH(165, 305, 108, '4Ω', 18)}
      ${wire(48, 108, 48, 178)}
      ${cellH(48, 305, 178, '2V', true, 22)}`,
      350,
      215
    ),
  },
  5: {
    imageName: 'Q5 Bridge Network',
    image: svgUri(
      `${CE_DEFS}
      ${dot(45, 52)}${txt(45, 40, 'A', 14)}
      ${resH(45, 175, 52, '6Ω', -10)}
      ${resH(175, 305, 52, '3Ω', -10)}
      ${resV(175, 52, 162, '3Ω', 14)}
      ${wire(45, 52, 45, 162)}
      ${wire(305, 52, 305, 162)}
      ${resH(45, 175, 162, '3Ω', 20)}
      ${resH(175, 305, 162, '6Ω', 20)}
      ${dot(305, 162)}${txt(322, 166, 'B', 14)}`,
      360,
      200
    ),
  },
  8: {
    imageName: 'Q8 Bridge Heat',
    image: svgUri(
      `${CE_DEFS}
      ${dot(55, 72)}${txt(42, 76, 'A', 14)}
      ${resH(55, 175, 42, '1 Ω', -10)}
      ${resH(175, 295, 42, '2 Ω', -10)}
      ${resV(175, 42, 112, '1 Ω', 14)}
      ${resH(55, 175, 112, '2 Ω', 18)}
      ${resH(175, 295, 112, '4 Ω', 18)}
      ${wire(55, 42, 55, 112)}${wire(295, 42, 295, 112)}
      ${dot(295, 72)}${txt(312, 76, 'B', 14)}
      ${wire(55, 72, 28, 72)}${wire(28, 72, 28, 170)}${wire(295, 72, 325, 72)}${wire(325, 72, 325, 170)}
      ${cellH(28, 325, 170, '9 V (r = 1Ω)', true, 24)}`,
      360,
      210
    ),
  },
  10: {
    imageName: 'Q10 Ammeter Shunt',
    image: svgUri(
      `${CE_DEFS}
      ${resH(40, 175, 54, '150.4Ω', -12)}
      ${wire(175, 54, 295, 54)}${meter(240, 54, 'A', 13)}
      ${wire(175, 54, 175, 116)}${wire(295, 54, 295, 116)}
      ${resH(175, 295, 116, '10Ω', 20)}
      ${wire(40, 54, 40, 172)}${wire(295, 116, 295, 172)}
      ${cellH(40, 295, 172, '20V', true, 24)}`,
      340,
      212
    ),
  },
  11: {
    imageName: 'Q11 Balanced Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${resH(65, 175, 42, '10 Ω', -10)}
      ${resH(175, 285, 42, '20 Ω', -10)}
      ${dot(175, 42)}${txt(175, 26, 'A', 13)}
      ${resV(175, 42, 126, '30 Ω', 14)}
      ${dot(175, 126)}${txt(175, 144, 'B', 13)}
      ${resH(65, 175, 126, 'R', 18)}
      ${resH(175, 285, 126, '40 Ω', 18)}
      ${wire(65, 42, 65, 126)}${wire(285, 42, 285, 126)}
      ${wire(22, 84, 65, 84)}${wire(285, 84, 328, 84)}
      ${txt(42, 74, 'I →', 12, 'middle', '#1d4ed8')}${txt(308, 74, 'I →', 12, 'middle', '#1d4ed8')}
      ${wire(65, 126, 65, 180)}${wire(285, 126, 285, 180)}
      ${cellH(65, 200, 180, '40 V', true, 22)}
      ${wire(200, 180, 222, 180)}${wire(242, 180, 285, 180)}
      <circle cx="232" cy="180" r="10" fill="none" stroke="#2563eb" stroke-width="1.5"/><circle cx="232" cy="180" r="2.5" fill="#2563eb"/>
      ${txt(232, 204, 'K', 12, 'middle', '#1d4ed8')}`,
      350,
      215
    ),
  },
  13: {
    imageName: 'Q13 RC DC Steady State',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(32, 48, 170, '2 V', true, -10)}
      ${wire(32, 48, 76, 48)}
      ${resV(76, 48, 170, '4 Ω', 10)}
      ${resH(76, 152, 48, '2 Ω', -10)}
      ${resA(152, 48, 120, 170, '3 Ω', -14, 0)}
      ${resA(152, 48, 186, 170, '6 Ω', 14, 0)}
      ${resH(152, 224, 48, '2.5 Ω', -10)}
      ${wire(224, 48, 240, 48)}
      <line x1="240" y1="36" x2="240" y2="60" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="248" y1="36" x2="248" y2="60" stroke="#2563eb" stroke-width="2.2"/>
      ${txt(244, 28, '1 μF', 11, 'middle', '#1e3a8a')}
      ${wire(248, 48, 266, 48)}
      ${resV(266, 48, 170, '5 Ω', 10)}
      ${resH(266, 336, 48, '1 Ω', -10)}
      ${resA(336, 48, 266, 170, '8 Ω', 14, 4)}
      ${resV(336, 48, 170, '4 Ω', 10)}
      ${wire(32, 170, 336, 170)}`,
      380,
      205
    ),
  },
  14: {
    imageName: 'Q14 Voltmeter Ammeter & V-I Curve',
    image: svgUri(
      `${CE_DEFS}
      ${wire(38, 32, 138, 32)}${meter(88, 32, 'V', 11)}
      ${resH(38, 138, 86, 'R', 16)}
      ${wire(38, 32, 38, 140)}${wire(138, 32, 138, 86)}
      ${wire(138, 86, 155, 86)}${meter(166, 86, 'mA', 11)}
      ${wire(177, 86, 177, 140)}${cellH(38, 177, 140, 'E', true, 18)}
      <line x1="215" y1="175" x2="215" y2="26" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="215" y1="175" x2="352" y2="175" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(206, 34, 'I(mA)', 11, 'end')}${txt(348, 193, 'V(V)', 11)}
      <line x1="215" y1="175" x2="335" y2="55" stroke="#2563eb" stroke-width="2"/>
      <line x1="275" y1="175" x2="275" y2="115" stroke="#64748b" stroke-dasharray="3 3"/>
      <line x1="215" y1="115" x2="275" y2="115" stroke="#64748b" stroke-dasharray="3 3"/>
      <line x1="335" y1="175" x2="335" y2="55" stroke="#64748b" stroke-dasharray="3 3"/>
      <line x1="215" y1="55" x2="335" y2="55" stroke="#64748b" stroke-dasharray="3 3"/>
      ${txt(275, 191, '4', 11)}${txt(335, 191, '8', 11)}
      ${txt(207, 119, '2', 11, 'end')}${txt(207, 59, '4', 11, 'end')}`,
      375,
      205
    ),
  },
  16: {
    imageName: 'Q16 Diamond Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resA(45, 108, 155, 32, '4 Ω', -14, -6)}
      ${resA(155, 32, 235, 108, '2 Ω', 14, -6)}
      ${resA(45, 108, 155, 184, '4 Ω', -14, 16)}
      ${resA(155, 184, 235, 108, '2 Ω', 14, 16)}
      ${cellH(45, 145, 108, '10 V', true, -16)}
      ${resH(145, 235, 108, '1 Ω', 18)}
      ${wire(155, 32, 315, 78)}${wire(155, 184, 315, 138)}
      ${cellV(315, 78, 138, '5 V', true, 12)}
      ${dot(45, 108)}${txt(30, 112, 'A', 13)}
      ${dot(155, 32)}${txt(155, 20, 'B', 13)}
      ${dot(235, 108)}${txt(250, 112, 'C', 13)}
      ${dot(155, 184)}${txt(155, 202, 'D', 13)}
      ${txt(325, 72, 'E', 13)}`,
      360,
      212
    ),
  },
  17: {
    imageName: 'Q17 Heater Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resH(32, 132, 48, '10 Ω', -10)}
      ${wire(132, 48, 170, 48)}
      <rect x="170" y="34" width="76" height="28" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8" rx="3"/>
      ${txt(208, 52, 'heater', 12, 'middle', '#1e3a8a')}
      ${wire(246, 48, 320, 48)}
      ${wire(132, 48, 132, 110)}
      ${resH(132, 286, 110, 'R', 18)}
      ${wire(286, 48, 286, 110)}
      ${wire(32, 48, 32, 172)}${wire(320, 48, 320, 172)}
      ${cellH(32, 320, 172, '100 V', true, 24)}
      ${txt(132, 36, 'B', 12)}${txt(286, 36, 'C', 12)}`,
      355,
      210
    ),
  },
  19: {
    imageName: 'Q19 Ammeter Shunt',
    image: svgUri(
      `${CE_DEFS}
      ${resH(48, 300, 46, '140.4 Ω', -12)}
      ${wire(48, 46, 48, 166)}${wire(300, 46, 300, 166)}
      ${cellH(48, 170, 166, '24 V', true, 22)}
      ${wire(170, 166, 300, 166)}${meter(230, 166, 'A', 15)}`,
      350,
      205
    ),
  },
  22: {
    imageName: 'Q22 Half-Deflection Graph',
    image: svgUri(
      `${CE_DEFS}
      <line x1="66" y1="176" x2="66" y2="20" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="66" y1="176" x2="325" y2="176" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(36, 48, '1/θ', 13, 'middle', '#1e3a8a')}${txt(36, 64, '(div⁻¹)', 11, 'middle', '#1e3a8a')}
      ${txt(305, 198, 'R (Ω)', 13, 'middle', '#1e3a8a')}
      <line x1="66" y1="146" x2="292" y2="38" stroke="#2563eb" stroke-width="2"/>
      ${[138, 194, 250].map((x, i) => `<line x1="${x}" y1="176" x2="${x}" y2="${112 - i * 28}" stroke="#94a3b8" stroke-dasharray="3 3"/>`).join('')}
      ${[112, 84, 56].map((y, i) => `<line x1="66" y1="${y}" x2="${138 + i * 56}" y2="${y}" stroke="#94a3b8" stroke-dasharray="3 3"/>`).join('')}
      ${txt(54, 150, '1/2', 11, 'end')}${txt(54, 116, '1', 11, 'end')}${txt(54, 88, '3/2', 11, 'end')}${txt(54, 60, '2', 11, 'end')}
      ${txt(138, 192, '2', 11)}${txt(194, 192, '4', 11)}${txt(250, 192, '6', 11)}`,
      350,
      212
    ),
  },
  24: {
    imageName: 'Q24 Resistor Cube',
    image: svgUri(
      `${CE_DEFS}
      <!-- Back face a-b-g-h and front face e-d-c-f -->
      <rect x="65" y="75" width="125" height="105" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="130" y="38" width="125" height="105" fill="none" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="65" y1="75" x2="130" y2="38" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="190" y1="75" x2="255" y2="38" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="65" y1="180" x2="130" y2="143" stroke="#2563eb" stroke-width="1.6"/>
      <line x1="190" y1="180" x2="255" y2="143" stroke="#2563eb" stroke-width="1.6"/>
      <!-- Battery 6V across a (65,75) and c (255,38) -->
      ${wire(65, 75, 65, 16)}${wire(255, 38, 255, 16)}${cellH(65, 255, 16, '6 V', true, 16)}
      ${txt(54, 80, 'a', 12)}${txt(130, 30, 'b', 12)}${txt(264, 42, 'c', 12)}${txt(198, 82, 'd', 12)}
      ${txt(120, 146, 'e', 12)}${txt(264, 148, 'f', 12)}${txt(196, 192, 'g', 12)}${txt(54, 192, 'h', 12)}`,
      320,
      208
    ),
  },
  26: {
    imageName: 'Q26 Bridge with Battery',
    image: svgUri(
      `${CE_DEFS}
      ${resH(65, 255, 30, '2 Ω', -10)}
      ${resA(65, 30, 160, 128, '2 Ω', -18, 4)}
      ${resA(160, 30, 255, 128, '2 Ω', 18, 4)}
      ${wire(65, 30, 65, 128)}${wire(255, 30, 255, 128)}
      ${resA(65, 128, 160, 30, '2 Ω', -18, -2)}
      ${resA(160, 128, 255, 30, '2 Ω', 18, -2)}
      ${resH(65, 255, 128, '2 Ω', 18)}
      ${wire(65, 128, 65, 178)}${wire(255, 128, 255, 178)}
      ${cellH(65, 160, 178, '2 V', true, 22)}${resH(160, 255, 178, '2/3 Ω', 22)}`,
      320,
      215
    ),
  },
  27: {
    imageName: 'Q27 Ladder Network',
    image: svgUri(
      `${CE_DEFS}
      ${resV(34, 44, 152, 'R₁=6Ω', 12)}
      ${resH(34, 126, 44, 'R₂=2Ω', -10)}
      ${resV(126, 44, 152, 'R₃=2Ω', 12)}
      ${resH(126, 214, 44, 'R₄=2Ω', -10)}
      ${resV(214, 44, 152, 'R₅=3Ω', 12)}
      ${wire(214, 44, 286, 44)}${resV(286, 44, 152, 'R₆=3Ω', 12)}
      ${wire(286, 44, 336, 44)}${wire(34, 152, 336, 152)}
      ${dot(336, 44)}${txt(348, 48, 'A', 13)}
      ${dot(336, 152)}${txt(348, 156, 'B', 13)}`,
      370,
      180
    ),
  },
  29: {
    imageName: 'Q29 Cells in Opposition',
    image: svgUri(
      `${CE_DEFS}
      ${dot(45, 105)}${txt(45, 92, 'A', 14)}
      ${cellH(45, 175, 105, 'E₁ (8V, 2Ω)', true, 24)}
      ${dot(175, 105)}${txt(175, 92, 'B', 14)}
      ${cellH(175, 315, 105, 'E₂ (2V, 4Ω)', false, 24)}
      ${dot(315, 105)}${txt(315, 92, 'C', 14)}
      ${wire(45, 105, 45, 165)}${wire(315, 105, 315, 165)}${wire(45, 165, 315, 165)}`,
      360,
      190
    ),
  },
  30: {
    imageName: 'Q30 Parallel Current Divider',
    image: svgUri(
      `${CE_DEFS}
      ${wire(24, 104, 65, 104)}
      ${wire(65, 40, 65, 168)}${wire(265, 40, 265, 168)}
      ${resH(65, 265, 40, 'R₁', -12)}
      ${resH(65, 265, 104, '20 Ω', -12)}
      ${resH(65, 265, 168, '15 Ω', -12)}
      ${wire(265, 104, 336, 104)}${meter(298, 104, 'A', 13)}`,
      360,
      200
    ),
  },
  31: {
    imageName: 'Q31 Wheatstone 4-Resistors',
    image: svgUri(
      `${CE_DEFS}
      ${resA(75, 92, 170, 32, '2 Ω', -18, -6)}
      ${resA(170, 32, 265, 92, '4 Ω', 18, -6)}
      ${resA(75, 92, 170, 152, '4 Ω', -18, 16)}
      ${resA(170, 152, 265, 92, '2 Ω', 18, 16)}
      ${dot(170, 32)}${txt(170, 18, 'A', 13)}
      ${dot(170, 152)}${txt(170, 170, 'B', 13)}
      ${wire(75, 92, 48, 92)}${wire(48, 92, 48, 190)}${wire(265, 92, 292, 92)}${wire(292, 92, 292, 190)}
      ${cellH(48, 292, 190, '9 V', true, 22)}`,
      340,
      222
    ),
  },
  36: {
    imageName: 'Q36 Two Cells Network',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(55, 175, 38, '4 V, r₁=0.5Ω', false, 20)}
      ${cellH(175, 295, 38, '8 V, r₂=1Ω', false, 20)}
      ${wire(55, 38, 55, 164)}${resH(55, 175, 164, '4.5 Ω', 20)}
      ${wire(175, 114, 175, 186)}${wire(295, 38, 295, 186)}
      ${resH(175, 295, 114, '3 Ω', -10)}
      ${resH(175, 295, 186, '6 Ω', 20)}`,
      350,
      218
    ),
  },
  41: {
    imageName: 'Q41 Non-Ideal Voltmeter',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(48, 302, 38, '3 V', true, -14)}
      ${wire(48, 38, 48, 174)}${resH(48, 195, 174, '2 Ω', 20)}
      ${resV(195, 38, 174, '5 Ω', 14)}
      ${wire(195, 38, 302, 38)}${wire(302, 38, 302, 174)}${wire(195, 174, 302, 174)}
      ${meter(302, 106, 'V', 14)}`,
      355,
      210
    ),
  },
  43: {
    imageName: 'Q43 Two-Loop Network',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(45, 200, 38, '10 V', true, -14)}
      ${cellH(200, 315, 38, '20 V', true, -14)}
      ${wire(45, 38, 45, 182)}${wire(200, 38, 200, 116)}
      ${wire(45, 116, 75, 116)}${wire(75, 92, 75, 140)}${wire(165, 92, 165, 140)}${wire(165, 116, 200, 116)}
      ${resH(75, 165, 92, '10 Ω', -10)}${resH(75, 165, 140, '10 Ω', -10)}
      ${txt(178, 95, '← I₁', 11, 'start', '#1d4ed8')}${txt(178, 144, '← I₂', 11, 'start', '#1d4ed8')}
      ${wire(315, 38, 315, 182)}
      ${resH(45, 315, 182, '10 Ω', 20)}
      ${txt(78, 175, 'I₃ →', 11, 'middle', '#1d4ed8')}`,
      360,
      215
    ),
  },
  45: {
    imageName: 'Q45 Balanced Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${wire(42, 92, 165, 32)}
      ${resA(48, 86, 160, 26, '6 Ω', -10, -8)}
      ${resA(58, 98, 165, 38, '3 Ω', 10, 14)}
      ${resA(165, 26, 282, 86, 'x Ω', 10, -8)}
      ${resA(165, 38, 274, 98, '1 Ω', -10, 14)}
      ${resA(42, 92, 165, 152, '1 Ω & 2 Ω', -20, 16)}
      ${resA(165, 152, 285, 92, 'x Ω', 14, 14)}
      ${dot(165, 32)}${txt(165, 18, 'B', 13)}
      ${dot(165, 152)}${txt(165, 170, 'D', 13)}
      ${wire(42, 92, 42, 192)}${wire(285, 92, 285, 192)}${cellH(42, 285, 192, '', true)}`,
      335,
      212
    ),
  },
  46: {
    imageName: 'Q46 Multi-Loop Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resH(55, 165, 34, '2 Ω', -10)}${wire(165, 34, 275, 34)}
      ${txt(148, 26, 'I₃ →', 12, 'middle', '#1d4ed8')}
      ${resV(165, 34, 108, '1 Ω', 12)}${resV(165, 108, 182, '1 Ω', 12)}
      ${resH(55, 165, 108, '1Ω, 5V', -12)}${txt(82, 126, '← I₂', 11, 'middle', '#1d4ed8')}
      ${wire(55, 34, 55, 182)}${resH(55, 165, 182, '2 Ω', 18)}${wire(165, 182, 275, 182)}
      ${cellV(275, 34, 182, '2 V', true, 14)}
      ${txt(258, 72, '↑ I₁', 12, 'end', '#1d4ed8')}${txt(258, 150, '↑ I₁', 12, 'end', '#1d4ed8')}`,
      340,
      210
    ),
  },
  49: {
    imageName: 'Q49 Two Parallel Cells',
    image: svgUri(
      `${CE_DEFS}
      ${dot(45, 95)}${txt(32, 100, 'A', 14)}
      ${wire(45, 95, 95, 95)}
      ${wire(95, 95, 130, 52)}${cellH(130, 225, 52, 'Cell 1: 12 V, 3 Ω', true, -14)}${wire(225, 52, 260, 95)}
      ${wire(95, 95, 130, 138)}${cellH(130, 225, 138, 'Cell 2: 6 V, 6 Ω', true, 22)}${wire(225, 138, 260, 95)}
      ${wire(260, 95, 305, 95)}${dot(305, 95)}${txt(320, 100, 'B', 14)}`,
      350,
      180
    ),
  },
  50: {
    imageName: 'Q50 Ladder Network',
    image: svgUri(
      `${CE_DEFS}
      ${dot(34, 48)}${txt(20, 52, 'A', 14)}
      ${resH(34, 128, 48, '3 Ω', -10)}
      ${resV(128, 48, 156, '2 Ω', 12)}
      ${resH(128, 218, 48, '2 Ω', -10)}
      ${resV(218, 48, 156, '2 Ω', 12)}${dot(218, 48)}${dot(218, 156)}
      ${resH(218, 315, 48, '4 Ω', -10)}
      ${wire(315, 48, 315, 156)}
      ${dot(34, 156)}${txt(20, 160, 'B', 14)}
      ${resH(34, 128, 156, '6 Ω', 20)}
      ${wire(128, 156, 218, 156)}
      ${resH(218, 315, 156, '4 Ω', 20)}`,
      350,
      195
    ),
  },
  54: {
    imageName: 'Q54 Three 9Ω Resistors',
    image: svgUri(
      `${CE_DEFS}
      ${wire(42, 48, 60, 48)}
      ${resH(60, 145, 48, '9 Ω', -10)}
      ${resH(145, 230, 48, '9 Ω', -10)}
      ${resH(230, 315, 48, '9 Ω', -10)}
      <!-- Bottom bypass from 42 to 230, top bypass from 145 to 315 -->
      ${wire(42, 48, 42, 100)}${wire(42, 100, 230, 100)}${wire(230, 48, 230, 100)}
      ${wire(145, 48, 145, 16)}${wire(145, 16, 315, 16)}${wire(315, 16, 315, 48)}
      ${wire(42, 100, 42, 158)}${wire(315, 48, 315, 158)}
      ${cellH(42, 315, 158, '6 V', true, 22)}
      ${txt(30, 130, '↑ I', 12, 'middle', '#1d4ed8')}`,
      355,
      198
    ),
  },
  56: {
    imageName: 'Q56 Meter Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(45, 315, 32, '5 V', true, -14)}
      ${wire(45, 32, 45, 156)}${wire(315, 32, 315, 156)}
      ${resH(65, 165, 86, 'R₁', -10)}${resH(185, 295, 86, 'R₂', -10)}
      ${wire(45, 86, 65, 86)}${wire(165, 86, 185, 86)}${wire(295, 86, 315, 86)}
      ${wire(175, 86, 175, 156)}${meter(175, 122, 'G', 12)}
      <line x1="45" y1="156" x2="315" y2="156" stroke="#2563eb" stroke-width="2.6"/>
      ${dot(45, 156)}${txt(45, 174, 'A', 13)}
      ${dot(175, 156)}${txt(175, 174, 'C', 13)}
      ${dot(315, 156)}${txt(315, 174, 'B', 13)}`,
      360,
      195
    ),
  },
  57: {
    imageName: 'Q57 Meter Bridge 30cm',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(45, 315, 32, 'Cell & Key', true, -14)}
      ${wire(45, 32, 45, 152)}${wire(315, 32, 315, 152)}
      ${resH(65, 165, 72, 'S', -10)}${resH(185, 295, 72, 'R', -10)}
      ${wire(45, 72, 65, 72)}${wire(165, 72, 185, 72)}${wire(295, 72, 315, 72)}
      ${wire(175, 72, 175, 122)}${wire(175, 122, 126, 152)}${meter(175, 98, 'G', 11)}
      <line x1="45" y1="152" x2="315" y2="152" stroke="#2563eb" stroke-width="2.6"/>
      ${dot(126, 152)}${txt(126, 170, 'D (30 cm)', 11)}
      ${txt(235, 170, '100 − l = 70 cm', 11)}`,
      360,
      190
    ),
  },
  59: {
    imageName: 'Q59 Meter Bridge P=4Ω',
    image: svgUri(
      `${CE_DEFS}
      ${resH(58, 165, 42, 'P = 4 Ω', -10)}${resH(185, 295, 42, 'Q', -10)}
      ${wire(45, 42, 58, 42)}${wire(165, 42, 185, 42)}${wire(295, 42, 315, 42)}
      ${wire(45, 42, 45, 134)}${wire(315, 42, 315, 134)}
      ${dot(175, 42)}${txt(175, 30, 'B', 12)}
      ${wire(175, 42, 175, 108)}${wire(175, 108, 135, 134)}${meter(175, 78, 'G', 11)}
      <line x1="45" y1="134" x2="315" y2="134" stroke="#2563eb" stroke-width="2.6"/>
      ${txt(32, 138, 'A', 13)}${txt(328, 138, 'C', 13)}${txt(135, 150, 'J (l₁=40cm)', 11)}
      ${wire(45, 134, 45, 182)}${wire(315, 134, 315, 182)}${cellH(45, 315, 182, 'E, K', true, 18)}`,
      360,
      210
    ),
  },
  60: {
    imageName: 'Q60 Millman Parallel Sources',
    image: svgUri(
      `${CE_DEFS}
      ${wire(55, 36, 55, 162)}${wire(250, 36, 250, 148)}
      ${cellH(55, 150, 36, '2 V', true, -14)}${resH(150, 250, 36, '1 kΩ', -10)}
      ${cellH(55, 150, 92, '4 V', true, -14)}${resH(150, 250, 92, '1 kΩ', -10)}
      ${cellH(55, 150, 148, '6 V', true, -14)}${resH(150, 250, 148, '1 kΩ', -10)}
      <!-- Ground at bottom-left -->
      <line x1="38" y1="162" x2="72" y2="162" stroke="#0f172a" stroke-width="2"/>
      <line x1="44" y1="167" x2="66" y2="167" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="50" y1="172" x2="60" y2="172" stroke="#0f172a" stroke-width="1.4"/>
      ${wire(250, 148, 305, 148)}${dot(305, 148)}${txt(322, 152, 'V₀', 14)}`,
      355,
      190
    ),
  },
  62: {
    imageName: 'Q62 Series Resistors & Battery',
    image: svgUri(
      `${CE_DEFS}
      ${resH(50, 175, 56, '500 Ω', -12)}${resH(175, 300, 56, '600 Ω', -12)}
      ${wire(50, 56, 50, 156)}${wire(300, 56, 300, 156)}
      ${cellH(50, 300, 156, '20 V', true, 24)}`,
      350,
      195
    ),
  },
  64: {
    imageName: 'Q64 V-I Graph 45°',
    image: svgUri(
      `${CE_DEFS}
      <line x1="72" y1="172" x2="72" y2="24" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="72" y1="172" x2="310" y2="172" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="72" y1="172" x2="235" y2="45" stroke="#2563eb" stroke-width="2.2"/>
      <path d="M 118 172 A 46 46 0 0 0 108 144" fill="none" stroke="#1e3a8a" stroke-width="1.5"/>
      ${txt(136, 158, '45°', 13, 'middle', '#1e3a8a')}
      ${txt(36, 98, 'Potential (V)', 12, 'middle', '#1e3a8a')}
      ${txt(195, 196, 'I (A)', 13, 'middle', '#1e3a8a')}`,
      340,
      210
    ),
  },
  65: {
    imageName: 'Q65 Bridge Segment',
    image: svgUri(
      `${CE_DEFS}
      ${dot(42, 95)}${txt(28, 99, 'A', 14)}
      ${wire(42, 95, 78, 95)}${wire(78, 48, 78, 146)}${wire(272, 48, 272, 146)}
      ${cellH(78, 175, 48, '15 V', true, -14)}${resH(175, 272, 48, '1 Ω', -10)}
      ${resH(78, 272, 146, '2 Ω', 20)}
      ${wire(272, 95, 308, 95)}${dot(308, 95)}${txt(322, 99, 'B', 14)}`,
      350,
      188
    ),
  },
  66: {
    imageName: 'Q66 Binary Resistor Tree',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(28, 72, 198, '3 V', true, -8)}
      ${txt(16, 96, '↑ I', 11, 'middle', '#1d4ed8')}
      ${resH(28, 92, 72, '1Ω', -8)}
      ${wire(92, 40, 92, 146)}
      <!-- Top half: 1 + ((1+1||1) || (1+1||1)) -->
      ${resH(92, 148, 40, '1Ω', -8)}
      ${wire(148, 20, 148, 62)}
      ${resH(148, 198, 20, '1Ω', -7)}${resH(148, 198, 62, '1Ω', -7)}
      ${wire(198, 10, 198, 30)}${wire(198, 52, 198, 72)}
      ${resH(198, 250, 10, '', 0)}${resH(198, 250, 30, '', 0)}${resH(198, 250, 52, '', 0)}${resH(198, 250, 72, '', 0)}
      <!-- Bottom half -->
      ${resH(92, 148, 146, '1Ω', -8)}
      ${wire(148, 124, 148, 168)}
      ${resH(148, 198, 124, '1Ω', -7)}${resH(148, 198, 168, '1Ω', -7)}
      ${wire(198, 114, 198, 134)}${wire(198, 158, 198, 178)}
      ${resH(198, 250, 114, '', 0)}${resH(198, 250, 134, '', 0)}${resH(198, 250, 158, '', 0)}${resH(198, 250, 178, '', 0)}
      <!-- All 8 right leaves converge to apex (332, 138) and back to 3V negative -->
      ${[10, 30, 52, 72, 114, 134, 158, 178].map(y => wire(250, y, 332, 138)).join('')}
      ${wire(332, 138, 332, 198)}${wire(28, 198, 332, 198)}
      ${txt(224, 96, '(each resistor = 1 Ω)', 11, 'middle', '#475569')}`,
      365,
      215
    ),
  },
  67: {
    imageName: 'Q67 Meter Bridge End Correction',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(45, 315, 28, '5 V, K', true, -10)}
      ${wire(45, 28, 45, 76)}${wire(315, 28, 315, 76)}
      <line x1="45" y1="76" x2="315" y2="76" stroke="#2563eb" stroke-width="2.6"/>
      ${dot(45, 76)}${txt(32, 80, 'A', 13)}
      ${dot(315, 76)}${txt(328, 80, 'B', 13)}
      ${wire(160, 76, 160, 148)}${meter(160, 112, 'G', 12)}
      ${wire(45, 76, 45, 176)}${wire(315, 76, 315, 176)}
      ${resH(45, 160, 176, '15 Ω', 20)}${resH(160, 315, 176, 'R', 20)}
      ${wire(160, 148, 160, 176)}`,
      360,
      210
    ),
  },
  68: {
    imageName: 'Q68 Balanced Bridge Ammeter',
    image: svgUri(
      `${CE_DEFS}
      ${resA(62, 92, 165, 26, 'R', -12, -6)}
      ${resA(165, 26, 268, 92, '4 Ω', 14, -6)}
      ${resA(62, 92, 165, 158, '3 Ω', -14, 14)}
      ${resA(165, 158, 268, 92, '6 Ω', 14, 14)}
      ${resV(165, 26, 158, '10 Ω', 12)}
      ${wire(62, 92, 32, 92)}${wire(32, 92, 32, 195)}
      ${wire(268, 92, 298, 92)}${wire(298, 92, 298, 195)}
      ${wire(32, 195, 165, 195)}${meter(92, 195, 'A', 13)}
      ${cellH(165, 298, 195, '36 V', true, 22)}`,
      335,
      225
    ),
  },
  70: {
    imageName: 'Q70 Minimum Equivalent Resistance',
    image: svgUri(
      `${CE_DEFS}
      ${wire(60, 28, 60, 144)}${wire(142, 28, 142, 144)}
      ${resH(60, 142, 28, 'ma', -8)}${resH(60, 142, 86, 'ma', -8)}${resH(60, 142, 144, 'ma', -8)}
      ${wire(142, 86, 200, 86)}
      ${wire(200, 56, 200, 116)}${wire(295, 56, 295, 116)}
      ${resH(200, 295, 56, 'a/m', -8)}${resH(200, 295, 116, 'a/m', 18)}
      ${wire(60, 86, 36, 86)}${wire(36, 86, 36, 184)}${wire(295, 86, 322, 86)}${wire(322, 86, 322, 184)}
      ${cellH(36, 322, 184, 'V', true, 20)}`,
      355,
      215
    ),
  },
  74: {
    imageName: 'Q74 Cube-Like Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(38, 44, 172, '5 V', true, -10)}
      ${wire(38, 44, 90, 44)}${wire(38, 172, 150, 172)}
      ${resA(90, 44, 150, 108, '5 Ω', 14, -4)}
      ${resA(150, 108, 210, 44, '5 Ω', -14, -4)}
      ${wire(90, 44, 210, 44)}
      ${resV(150, 108, 172, '2.5 Ω', -14)}
      ${wire(210, 44, 275, 108)}${resV(275, 44, 172, '5 Ω', 12)}
      ${wire(210, 44, 275, 44)}${wire(150, 172, 275, 172)}`,
      330,
      200
    ),
  },
  78: {
    imageName: 'Q78 Parallel-Series Loop',
    image: svgUri(
      `${CE_DEFS}
      <!-- Top left 4||4, mid 2, top right 15||10 -->
      ${wire(55, 34, 125, 34)}${wire(55, 68, 125, 68)}${wire(55, 34, 55, 68)}${wire(125, 34, 125, 68)}
      ${resH(55, 125, 34, '4Ω', -7)}${resH(55, 125, 68, '4Ω', 14)}
      ${resH(125, 195, 51, '2Ω', -8)}
      ${wire(195, 34, 275, 34)}${wire(195, 68, 275, 68)}${wire(195, 34, 195, 68)}${wire(275, 34, 275, 68)}
      ${resH(195, 275, 34, '15Ω', -7)}${resH(195, 275, 68, '10Ω', 14)}
      <!-- Bottom 8||8 and 12||12 -->
      ${wire(55, 116, 135, 116)}${wire(55, 150, 135, 150)}${wire(55, 116, 55, 150)}${wire(135, 116, 135, 150)}
      ${resH(55, 135, 116, '8Ω', -7)}${resH(55, 135, 150, '8Ω', 14)}
      ${wire(135, 133, 195, 133)}
      ${wire(195, 116, 275, 116)}${wire(195, 150, 275, 150)}${wire(195, 116, 195, 150)}${wire(275, 116, 275, 150)}
      ${resH(195, 275, 116, '12Ω', -7)}${resH(195, 275, 150, '12Ω', 14)}
      ${wire(25, 92, 55, 51)}${wire(25, 92, 55, 133)}
      ${wire(305, 92, 275, 51)}${wire(305, 92, 275, 133)}
      ${wire(25, 92, 25, 188)}${wire(305, 92, 305, 188)}
      ${cellH(25, 175, 188, '12 V', true, 18)}${resH(175, 305, 188, '1 Ω', 18)}`,
      335,
      215
    ),
  },
  79: {
    imageName: 'Q79 Bridge Switch S',
    image: svgUri(
      `${CE_DEFS}
      ${dot(32, 92)}${txt(20, 96, 'a', 13)}
      ${wire(32, 92, 65, 92)}${wire(65, 42, 65, 142)}
      ${resH(65, 165, 42, 'R', -10)}${resH(165, 275, 42, '2R', -10)}
      ${resH(65, 165, 142, '2R', 18)}${resH(165, 275, 142, 'R', 18)}
      ${wire(275, 42, 275, 142)}${wire(275, 92, 315, 92)}${dot(315, 92)}${txt(328, 96, 'b', 13)}
      ${wire(165, 42, 165, 76)}${dot(165, 76)}${wire(165, 108, 165, 142)}${dot(165, 108)}
      <line x1="165" y1="76" x2="178" y2="105" stroke="#0f172a" stroke-width="2"/>
      ${txt(148, 96, 'S', 13)}`,
      350,
      180
    ),
  },
  81: {
    imageName: 'Q81 V(t) Waveform & Circuit',
    image: svgUri(
      `${CE_DEFS}
      <line x1="36" y1="154" x2="36" y2="24" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="36" y1="154" x2="188" y2="154" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <polyline points="36,154 96,94 128,94 160,38 160,154" fill="none" stroke="#2563eb" stroke-width="2"/>
      ${txt(26, 36, '10', 11, 'end')}${txt(26, 98, '5', 11, 'end')}${txt(26, 158, '0', 11, 'end')}
      ${txt(14, 16, 'V(t)', 11, 'start', '#1e3a8a')}${txt(180, 172, 't(s)', 11)}
      ${txt(66, 170, '1', 10)}${txt(96, 170, '2', 10)}${txt(128, 170, '3', 10)}${txt(160, 170, '4', 10)}
      ${txt(100, 192, 'Figure 1', 11)}
      <!-- Circuit Fig 2 -->
      ${resH(215, 325, 48, 'R=1 Ω', -10)}
      ${wire(215, 48, 215, 148)}${wire(325, 48, 325, 148)}${wire(215, 148, 325, 148)}
      <circle cx="215" cy="98" r="13" fill="#fff" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(215, 95, '+', 11)}${txt(215, 108, '−', 11)}${txt(196, 102, 'V(t)', 11, 'end')}
      ${cellV(325, 48, 148, '5 V', true, 12)}
      ${txt(270, 102, 'I ↺', 13, 'middle', '#1e3a8a')}${txt(270, 192, 'Figure 2', 11)}`,
      365,
      208
    ),
  },
  85: {
    imageName: 'Q85 Switches S1 & S2',
    image: svgUri(
      `${CE_DEFS}
      ${dot(28, 92)}${txt(16, 96, 'a', 13)}
      ${wire(28, 92, 55, 92)}${wire(55, 42, 55, 142)}
      ${resH(55, 145, 42, '12 Ω', -10)}${resH(145, 225, 42, '4 Ω', -10)}${resH(225, 315, 42, '6 Ω', -10)}
      ${resH(55, 145, 142, '6 Ω', 18)}${resH(145, 225, 142, '4 Ω', 18)}${resH(225, 315, 142, '12 Ω', 18)}
      ${wire(315, 42, 315, 142)}${wire(315, 92, 342, 92)}${dot(342, 92)}${txt(354, 96, 'b', 13)}
      ${wire(145, 42, 145, 76)}${wire(145, 108, 145, 142)}
      <line x1="145" y1="76" x2="156" y2="104" stroke="#0f172a" stroke-width="1.8"/>${txt(164, 96, 'S₁', 12)}
      ${wire(225, 42, 225, 76)}${wire(225, 108, 225, 142)}
      <line x1="225" y1="76" x2="236" y2="104" stroke="#0f172a" stroke-width="1.8"/>${txt(244, 96, 'S₂', 12)}`,
      370,
      180
    ),
  },
  87: {
    imageName: 'Q87 Bridge Wire 72 cm',
    image: svgUri(
      `${CE_DEFS}
      ${resH(55, 175, 42, '12 Ω', -10)}${resH(175, 295, 42, '6 Ω', -10)}
      ${dot(175, 42)}${txt(175, 26, 'C', 13)}
      ${wire(55, 42, 55, 144)}${wire(295, 42, 295, 144)}
      ${wire(175, 42, 175, 144)}${meter(175, 92, 'G', 12)}
      <line x1="55" y1="144" x2="295" y2="144" stroke="#0f172a" stroke-width="2.6"/>
      ${dot(55, 144)}${txt(40, 148, 'A', 13)}
      ${dot(175, 144)}${txt(175, 164, 'P', 13)}
      ${dot(295, 144)}${txt(310, 148, 'B', 13)}
      <line x1="55" y1="128" x2="175" y2="128" stroke="#2563eb" stroke-width="1.2" marker-start="url(#arrBlue)" marker-end="url(#arrBlue)"/>
      ${txt(115, 122, 'x', 12, 'middle', '#1d4ed8')}
      ${wire(55, 144, 55, 186)}${wire(295, 144, 295, 186)}${cellH(55, 295, 186, '', true)}`,
      350,
      205
    ),
  },
  88: {
    imageName: 'Q88 170V Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resH(48, 175, 42, '10 Ω', 20)}
      ${wire(175, 42, 200, 42)}${wire(200, 22, 200, 74)}${wire(305, 22, 305, 74)}
      ${resH(200, 305, 22, '50 Ω', -7)}${resH(200, 305, 74, '20 Ω', 18)}
      ${wire(48, 42, 48, 152)}${wire(305, 42, 305, 152)}
      ${cellH(48, 305, 152, '170 V', true, -14)}`,
      350,
      180
    ),
  },
  91: {
    imageName: 'Q91 21V & Three 3kΩ Parallel',
    image: svgUri(
      `${CE_DEFS}
      ${resH(48, 165, 52, '5 kΩ', -10)}
      ${wire(165, 52, 195, 52)}${wire(195, 24, 195, 86)}${wire(295, 24, 295, 86)}
      ${resH(195, 295, 24, '3 kΩ', -7)}
      ${resH(195, 295, 52, '3 kΩ', -7)}
      ${resH(195, 295, 86, '3 kΩ', 16)}
      ${wire(295, 52, 320, 52)}${wire(320, 52, 320, 156)}
      ${wire(48, 52, 48, 156)}
      ${cellH(48, 320, 156, '21 V, 1 kΩ', true, 22)}`,
      360,
      195
    ),
  },
  93: {
    imageName: 'Q93 Triangle PQR Current',
    image: svgUri(
      `${CE_DEFS}
      ${resV(150, 14, 72, '2 Ω', 12)}
      ${txt(172, 28, '↓ 6 A', 12, 'start', '#0f172a')}
      ${dot(150, 72)}${txt(166, 72, 'P', 13)}
      ${resA(150, 72, 85, 174, '2 Ω', -22, 0)}
      ${resA(150, 72, 215, 174, '2 Ω', 22, 0)}
      ${resH(85, 215, 174, '2 Ω', -10)}
      ${wire(215, 174, 275, 174)}
      ${txt(126, 98, 'i₁', 12)}${txt(176, 98, 'i₂', 12)}
      ${txt(78, 192, 'Q', 13)}${txt(215, 192, 'R', 13)}`,
      320,
      205
    ),
  },
  95: {
    imageName: 'Q95 Quadrilateral ABCD',
    image: svgUri(
      `${CE_DEFS}
      ${resA(75, 92, 165, 28, '40 Ω', -20, -6)}
      ${resA(165, 28, 255, 92, '60 Ω', 20, -6)}
      ${resA(75, 92, 165, 156, '90 Ω', -20, 16)}
      ${resA(165, 156, 255, 92, '110 Ω', 20, 16)}
      ${txt(62, 96, 'A', 13)}${txt(165, 18, 'B', 13)}${txt(268, 96, 'C', 13)}${txt(165, 176, 'D', 13)}
      ${wire(75, 92, 42, 92)}${wire(42, 92, 42, 194)}
      ${wire(255, 92, 288, 92)}${wire(288, 92, 288, 194)}
      ${cellH(42, 288, 194, '40 V', true, 18)}`,
      330,
      220
    ),
  },
  96: {
    imageName: 'Q96 Meter Bridge l=25cm',
    image: svgUri(
      `${CE_DEFS}
      ${resH(58, 165, 42, 'R', -10)}${resH(185, 295, 42, 'S', -10)}
      ${wire(45, 42, 58, 42)}${wire(165, 42, 185, 42)}${wire(295, 42, 315, 42)}
      ${wire(45, 42, 45, 134)}${wire(315, 42, 315, 134)}
      ${wire(175, 42, 175, 108)}${wire(175, 108, 118, 134)}${meter(175, 76, 'G', 11)}
      <line x1="45" y1="134" x2="315" y2="134" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(82, 124, 'l = 25 cm', 11)}
      ${wire(45, 134, 45, 178)}${wire(315, 134, 315, 178)}${cellH(45, 315, 178, 'V', true, 18)}`,
      355,
      205
    ),
  },
  99: {
    imageName: 'Q99 Diamond Circuit I1 I2 I3',
    image: svgUri(
      `${CE_DEFS}
      ${resA(45, 105, 145, 24, '4Ω', -14, -6)}
      ${wire(145, 24, 285, 105)}${txt(215, 58, 'I₂ ↘', 12, 'middle', '#1e3a8a')}
      ${resV(145, 24, 105, '2Ω', 12)}${resV(145, 105, 186, '2Ω', 12)}
      ${resA(45, 105, 145, 186, '4Ω', -14, 14)}
      ${wire(145, 186, 285, 105)}
      ${cellH(45, 96, 105, '10V', false, -14)}${resH(96, 145, 105, '1Ω', -10)}
      ${txt(78, 122, 'I₁ →', 11)}${txt(56, 134, 'I₃ ↘', 11)}
      ${cellV(285, 78, 132, '5 V', true, 12)}`,
      335,
      205
    ),
  },
  100: {
    imageName: 'Q100 Parallel-Series Cells',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 30, 48, 176)}${wire(312, 30, 312, 176)}
      ${[30, 78, 126].map(y =>
        `${cellH(48, 108, y, '5V', true, -10)}${resH(108, 152, y, '3Ω', -10)}${cellH(152, 200, y, '5V', true, -10)}${resH(200, 240, y, '3Ω', -10)}${cellH(240, 276, y, '5V', true, -10)}${resH(276, 312, y, '3Ω', -10)}`
      ).join('')}
      ${resH(48, 136, 176, '3Ω', 18)}${resH(136, 224, 176, '3Ω', 18)}${resH(224, 312, 176, '3Ω', 18)}
      ${txt(32, 180, 'A', 13)}${txt(328, 180, 'B', 13)}`,
      355,
      205
    ),
  },
  102: {
    imageName: 'Q102 Multi-Branch A-B',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 26, 52, 190)}${wire(305, 26, 305, 190)}
      ${cellH(52, 175, 26, '27 V', true, -10)}${resH(175, 305, 26, '3 Ω', -10)}
      ${cellH(52, 175, 68, '27 V', true, -10)}${resH(175, 305, 68, '3 Ω', -10)}
      ${cellH(52, 120, 110, '14 V', true, -10)}${cellH(120, 190, 110, '13 V', true, -10)}${resH(190, 305, 110, '3 Ω', -10)}
      ${resA(52, 190, 178, 150, '3 Ω', 12, 14)}${resA(178, 150, 305, 110, '3 Ω', 12, 14)}
      ${cellH(52, 175, 190, '27 V', true, 16)}${resH(175, 305, 190, '3 Ω', 16)}
      ${dot(52, 190)}${txt(36, 194, 'A', 13)}${dot(305, 110)}${txt(320, 114, 'B', 13)}`,
      350,
      218
    ),
  },
  105: {
    imageName: 'Q105 Heated Wheatstone Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${resA(65, 92, 165, 28, 'R₁', -16, -6)}
      ${resA(165, 28, 265, 92, 'R₃', 16, -6)}
      ${resA(65, 92, 165, 156, 'R₂', -16, 16)}
      ${resA(165, 156, 265, 92, 'R₄', 16, 16)}
      ${dot(65, 92)}${txt(48, 96, 'Vₐ', 13)}
      ${dot(265, 92)}${txt(284, 96, 'V_b', 13)}
      ${wire(165, 28, 325, 28)}${wire(165, 156, 325, 156)}
      ${cellV(325, 28, 156, '40 V', true, 12)}`,
      365,
      188
    ),
  },
  108: {
    imageName: 'Q108 Steady State Capacitor Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(36, 34, 156, '10 V', true, 12)}
      ${resH(36, 130, 34, '1Ω', -10)}${resH(130, 224, 34, '4Ω', -10)}${wire(224, 34, 316, 34)}
      ${resV(130, 34, 156, '8Ω', -12)}${resV(224, 34, 156, '8Ω', 12)}${resV(316, 34, 156, '8Ω', 12)}
      <!-- 10 uF diagonal from (130,34) to (224,156) -->
      ${wire(130, 34, 173, 91)}${wire(181, 99, 224, 156)}
      <line x1="165" y1="97" x2="181" y2="85" stroke="#2563eb" stroke-width="2"/>
      <line x1="173" y1="105" x2="189" y2="93" stroke="#2563eb" stroke-width="2"/>
      ${txt(196, 84, '10μF', 11)}
      ${wire(36, 156, 130, 156)}${resH(130, 224, 156, '8Ω', -10)}${wire(224, 156, 316, 156)}
      ${meter(177, 156, 'A', 11)}`,
      360,
      195
    ),
  },
  112: {
    imageName: 'Q112 Metre Bridge 2Ω & 3Ω',
    image: svgUri(
      `${CE_DEFS}
      ${resH(65, 165, 52, '2 Ω', -12)}${resH(185, 295, 52, '3 Ω', -12)}
      ${wire(45, 52, 65, 52)}${wire(165, 52, 185, 52)}${wire(295, 52, 315, 52)}
      ${wire(45, 52, 45, 148)}${wire(315, 52, 315, 148)}
      ${wire(175, 52, 175, 120)}${wire(175, 120, 152, 148)}${meter(175, 86, 'G', 11)}
      <line x1="45" y1="148" x2="315" y2="148" stroke="#2563eb" stroke-width="2.6"/>
      ${dot(45, 148)}${txt(32, 152, 'X', 14)}${dot(315, 148)}${txt(328, 152, 'Y', 14)}`,
      360,
      180
    ),
  },
  113: {
    imageName: 'Q113 Circle + Diameter AOB',
    image: svgUri(
      `${CE_DEFS}
      <circle cx="170" cy="106" r="72" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="98" y1="106" x2="170" y2="106" stroke="#2563eb" stroke-width="2"/>
      <line x1="170" y1="106" x2="170" y2="34" stroke="#2563eb" stroke-width="2"/>
      ${dot(98, 106)}${txt(82, 110, 'A', 14)}
      ${dot(170, 106)}${txt(182, 118, 'O', 13)}
      ${dot(170, 34)}${txt(170, 22, 'B', 14)}
      ${txt(180, 72, 'r', 13)}`,
      320,
      195
    ),
  },
  115: {
    imageName: 'Q115 Meter Bridge PQR',
    image: svgUri(
      `${CE_DEFS}
      ${resH(65, 165, 42, 'R₁', -10)}${resH(185, 295, 42, 'R₂', -10)}
      ${wire(45, 42, 65, 42)}${wire(165, 42, 185, 42)}${wire(295, 42, 315, 42)}
      ${wire(45, 42, 45, 134)}${wire(315, 42, 315, 134)}
      ${dot(175, 42)}${txt(175, 28, 'S', 13)}
      ${wire(175, 42, 175, 106)}${wire(175, 106, 150, 134)}${meter(175, 76, 'G', 11)}
      <line x1="45" y1="134" x2="315" y2="134" stroke="#2563eb" stroke-width="2.6"/>
      ${txt(32, 138, 'P', 13)}${txt(150, 152, 'Q', 13)}${txt(328, 138, 'R', 13)}
      ${wire(45, 134, 45, 180)}${wire(315, 134, 315, 180)}${cellH(45, 315, 180, 'V', true, 18)}`,
      360,
      208
    ),
  },
  116: {
    imageName: 'Q116 Infinite-Like Ladder A-B',
    image: svgUri(
      `${CE_DEFS}
      ${dot(38, 92)}${txt(24, 96, 'A', 14)}
      ${wire(38, 92, 85, 92)}
      ${wire(85, 44, 85, 92)}${resH(85, 165, 44, '2R', 18)}
      ${resH(165, 255, 44, 'X', 18)}${wire(255, 44, 255, 92)}
      ${wire(85, 92, 135, 92)}${resH(135, 225, 92, 'R', 18)}${wire(225, 92, 305, 92)}
      ${dot(305, 92)}${txt(320, 96, 'B', 14)}`,
      345,
      155
    ),
  },
  117: {
    imageName: 'Q117 Potentiometer 50 cm',
    image: svgUri(
      `${CE_DEFS}
      ${resH(48, 175, 40, '6 Ω', -10)}${resH(175, 295, 40, '4 Ω', -10)}
      ${wire(48, 40, 48, 128)}${wire(295, 40, 295, 128)}
      ${wire(175, 40, 175, 128)}${meter(175, 84, 'G', 12)}
      <line x1="48" y1="128" x2="295" y2="128" stroke="#2563eb" stroke-width="2.6"/>
      ${dot(48, 128)}${txt(34, 132, 'A', 13)}
      ${dot(175, 128)}${txt(175, 146, 'P', 13)}
      ${dot(295, 128)}${txt(310, 132, 'B', 13)}
      ${wire(48, 128, 48, 178)}${wire(295, 128, 295, 178)}${cellH(48, 295, 178, 'V', true, 18)}`,
      345,
      208
    ),
  },
  119: {
    imageName: 'Q119 Triangular Pyramid Network',
    image: svgUri(
      `${CE_DEFS}
      <!-- Triangle outer + 3 internal resistors to center/base -->
      ${resA(170, 26, 58, 166, '', 0, 0)}
      ${resA(170, 26, 282, 166, '', 0, 0)}
      ${resH(58, 282, 166, '', 0)}
      ${resV(170, 26, 114, '', 0)}
      ${resA(170, 114, 58, 166, '', 0, 0)}
      ${resA(170, 114, 282, 166, '', 0, 0)}
      ${dot(58, 166)}${txt(40, 172, 'A', 14)}
      ${dot(282, 166)}${txt(300, 172, 'B', 14)}
      ${txt(170, 198, '6 equal segments (total R)', 12, 'middle', '#475569')}`,
      340,
      212
    ),
  },
  121: {
    imageName: 'Q121 Circuit Options (A)-(D)',
    image: svgUri(
      `${CE_DEFS}
      <!-- (A) all 4 parallel -->
      ${txt(20, 42, '(A)', 12, 'start')}${wire(50, 42, 68, 42)}${wire(68, 14, 68, 68)}${wire(155, 14, 155, 68)}
      ${resH(68, 155, 14, 'R₁', -5)}${resH(68, 155, 32, 'R₂', -5)}${resH(68, 155, 50, 'R₃', -5)}${resH(68, 155, 68, 'R₄', -5)}${wire(155, 42, 172, 42)}
      <!-- (B) (R1+R2) || (R3+R4) -->
      ${txt(190, 42, '(B)', 12, 'start')}${wire(215, 42, 228, 42)}${wire(228, 22, 228, 62)}${wire(342, 22, 342, 62)}
      ${resH(228, 285, 22, 'R₁', -6)}${resH(285, 342, 22, 'R₂', -6)}
      ${resH(228, 285, 62, 'R₃', 14)}${resH(285, 342, 62, 'R₄', 14)}${wire(342, 42, 355, 42)}
      <!-- (C) R1 || (R2+R3) || R4 -->
      ${txt(20, 136, '(C)', 12, 'start')}${wire(50, 136, 65, 136)}${wire(65, 108, 65, 166)}${wire(165, 108, 165, 166)}
      ${resH(65, 165, 108, 'R₁', -6)}${resH(65, 115, 136, 'R₂', -6)}${resH(115, 165, 136, 'R₃', -6)}${resH(65, 165, 166, 'R₄', 14)}${wire(165, 136, 178, 136)}
      <!-- (D) (R1+R2+R4) || R3 -->
      ${txt(190, 136, '(D)', 12, 'start')}${wire(215, 136, 228, 136)}${wire(228, 116, 228, 158)}${wire(345, 116, 345, 158)}
      ${resH(228, 267, 116, 'R₁', -6)}${resH(267, 306, 116, 'R₂', -6)}${resH(306, 345, 116, 'R₄', -6)}
      ${resH(228, 345, 158, 'R₃', 14)}${wire(345, 136, 355, 136)}`,
      370,
      192
    ),
  },
  126: {
    imageName: 'Q126 Parallel-Series r/3 Network',
    image: svgUri(
      `${CE_DEFS}
      ${wire(30, 82, 55, 82)}
      ${resH(55, 145, 82, 'r/3', 18)}${resH(145, 225, 82, 'r/3', 18)}${resH(225, 305, 82, 'r/3', 18)}
      <!-- Top bypass from 55 to 225; bottom bypass from 145 to 305 -->
      ${wire(55, 82, 55, 36)}${wire(55, 36, 225, 36)}${wire(225, 36, 225, 82)}
      ${wire(145, 82, 145, 128)}${wire(145, 128, 305, 128)}${wire(305, 128, 305, 82)}
      ${wire(305, 82, 330, 82)}`,
      360,
      160
    ),
  },
  130: {
    imageName: 'Q130 Resistivity-Temperature Curves',
    image: svgUri(
      `${CE_DEFS}
      <!-- (A) Upward curve -->
      ${txt(20, 22, '(A)', 11, 'start')}
      <line x1="48" y1="88" x2="48" y2="18" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="48" y1="88" x2="155" y2="88" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <path d="M 52 84 Q 105 80 142 26" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(148, 100, 'T', 10)}${txt(38, 24, 'ρ', 10)}
      <!-- (B) Decreasing straight line -->
      ${txt(190, 22, '(B)', 11, 'start')}
      <line x1="218" y1="88" x2="218" y2="18" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="218" y1="88" x2="325" y2="88" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="222" y1="26" x2="312" y2="84" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(318, 100, 'T', 10)}${txt(208, 24, 'ρ', 10)}
      <!-- (C) Semiconductor exponential decay -->
      ${txt(20, 126, '(C)', 11, 'start')}
      <line x1="48" y1="194" x2="48" y2="124" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="48" y1="194" x2="155" y2="194" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <path d="M 52 130 Q 65 182 142 188" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(148, 206, 'T', 10)}${txt(38, 130, 'ρ', 10)}
      <!-- (D) Weakly linear / nearly flat -->
      ${txt(190, 126, '(D)', 11, 'start')}
      <line x1="218" y1="194" x2="218" y2="124" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="218" y1="194" x2="325" y2="194" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="220" y1="168" x2="318" y2="156" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(318, 206, 'T', 10)}${txt(208, 130, 'ρ', 10)}`,
      350,
      215
    ),
  },
  131: {
    imageName: 'Q131 Potentiometer 0.9V',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(48, 312, 34, '0.9 V', true, -12)}
      ${wire(48, 34, 48, 102)}${wire(312, 34, 312, 102)}
      ${resH(48, 312, 102, 'Rₚ = 1 Ω', -12)}
      ${wire(48, 102, 48, 168)}${resH(48, 180, 168, 'Rₑ = 2 Ω', -12)}
      <line x1="180" y1="168" x2="180" y2="112" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arrBlue)"/>`,
      360,
      200
    ),
  },
  132: {
    imageName: 'Q132 Symmetric Bridge Network',
    image: svgUri(
      `${CE_DEFS}
      ${dot(28, 104)}${txt(16, 108, 'A', 13)}
      ${resH(28, 92, 104, 'R', -10)}${resH(92, 170, 104, 'R', -10)}${resH(170, 248, 104, 'R', -10)}${resH(248, 322, 104, 'R', -10)}
      ${resA(92, 104, 170, 32, 'R', -14, -4)}${resA(170, 32, 248, 104, 'R', 14, -4)}${resV(170, 32, 104, 'R', 12)}
      ${resA(92, 104, 170, 176, 'R', -14, 14)}${resA(170, 176, 248, 104, 'R', 14, 14)}${resV(170, 104, 176, 'R', 12)}
      ${dot(322, 104)}${txt(336, 108, 'B', 13)}`,
      355,
      205
    ),
  },
  134: {
    imageName: 'Q134 Equivalent Resistance Loop',
    image: svgUri(
      `${CE_DEFS}
      ${dot(65, 32)}${txt(65, 18, 'A', 13)}
      ${dot(65, 58)}${txt(50, 62, 'B', 13)}
      ${wire(65, 32, 65, 42)}${resH(65, 165, 42, '6 Ω', -10)}${resH(165, 275, 42, '10 Ω', -10)}
      ${resV(65, 58, 114, '8 Ω', -12)}${resV(65, 114, 178, '4 Ω', -12)}
      ${resV(275, 42, 114, '5 Ω', 12)}${resV(275, 114, 178, '7 Ω', 12)}
      ${resH(65, 165, 178, '11 Ω', 18)}${resH(165, 275, 178, '8 Ω', 18)}
      <!-- Middle vertical bridge between (165,42) and (165,178) via short wire? No, loop junction -->
      ${wire(165, 42, 165, 178)}`,
      335,
      208
    ),
  },
  136: {
    imageName: 'Q136 Terminal PD',
    image: svgUri(
      `${CE_DEFS}
      ${wire(55, 36, 295, 36)}${wire(55, 168, 295, 168)}
      ${cellV(95, 36, 104, '3 V', true, -10)}${resV(95, 104, 168, '1 Ω', -12)}
      ${resV(195, 36, 168, '4 Ω', 12)}${resV(295, 36, 168, '4 Ω', 12)}
      ${wire(55, 36, 55, 168)}`,
      345,
      195
    ),
  },
  138: {
    imageName: 'Q138 Bridge Balance xΩ',
    image: svgUri(
      `${CE_DEFS}
      <!-- Top-left A to B: 24Ω || (12Ω + 12Ω) -->
      ${wire(48, 96, 155, 28)}
      ${resA(48, 82, 155, 18, '24Ω', -14, -4)}
      ${resA(48, 96, 102, 62, '12Ω', 12, 10)}${resA(102, 62, 155, 28, '12Ω', 12, 10)}
      <!-- Top-right B to C: 1Ω || 1Ω -->
      ${resA(155, 18, 262, 84, '1Ω', 12, -4)}${resA(155, 38, 262, 104, '1Ω', -12, 12)}
      <!-- Bottom-left A to D: xΩ + (12Ω || 12Ω) -->
      ${resA(48, 96, 104, 132, 'xΩ', 12, -4)}
      ${resA(104, 120, 155, 156, '12Ω', 12, -4)}${resA(104, 144, 155, 174, '12Ω', -14, 12)}
      <!-- Bottom-right D to C: 0.5Ω -->
      ${resA(155, 164, 262, 96, '0.5Ω', 14, 14)}
      ${dot(48, 96)}${txt(34, 100, 'A', 13)}${dot(155, 28)}${txt(155, 15, 'B', 13)}
      ${dot(262, 96)}${txt(276, 100, 'C', 13)}${dot(155, 164)}${txt(155, 184, 'D', 13)}
      ${wire(48, 96, 26, 96)}${wire(26, 96, 26, 200)}${wire(262, 96, 290, 96)}${wire(290, 96, 290, 200)}
      ${cellH(26, 290, 200, '14.5 V', true, 16)}`,
      320,
      225
    ),
  },
  139: {
    imageName: 'Q139 Heat Ratio 5Ω vs 10Ω',
    image: svgUri(
      `${CE_DEFS}
      ${resH(48, 170, 74, '20 Ω', -12)}
      ${wire(170, 40, 170, 108)}${resH(170, 295, 40, '5 Ω', 18)}${resH(170, 295, 108, '10 Ω', 18)}
      ${wire(295, 40, 295, 168)}${wire(48, 74, 48, 168)}
      ${cellH(48, 295, 168, '10 V', true, 22)}`,
      345,
      205
    ),
  },
  141: {
    imageName: 'Q141 Four Resistors Network',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(45, 42, 164, '12 V', true, -10)}
      ${resH(45, 205, 42, 'R₁=10Ω', -10)}
      ${resV(205, 42, 164, 'R₂=8Ω', -12)}
      ${wire(205, 42, 305, 42)}
      ${resA(205, 164, 305, 42, 'R₄=8Ω', -12, -8)}
      ${resV(305, 42, 164, 'R₃=4Ω', 12)}
      ${wire(45, 164, 305, 164)}`,
      360,
      195
    ),
  },
  145: {
    imageName: 'Q145 Semiconductor Bridge',
    image: svgUri(
      `${CE_DEFS}
      ${resA(62, 92, 165, 26, '0.8 mΩ', -20, -6)}
      ${resA(165, 26, 268, 92, 'BC', 16, -6)}
      ${resA(62, 92, 165, 158, '1 mΩ', -18, 14)}
      ${resA(165, 158, 268, 92, '3 mΩ', 18, 14)}
      ${wire(165, 26, 165, 158)}${meter(165, 92, 'G', 12)}
      ${dot(62, 92)}${txt(48, 96, 'A', 13)}${txt(165, 18, 'B', 13)}
      ${dot(268, 92)}${txt(282, 96, 'C', 13)}${txt(165, 176, 'D', 13)}
      ${wire(62, 92, 34, 92)}${wire(34, 92, 34, 194)}
      ${wire(268, 92, 296, 92)}${wire(296, 92, 296, 194)}
      ${cellH(34, 296, 194, 'V = 5 mV', true, 18)}`,
      335,
      222
    ),
  },
  147: {
    imageName: 'Q147 8 Identical Cells Loop',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(55, 128, 36, '5V,0.2Ω', false, -12)}
      ${cellH(128, 201, 36, '5V,0.2Ω', false, -12)}
      ${cellH(201, 274, 36, '5V,0.2Ω', false, -12)}
      ${cellV(274, 36, 164, '5V,0.2Ω', true, -10)}
      ${cellH(201, 274, 164, '5V,0.2Ω', true, 20)}
      ${cellH(128, 201, 164, '5V,0.2Ω', true, 20)}
      ${cellH(55, 128, 164, '5V,0.2Ω', true, 20)}
      ${cellV(55, 36, 164, '5V,0.2Ω', false, -8)}
      ${wire(274, 36, 325, 36)}${wire(274, 164, 325, 164)}
      ${wire(325, 36, 325, 164)}${meter(325, 100, 'V', 14)}`,
      360,
      198
    ),
  },
};
