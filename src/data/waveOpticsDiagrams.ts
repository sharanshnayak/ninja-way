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
  <pattern id="hatch" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
    <line x1="0" y1="0" x2="0" y2="7" stroke="#94a3b8" stroke-width="1.2"/>
  </pattern>
</defs>
`;

const C_WIRE = '#1e293b';
const C_BLUE = '#2563eb';
const C_TEXT = '#0f172a';
const C_MUTED = '#64748b';

function seg(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = C_WIRE,
  sw = 1.6,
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
  sw = 1.5,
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

function dot(cx: number, cy: number, r = 3, fill = C_WIRE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function slitBarrier(x: number, yTop: number, yBot: number, s1: number, s2: number, gap = 6): string {
  return [
    seg(x, yTop, x, s1 - gap, C_WIRE, 2.2),
    seg(x, s1 + gap, x, s2 - gap, C_WIRE, 2.2),
    seg(x, s2 + gap, x, yBot, C_WIRE, 2.2),
  ].join('');
}

export const WAVE_OPTICS_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  // Q25: Source at horizontal level of S2, slits S1 and S2 separated by d, Screen at D, P opposite S2
  25: {
    image: svgDataUri(
      DEFS +
        slitBarrier(170, 20, 185, 65, 145, 7) +
        seg(290, 20, 290, 185, C_WIRE, 2) +
        seg(45, 145, 170, 65, C_BLUE, 1.4, '4 3') +
        seg(45, 145, 170, 145, C_BLUE, 1.4, '4 3') +
        seg(170, 65, 290, 145, C_BLUE, 1.4) +
        seg(170, 145, 290, 145, C_BLUE, 1.4) +
        dot(45, 145, 3.2, C_BLUE) +
        dot(290, 145, 3, C_TEXT) +
        arrow(155, 68, 155, 142, C_TEXT, 1.2, true) +
        txt(144, 110, 'd', 12, C_TEXT, '700', 'end', true) +
        txt(184, 62, 'S₁', 12, C_TEXT, '700', 'start') +
        txt(184, 134, 'S₂', 12, C_TEXT, '700', 'start') +
        txt(45, 166, 'Source', 12, C_BLUE, '700', 'middle') +
        txt(108, 166, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(232, 166, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(302, 149, 'P', 12, C_TEXT, '700', 'start') +
        txt(290, 14, 'Screen', 11, C_MUTED, '600', 'middle'),
      360,
      195
    ),
    imageName: 'wo_q025_ydse.svg',
  },

  // Q29: Thin plate (thickness t, μ = 1.2) in front of S1
  29: {
    image: svgDataUri(
      DEFS +
        slitBarrier(90, 25, 185, 65, 145, 7) +
        seg(290, 25, 290, 185, C_WIRE, 2) +
        `<rect x="112" y="45" width="14" height="40" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        arrow(102, 36, 112, 36, C_TEXT, 1.2) +
        arrow(136, 36, 126, 36, C_TEXT, 1.2) +
        txt(119, 29, 't', 12, C_TEXT, '700', 'middle', true) +
        txt(119, 100, 'μ', 12, C_BLUE, '700', 'middle', true) +
        seg(90, 105, 290, 105, C_MUTED, 1.2, '4 3') +
        txt(76, 69, 'S₁', 12, C_TEXT, '700', 'end') +
        txt(76, 149, 'S₂', 12, C_TEXT, '700', 'end') +
        txt(304, 109, 'P', 12, C_TEXT, '700', 'start') +
        txt(290, 18, 'Screen', 11, C_MUTED, '600', 'middle'),
      350,
      200
    ),
    imageName: 'wo_q029_plate.svg',
  },

  // Q32: Two transparent slabs of equal thickness 0.1 mm with μ = 1.51 and 1.55 in paths from S1 and S2
  32: {
    image: svgDataUri(
      DEFS +
        slitBarrier(75, 20, 190, 62, 152, 6) +
        seg(275, 20, 275, 190, C_WIRE, 2) +
        seg(75, 62, 275, 42, C_BLUE, 1.4) +
        seg(75, 152, 275, 42, C_BLUE, 1.4) +
        `<rect x="148" y="34" width="12" height="36" transform="rotate(-6 154 52)" fill="#e0f2fe" stroke="${C_BLUE}" stroke-width="1.5"/>` +
        `<rect x="142" y="88" width="12" height="36" transform="rotate(-29 148 106)" fill="#e0f2fe" stroke="${C_BLUE}" stroke-width="1.5"/>` +
        dot(275, 42, 3, C_TEXT) +
        arrow(56, 64, 56, 150, C_TEXT, 1.2, true) +
        txt(47, 111, 'd', 12, C_TEXT, '700', 'end', true) +
        arrow(77, 178, 273, 178, C_TEXT, 1.2, true) +
        txt(175, 193, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(62, 66, 'S₁', 12, C_TEXT, '700', 'end') +
        txt(62, 156, 'S₂', 12, C_TEXT, '700', 'end') +
        txt(148, 28, '1.51', 11, C_BLUE, '700') +
        txt(126, 98, '0.1 mm', 11, C_TEXT, '600', 'end') +
        txt(176, 118, '1.55', 11, C_BLUE, '700', 'start') +
        txt(287, 46, 'P', 12, C_TEXT, '700', 'start') +
        txt(312, 108, 'Screen', 12, C_MUTED, '600', 'middle'),
      360,
      205
    ),
    imageName: 'wo_q032_two_slabs.svg',
  },

  // Q34: Three polaroids P1, P2 (60°), P3 (90°) + z-y-x axes inset
  34: {
    image: svgDataUri(
      DEFS +
        dot(25, 105, 4, C_BLUE) +
        txt(25, 92, 'S', 12, C_TEXT, '700') +
        seg(29, 105, 275, 105, C_BLUE, 1.3, '5 3') +
        dot(275, 105, 3, C_TEXT) +
        txt(286, 109, 'O', 12, C_TEXT, '700', 'start') +
        // P1
        `<ellipse cx="85" cy="105" rx="18" ry="42" fill="#f8fafc" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        seg(85, 65, 85, 145, C_WIRE, 1.8) +
        txt(85, 165, 'P₁', 12, C_TEXT, '700') +
        // P2 at 60° from vertical
        `<ellipse cx="155" cy="105" rx="18" ry="42" fill="#f8fafc" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        seg(155, 65, 155, 145, C_MUTED, 1, '3 2') +
        seg(140, 140, 170, 70, C_WIRE, 1.8) +
        `<path d="M 155 82 A 23 23 0 0 1 164 84" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(169, 77, '60°', 10, C_TEXT, '700', 'start') +
        txt(155, 165, 'P₂', 12, C_TEXT, '700') +
        // P3 at 90° from vertical
        `<ellipse cx="225" cy="105" rx="18" ry="42" fill="#f8fafc" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        seg(225, 65, 225, 145, C_MUTED, 1, '3 2') +
        seg(207, 105, 243, 105, C_WIRE, 1.8) +
        `<path d="M 225 84 A 21 21 0 0 1 246 105" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(242, 82, '90°', 10, C_TEXT, '700', 'start') +
        txt(225, 165, 'P₃', 12, C_TEXT, '700') +
        // Coordinate axes inset on right
        arrow(318, 120, 318, 52, C_BLUE, 1.4) +
        arrow(318, 120, 362, 120, C_BLUE, 1.4) +
        arrow(318, 120, 294, 155, C_BLUE, 1.4) +
        txt(318, 46, 'z', 11, C_TEXT, '700') +
        txt(370, 124, 'y', 11, C_TEXT, '700') +
        txt(288, 165, 'x', 11, C_TEXT, '700'),
      390,
      190
    ),
    imageName: 'wo_q034_polaroids.svg',
  },

  // Q53: YDSE S -> S1, S2; 50 cm to screen; O' center; P opposite S2
  53: {
    image: svgDataUri(
      DEFS +
        slitBarrier(170, 22, 185, 65, 145, 7) +
        seg(295, 22, 295, 185, C_WIRE, 2) +
        dot(52, 105, 3.2, C_BLUE) +
        seg(52, 105, 170, 65, C_BLUE, 1.3) +
        seg(52, 105, 170, 145, C_BLUE, 1.3) +
        seg(170, 65, 295, 145, C_BLUE, 1.5) +
        seg(170, 145, 295, 145, C_BLUE, 1.5) +
        seg(45, 105, 295, 105, C_MUTED, 1.1, '4 3') +
        arrow(172, 92, 293, 92, C_TEXT, 1.1, true) +
        txt(233, 86, '50 cm', 11, C_TEXT, '700') +
        txt(52, 94, 'S', 12, C_TEXT, '700') +
        txt(52, 126, 'λ = 6000 Å', 11, C_BLUE, '700') +
        txt(158, 56, 'S₁', 12, C_TEXT, '700', 'end') +
        txt(158, 152, 'S₂', 12, C_TEXT, '700', 'end') +
        txt(306, 109, "O'", 12, C_TEXT, '700', 'start') +
        txt(306, 149, 'P', 12, C_TEXT, '700', 'start'),
      350,
      200
    ),
    imageName: 'wo_q053_ydse.svg',
  },

  // Q59: Air-dielectric interface at Brewster angle with x, y, z axes
  59: {
    image: svgDataUri(
      DEFS +
        `<rect x="80" y="24" width="180" height="82" fill="#f8fafc" stroke="${C_MUTED}" stroke-width="1"/>` +
        `<rect x="80" y="106" width="180" height="82" fill="#f1f5f9" stroke="${C_MUTED}" stroke-width="1"/>` +
        seg(80, 106, 260, 106, C_WIRE, 1.8) +
        // Axes: z downward along normal, y rightward along interface, x oblique
        arrow(170, 24, 170, 198, C_TEXT, 1.4) +
        arrow(80, 106, 275, 106, C_TEXT, 1.4) +
        arrow(170, 106, 232, 44, C_BLUE, 1.6) +
        arrow(108, 44, 168, 104, C_BLUE, 1.6) +
        arrow(170, 106, 235, 175, C_BLUE, 1.6) +
        txt(238, 40, 'x', 12, C_TEXT, '700', 'start', true) +
        txt(283, 110, 'y', 12, C_TEXT, '700', 'start', true) +
        txt(160, 198, 'z', 12, C_TEXT, '700', 'end', true) +
        txt(214, 72, 'Air', 12, C_TEXT, '700') +
        txt(126, 152, 'Medium', 12, C_TEXT, '700'),
      350,
      210
    ),
    imageName: 'wo_q059_brewster_axes.svg',
  },

  // Q76: Three polarizers P1, P2 orthogonal in front of s1, s2 and P3 covering both
  76: {
    image: svgDataUri(
      DEFS +
        arrow(40, 48, 112, 48, C_BLUE, 1.3) +
        arrow(40, 74, 112, 74, C_BLUE, 1.3) +
        arrow(40, 100, 112, 100, C_BLUE, 1.3) +
        arrow(40, 126, 112, 126, C_BLUE, 1.3) +
        arrow(40, 152, 112, 152, C_BLUE, 1.3) +
        txt(34, 78, 'λ₁', 12, C_BLUE, '700', 'end') +
        txt(34, 118, 'I₀', 13, C_BLUE, '700', 'end') +
        // P1 and P2
        `<rect x="116" y="34" width="12" height="58" fill="#e0f2fe" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        `<rect x="116" y="108" width="12" height="58" fill="#e0f2fe" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        txt(122, 26, 'P₁', 12, C_TEXT, '700') +
        txt(122, 184, 'P₂', 12, C_TEXT, '700') +
        // Slit barrier with s1 and s2
        slitBarrier(170, 28, 174, 65, 137, 8) +
        txt(157, 68, 's₁', 12, C_TEXT, '700', 'end') +
        txt(157, 140, 's₂', 12, C_TEXT, '700', 'end') +
        // P3 covering both
        `<rect x="220" y="34" width="12" height="132" fill="#e0f2fe" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        txt(226, 184, 'P₃', 12, C_TEXT, '700'),
      310,
      200
    ),
    imageName: 'wo_q076_polarizers.svg',
  },

  // Q100: Slits A1, A2 separated by a, screen at D = 5 cm, first minimum at P opposite A1
  100: {
    image: svgDataUri(
      DEFS +
        txt(58, 42, 'Source P', 12, C_BLUE, '700') +
        txt(58, 62, '800 nm', 12, C_BLUE, '700') +
        arrow(28, 76, 98, 76, C_BLUE, 1.3) +
        arrow(28, 96, 98, 96, C_BLUE, 1.3) +
        arrow(28, 116, 98, 116, C_BLUE, 1.3) +
        arrow(28, 136, 98, 136, C_BLUE, 1.3) +
        arrow(28, 156, 98, 156, C_BLUE, 1.3) +
        slitBarrier(128, 52, 174, 82, 142, 7) +
        seg(288, 52, 288, 174, C_WIRE, 2) +
        seg(128, 82, 288, 82, C_BLUE, 1.5, '5 3') +
        seg(128, 142, 288, 82, C_BLUE, 1.5, '5 3') +
        dot(288, 82, 3, C_TEXT) +
        txt(116, 84, 'A₁', 12, C_TEXT, '700', 'end') +
        txt(116, 146, 'A₂', 12, C_TEXT, '700', 'end') +
        arrow(118, 86, 118, 138, C_TEXT, 1.2, true) +
        txt(109, 116, 'a', 12, C_TEXT, '700', 'end', true) +
        arrow(132, 162, 284, 162, C_TEXT, 1.2, true) +
        txt(208, 156, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(302, 86, 'P', 12, C_TEXT, '700', 'start'),
      350,
      195
    ),
    imageName: 'wo_q100_ydse.svg',
  },

  // Q126: Sources P and Q, observation points C, B, A equidistant from midpoint of PQ
  126: {
    image: svgDataUri(
      DEFS +
        seg(30, 145, 330, 145, C_BLUE, 1.5) +
        dot(45, 145, 4, C_BLUE) +
        dot(140, 145, 4, C_BLUE) +
        dot(220, 145, 4, C_BLUE) +
        dot(315, 145, 4, C_BLUE) +
        dot(180, 42, 4, C_BLUE) +
        seg(180, 46, 180, 145, C_MUTED, 1.1, '4 3') +
        txt(45, 168, 'C', 13, C_TEXT, '700') +
        txt(140, 168, 'P', 13, C_TEXT, '700') +
        txt(220, 168, 'Q', 13, C_TEXT, '700') +
        txt(315, 168, 'A', 13, C_TEXT, '700') +
        txt(194, 46, 'B', 13, C_TEXT, '700', 'start'),
      360,
      190
    ),
    imageName: 'wo_q126_sources.svg',
  },

  // Q142: YDSE with slit sep a, screen distance D, thin sheet thickness t, refractive index μ
  142: {
    image: svgDataUri(
      DEFS +
        slitBarrier(110, 30, 175, 72, 134, 7) +
        seg(250, 30, 250, 175, C_WIRE, 2) +
        `<rect x="128" y="57" width="10" height="30" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        arrow(100, 74, 100, 132, C_TEXT, 1.2, true) +
        txt(90, 107, 'a', 12, C_TEXT, '700', 'end', true) +
        arrow(112, 165, 248, 165, C_TEXT, 1.2, true) +
        txt(180, 182, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(133, 50, 't, μ', 11, C_BLUE, '700') +
        txt(262, 105, 'Screen', 12, C_TEXT, '700', 'start'),
      330,
      195
    ),
    imageName: 'wo_q142_sheet.svg',
  },

  // Q147: YDSE Source, slit separation d, screen at 2d, P (1st minima) opposite S1
  147: {
    image: svgDataUri(
      DEFS +
        slitBarrier(125, 25, 182, 66, 134, 6) +
        seg(275, 25, 275, 182, C_WIRE, 2) +
        dot(70, 100, 3.2, C_TEXT) +
        txt(58, 104, 'Source', 12, C_TEXT, '700', 'end') +
        seg(70, 100, 125, 66, C_BLUE, 1.3) +
        seg(70, 100, 125, 134, C_BLUE, 1.3) +
        seg(125, 66, 275, 66, C_MUTED, 1.3, '3 3') +
        dot(275, 66, 3, C_TEXT) +
        txt(138, 56, 'S₁', 12, C_TEXT, '700', 'start') +
        txt(138, 146, 'S₂', 12, C_TEXT, '700', 'start') +
        arrow(114, 68, 114, 132, C_TEXT, 1.2, true) +
        txt(105, 104, 'd', 12, C_TEXT, '700', 'end', true) +
        arrow(127, 170, 273, 170, C_TEXT, 1.2, true) +
        txt(200, 184, '2d', 12, C_TEXT, '700', 'middle', true) +
        txt(266, 56, 'P', 12, C_TEXT, '700', 'end') +
        txt(285, 70, '1ˢᵗ minima', 12, C_TEXT, '700', 'start') +
        txt(285, 175, 'Screen', 11, C_MUTED, '600', 'start'),
      365,
      195
    ),
    imageName: 'wo_q147_ydse.svg',
  },

  // Q151: Glass tank (n = 1.5) filled with liquid (μ), ray entering at incident angle i
  151: {
    image: svgDataUri(
      DEFS +
        `<rect x="65" y="138" width="230" height="44" fill="#e2e8f0" stroke="${C_WIRE}" stroke-width="1.6"/>` +
        `<rect x="65" y="55" width="230" height="83" fill="#eff6ff" stroke="${C_WIRE}" stroke-width="1.6"/>` +
        seg(65, 36, 65, 182, C_WIRE, 2) +
        seg(295, 36, 295, 182, C_WIRE, 2) +
        // Normals
        seg(152, 18, 152, 110, C_MUTED, 1.2, '4 3') +
        seg(195, 75, 195, 148, C_MUTED, 1.2, '4 3') +
        // Rays
        arrow(126, 20, 152, 55, C_BLUE, 1.6) +
        arrow(152, 55, 195, 138, C_BLUE, 1.6) +
        arrow(195, 138, 232, 70, C_BLUE, 1.6) +
        `<path d="M 152 34 A 21 21 0 0 0 139 38" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(142, 27, 'i', 12, C_TEXT, '700', 'end', true) +
        txt(106, 95, 'Liquid (μ)', 12, C_BLUE, '700') +
        txt(180, 165, 'Glass  n = 1.5', 13, C_TEXT, '700'),
      360,
      195
    ),
    imageName: 'wo_q151_tank.svg',
  },

  // Q155: Circular polariser in y-z plane with pass axis at angle θ with x-axis
  155: {
    image: svgDataUri(
      DEFS +
        arrow(150, 110, 150, 26, C_BLUE, 1.5) +
        arrow(70, 110, 275, 110, C_BLUE, 1.5) +
        arrow(150, 110, 232, 62, C_BLUE, 1.5) +
        `<ellipse cx="150" cy="110" rx="28" ry="62" fill="none" stroke="${C_BLUE}" stroke-width="1.7"/>` +
        seg(128, 174, 172, 46, C_WIRE, 1.8) +
        `<path d="M 176 95 A 30 30 0 0 0 160 82" fill="none" stroke="${C_TEXT}" stroke-width="1.3"/>` +
        txt(176, 78, 'θ', 12, C_TEXT, '700', 'start', true) +
        txt(138, 32, 'y', 12, C_TEXT, '700', 'end', true) +
        txt(240, 62, 'x', 12, C_TEXT, '700', 'start', true) +
        txt(284, 114, 'z', 12, C_TEXT, '700', 'start', true) +
        txt(126, 192, 'Pass axis', 12, C_BLUE, '700'),
      340,
      205
    ),
    imageName: 'wo_q155_polariser.svg',
  },

  // Q170: Source S and P separated by 2l, direct ray S->P and reflected ray from surface R at 30°
  170: {
    image: svgDataUri(
      DEFS +
        arrow(95, 42, 245, 42, C_BLUE, 1.6) +
        arrow(155, 22, 95, 22, C_TEXT, 1.2) +
        arrow(185, 22, 245, 22, C_TEXT, 1.2) +
        txt(170, 26, '2l', 12, C_TEXT, '700', 'middle', true) +
        txt(84, 46, 'S', 13, C_TEXT, '700', 'end') +
        txt(256, 46, 'P', 13, C_TEXT, '700', 'start') +
        // Reflected ray
        arrow(95, 42, 170, 152, C_BLUE, 1.6) +
        arrow(170, 152, 245, 42, C_BLUE, 1.6) +
        // Reflecting surface R
        seg(55, 152, 285, 152, C_WIRE, 2) +
        `<rect x="55" y="152" width="230" height="9" fill="url(#hatch)"/>` +
        `<path d="M 145 152 A 25 25 0 0 1 156 131" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(136, 144, '30°', 11, C_TEXT, '700', 'end') +
        txt(294, 156, 'R', 13, C_TEXT, '700', 'start'),
      340,
      180
    ),
    imageName: 'wo_q170_mirror.svg',
  },

  // Q173: Three YDSE setups (base β, mica t=1.8μm μ=1.6 shift y, and 2D with β')
  173: {
    image: svgDataUri(
      DEFS +
        // Setup 1 (top)
        slitBarrier(65, 12, 62, 26, 48, 4) +
        seg(205, 12, 205, 62, C_WIRE, 1.6) +
        seg(65, 37, 205, 37, C_MUTED, 1, '3 2') +
        txt(52, 28, 's₁', 10, C_TEXT, '700', 'end') +
        txt(52, 50, 's₂', 10, C_TEXT, '700', 'end') +
        txt(40, 40, 'd', 10, C_TEXT, '700', 'end', true) +
        txt(135, 68, 'D', 10, C_TEXT, '700') +
        txt(214, 30, 'Central fringe O', 10, C_TEXT, '600', 'start') +
        txt(214, 46, '(Fringe width β)', 10, C_MUTED, '600', 'start') +
        // Setup 2 (middle)
        slitBarrier(65, 86, 140, 102, 126, 4) +
        seg(205, 86, 205, 140, C_WIRE, 1.6) +
        `<rect x="82" y="92" width="7" height="20" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.3"/>` +
        seg(65, 114, 205, 114, C_MUTED, 1, '3 2') +
        dot(205, 98, 2.5, C_BLUE) +
        txt(96, 94, 'mica (t=1.8 μm, μ=1.6)', 9.5, C_BLUE, '600', 'start') +
        txt(135, 146, 'D', 10, C_TEXT, '700') +
        txt(214, 102, 'Central fringe (shifted y)', 10, C_TEXT, '600', 'start') +
        txt(214, 118, 'O  (Fringe width β)', 10, C_MUTED, '600', 'start') +
        // Setup 3 (bottom)
        slitBarrier(65, 162, 212, 176, 198, 4) +
        seg(260, 162, 260, 212, C_WIRE, 1.6) +
        seg(65, 187, 260, 187, C_MUTED, 1, '3 2') +
        txt(162, 218, '2D', 10, C_TEXT, '700') +
        txt(268, 182, 'Central fringe', 10, C_TEXT, '600', 'start') +
        txt(268, 197, "(Fringe width β')", 10, C_MUTED, '600', 'start'),
      390,
      230
    ),
    imageName: 'wo_q173_setups.svg',
  },

  // Q179: Parallel glass slab with incident ray at A, reflected AB, refracted AC, emerging A'B'
  179: {
    image: svgDataUri(
      DEFS +
        `<rect x="45" y="72" width="265" height="68" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.6"/>` +
        // Normals at A, C, A'
        seg(105, 36, 105, 162, C_MUTED, 1.1, '4 3') +
        seg(162, 62, 162, 162, C_MUTED, 1.1, '4 3') +
        seg(218, 36, 218, 162, C_MUTED, 1.1, '4 3') +
        // Rays
        arrow(62, 24, 105, 72, C_BLUE, 1.6) +
        arrow(105, 72, 148, 24, C_BLUE, 1.6) +
        arrow(105, 72, 162, 140, C_BLUE, 1.6) +
        arrow(162, 140, 218, 72, C_BLUE, 1.6) +
        arrow(218, 72, 260, 24, C_BLUE, 1.6) +
        arrow(162, 140, 192, 174, C_BLUE, 1.4) +
        arrow(218, 72, 254, 114, C_BLUE, 1.4) +
        txt(92, 70, 'A', 12, C_TEXT, '700', 'end') +
        txt(155, 28, 'B', 12, C_TEXT, '700', 'start') +
        txt(206, 68, "A'", 12, C_TEXT, '700', 'end') +
        txt(268, 28, "B'", 12, C_TEXT, '700', 'start') +
        txt(152, 156, 'C', 12, C_TEXT, '700', 'end') +
        txt(198, 176, "C'", 12, C_TEXT, '700', 'start'),
      350,
      190
    ),
    imageName: 'wo_q179_slab.svg',
  },

  // Q180: Building (height 10 m) & tower (height 40 m) across 50 m wide river
  180: {
    image: svgDataUri(
      DEFS +
        // Building left & Tower right
        `<rect x="42" y="108" width="24" height="58" fill="#e2e8f0" stroke="${C_WIRE}" stroke-width="1.6"/>` +
        `<rect x="288" y="34" width="24" height="132" fill="#e2e8f0" stroke="${C_WIRE}" stroke-width="1.6"/>` +
        // Water surface
        seg(32, 166, 326, 166, C_BLUE, 2) +
        // Reflection path
        dot(42, 108, 3, C_TEXT) +
        dot(288, 92, 3, C_BLUE) +
        arrow(288, 92, 145, 166, C_BLUE, 1.5) +
        arrow(145, 166, 66, 108, C_BLUE, 1.5) +
        // Dimensions
        arrow(28, 108, 28, 166, C_TEXT, 1.1, true) +
        txt(22, 140, '10 m', 10.5, C_TEXT, '700', 'end') +
        arrow(326, 34, 326, 166, C_TEXT, 1.1, true) +
        txt(332, 102, '40 m', 10.5, C_TEXT, '700', 'start') +
        arrow(274, 92, 274, 166, C_TEXT, 1.1, true) +
        txt(267, 134, 'Y', 11, C_TEXT, '700', 'end', true) +
        arrow(66, 152, 145, 152, C_TEXT, 1.1, true) +
        txt(105, 146, 'X', 11, C_TEXT, '700', 'middle', true) +
        arrow(66, 182, 288, 182, C_TEXT, 1.1, true) +
        txt(177, 196, '50 m', 11, C_TEXT, '700') +
        txt(279, 84, 'L', 11, C_BLUE, '700', 'end'),
      370,
      208
    ),
    imageName: 'wo_q180_river_tower.svg',
  },

  // Q182: Axial point sources S1, S2 separated by d perpendicular to Screen at distance D
  182: {
    image: svgDataUri(
      DEFS +
        seg(220, 26, 220, 178, C_WIRE, 2) +
        seg(40, 102, 220, 102, C_MUTED, 1.2, '4 3') +
        dot(72, 102, 3.5, C_BLUE) +
        dot(118, 102, 3.5, C_BLUE) +
        arrow(74, 84, 116, 84, C_TEXT, 1.2, true) +
        txt(95, 78, 'd', 12, C_TEXT, '700', 'middle', true) +
        arrow(120, 152, 218, 152, C_TEXT, 1.2, true) +
        txt(169, 146, 'D', 12, C_TEXT, '700', 'middle', true) +
        txt(72, 120, 'S₁', 12, C_TEXT, '700') +
        txt(118, 120, 'S₂', 12, C_TEXT, '700') +
        txt(234, 106, 'Screen', 13, C_TEXT, '700', 'start'),
      320,
      195
    ),
    imageName: 'wo_q182_axial_sources.svg',
  },
};
