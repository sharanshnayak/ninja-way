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

function dot(cx: number, cy: number, r = 3, fill = C_WIRE): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

export const VECTOR_ALGEBRA_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  // Q12: Five coplanar forces OP, OQ, OR, OS, OT from origin O
  12: {
    image: svgDataUri(
      DEFS +
        // Coordinate axes (x'-x and y'-y) centered at (165, 118)
        arrow(165, 118, 285, 118, C_MUTED, 1.3) +
        arrow(165, 118, 45, 118, C_MUTED, 1.3) +
        arrow(165, 118, 165, 22, C_MUTED, 1.3) +
        arrow(165, 118, 165, 210, C_MUTED, 1.3) +
        txt(294, 122, 'x', 11, C_MUTED, '700', 'start', true) +
        txt(36, 122, "x'", 11, C_MUTED, '700', 'end', true) +
        txt(165, 15, 'y', 11, C_MUTED, '700', 'middle', true) +
        txt(165, 224, "y'", 11, C_MUTED, '700', 'middle', true) +
        txt(154, 134, 'O', 11, C_TEXT, '700') +
        // OP: 20 N at 30° right of +y (60° above +x)
        arrow(165, 118, 210, 40, C_BLUE, 1.8) +
        txt(216, 36, 'P (20 N)', 11, C_TEXT, '700', 'start') +
        txt(179, 78, '30°', 10, C_TEXT, '600') +
        // OQ: 10 N at 30° above +x
        arrow(165, 118, 248, 70, C_BLUE, 1.8) +
        txt(254, 68, 'Q (10 N)', 11, C_TEXT, '700', 'start') +
        txt(214, 108, '30°', 10, C_TEXT, '600') +
        // OR: 20 N at 45° below +x
        arrow(165, 118, 225, 178, C_BLUE, 1.8) +
        txt(232, 184, 'R (20 N)', 11, C_TEXT, '700', 'start') +
        txt(206, 138, '45°', 10, C_TEXT, '600') +
        // OS: 15 N at 45° below -x
        arrow(165, 118, 108, 175, C_BLUE, 1.8) +
        txt(102, 186, 'S (15 N)', 11, C_TEXT, '700', 'end') +
        txt(122, 138, '45°', 10, C_TEXT, '600') +
        // OT: 15 N at 60° above -x
        arrow(165, 118, 116, 42, C_BLUE, 1.8) +
        txt(110, 38, 'T (15 N)', 11, C_TEXT, '700', 'end') +
        txt(126, 98, '60°', 10, C_TEXT, '600'),
      340,
      235
    ),
    imageName: 'vec_q012_forces.svg',
  },

  // Q13: Vector triangle for angle β between A and (A - B)
  13: {
    image: svgDataUri(
      DEFS +
        // Tail at (60, 105), tip of A at (190, 90)
        arrow(60, 105, 188, 90, C_WIRE, 1.8) +
        // B going up-right from tip (190, 90) to (255, 25)
        arrow(190, 90, 255, 25, C_BLUE, 1.8) +
        // -B going down-left from (190, 90) to (125, 155)
        arrow(190, 90, 125, 155, C_BLUE, 1.8) +
        // Resultant A - B from (60, 105) to (125, 155)
        arrow(60, 105, 123, 154, C_WIRE, 1.8) +
        // Side closing from (60, 105) to (255, 25) as in PDF diagram
        arrow(60, 105, 252, 26, C_MUTED, 1.3) +
        // Angle arcs
        `<path d="M 164 93 A 26 26 0 0 1 208 72" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(178, 72, '120°', 11, C_TEXT, '700', 'end') +
        `<path d="M 86 102 A 26 26 0 0 1 82 122" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(96, 120, 'β', 12, C_TEXT, '700', 'start', true) +
        txt(124, 90, 'A⃗', 13, C_TEXT, '700') +
        txt(236, 62, 'B⃗', 13, C_BLUE, '700', 'start') +
        txt(172, 134, '−B⃗', 13, C_BLUE, '700', 'start'),
      320,
      180
    ),
    imageName: 'vec_q013_triangle.svg',
  },

  // Q14: Equal magnitude vectors OA (30°), OB (-60°), OC (135°)
  14: {
    image: svgDataUri(
      DEFS +
        // Axes
        seg(55, 125, 265, 125, C_MUTED, 1.2, '4 3') +
        arrow(150, 175, 150, 22, C_MUTED, 1.3) +
        txt(140, 26, 'y', 12, C_TEXT, '700', 'end', true) +
        txt(272, 129, 'x', 12, C_TEXT, '700', 'start', true) +
        txt(140, 142, 'O', 12, C_TEXT, '700') +
        // OA at 30° above +x
        arrow(150, 125, 236, 75, C_BLUE, 1.8) +
        txt(245, 74, 'A', 12, C_TEXT, '700', 'start') +
        txt(206, 114, '30°', 11, C_TEXT, '600') +
        // OB at 60° below +x
        arrow(150, 125, 200, 210, C_BLUE, 1.8) +
        txt(208, 214, 'B', 12, C_TEXT, '700', 'start') +
        txt(190, 144, '60°', 11, C_TEXT, '600') +
        // OC at 45° above -x
        arrow(150, 125, 78, 53, C_BLUE, 1.8) +
        txt(70, 48, 'C', 12, C_TEXT, '700', 'end') +
        txt(106, 114, '45°', 11, C_TEXT, '600'),
      320,
      230
    ),
    imageName: 'vec_q014_vectors.svg',
  },

  // Q15: Semi-circular arc with diameter AD, centre O, and chords AB = BC = CD
  15: {
    image: svgDataUri(
      DEFS +
        `<path d="M 65 45 A 115 115 0 0 0 295 45 Z" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.7"/>` +
        seg(180, 45, 122, 144, C_WIRE, 1.4) +
        seg(180, 45, 238, 144, C_WIRE, 1.4) +
        dot(180, 45, 3, C_BLUE) +
        txt(180, 34, 'O', 13, C_TEXT, '700') +
        txt(52, 49, 'A', 13, C_TEXT, '700', 'end') +
        txt(308, 49, 'D', 13, C_TEXT, '700', 'start') +
        txt(112, 162, 'B', 13, C_TEXT, '700', 'end') +
        txt(248, 162, 'C', 13, C_TEXT, '700', 'start'),
      360,
      180
    ),
    imageName: 'vec_q015_semicircle.svg',
  },

  // Q17: Match List I with List II vector triangles (i), (ii), (iii), (iv)
  17: {
    image: svgDataUri(
      DEFS +
        // Outer table frame
        `<rect x="12" y="8" width="376" height="264" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>` +
        seg(175, 8, 175, 272, '#cbd5e1', 1.2) +
        seg(12, 34, 388, 34, '#cbd5e1', 1.2) +
        seg(12, 94, 388, 94, '#cbd5e1', 1.1) +
        seg(12, 154, 388, 154, '#cbd5e1', 1.1) +
        seg(12, 214, 388, 214, '#cbd5e1', 1.1) +
        txt(93, 25, 'List I', 12, C_TEXT, '700') +
        txt(281, 25, 'List II', 12, C_TEXT, '700') +
        // List I items
        txt(24, 68, '(a) C⃗ − A⃗ − B⃗ = 0', 12, C_TEXT, '600', 'start') +
        txt(24, 128, '(b) A⃗ − C⃗ − B⃗ = 0', 12, C_TEXT, '600', 'start') +
        txt(24, 188, '(c) B⃗ − A⃗ − C⃗ = 0', 12, C_TEXT, '600', 'start') +
        txt(24, 248, '(d) A⃗ + B⃗ = −C⃗', 12, C_TEXT, '600', 'start') +
        // List II (i): B = A + C -> A up, C right, B up-right
        txt(192, 68, '(i)', 11, C_TEXT, '700', 'start') +
        arrow(248, 84, 248, 46, C_BLUE, 1.5) +
        arrow(248, 46, 304, 46, C_BLUE, 1.5) +
        arrow(248, 84, 304, 46, C_BLUE, 1.5) +
        txt(236, 70, 'A⃗', 10.5, C_TEXT, '700', 'end') +
        txt(276, 42, 'C⃗', 10.5, C_TEXT, '700') +
        txt(284, 76, 'B⃗', 10.5, C_TEXT, '700', 'start') +
        // List II (ii): A + B + C = 0 cyclic -> C up-right, B down, A left
        txt(192, 128, '(ii)', 11, C_TEXT, '700', 'start') +
        arrow(248, 144, 304, 106, C_BLUE, 1.5) +
        arrow(304, 106, 304, 144, C_BLUE, 1.5) +
        arrow(304, 144, 248, 144, C_BLUE, 1.5) +
        txt(266, 120, 'C⃗', 10.5, C_TEXT, '700', 'end') +
        txt(316, 128, 'B⃗', 10.5, C_TEXT, '700', 'start') +
        txt(276, 152, 'A⃗', 10.5, C_TEXT, '700') +
        // List II (iii): A = B + C -> A up, B up-right, C left
        txt(192, 188, '(iii)', 11, C_TEXT, '700', 'start') +
        arrow(248, 204, 248, 166, C_BLUE, 1.5) +
        arrow(248, 204, 304, 166, C_BLUE, 1.5) +
        arrow(304, 166, 248, 166, C_BLUE, 1.5) +
        txt(236, 190, 'A⃗', 10.5, C_TEXT, '700', 'end') +
        txt(276, 162, 'C⃗', 10.5, C_TEXT, '700') +
        txt(284, 196, 'B⃗', 10.5, C_TEXT, '700', 'start') +
        // List II (iv): C = A + B -> C up, B up-right, A left
        txt(192, 248, '(iv)', 11, C_TEXT, '700', 'start') +
        arrow(248, 264, 248, 226, C_BLUE, 1.5) +
        arrow(248, 264, 304, 226, C_BLUE, 1.5) +
        arrow(304, 226, 248, 226, C_BLUE, 1.5) +
        txt(236, 250, 'C⃗', 10.5, C_TEXT, '700', 'end') +
        txt(276, 222, 'A⃗', 10.5, C_TEXT, '700') +
        txt(284, 256, 'B⃗', 10.5, C_TEXT, '700', 'start'),
      400,
      280
    ),
    imageName: 'vec_q017_match_triangles.svg',
  },

  // Q21: Regular octagon ABCDEFGH with center O
  21: {
    image: svgDataUri(
      DEFS +
        `<polygon points="135,34 185,34 220,69 220,119 185,154 135,154 100,119 100,69" fill="#f8fafc" stroke="${C_WIRE}" stroke-width="1.8"/>` +
        dot(160, 94, 3.2, C_BLUE) +
        txt(171, 98, 'O', 12, C_TEXT, '700', 'start') +
        txt(131, 26, 'A', 12, C_TEXT, '700') +
        txt(189, 26, 'B', 12, C_TEXT, '700') +
        txt(232, 72, 'C', 12, C_TEXT, '700', 'start') +
        txt(232, 124, 'D', 12, C_TEXT, '700', 'start') +
        txt(189, 170, 'E', 12, C_TEXT, '700') +
        txt(131, 170, 'F', 12, C_TEXT, '700') +
        txt(88, 124, 'G', 12, C_TEXT, '700', 'end') +
        txt(88, 72, 'H', 12, C_TEXT, '700', 'end'),
      320,
      185
    ),
    imageName: 'vec_q021_octagon.svg',
  },

  // Q25: Cube of side a with origin O, axes x(OD), y(OF), z(OB), vertices A, B, D, E, F, G, H
  25: {
    image: svgDataUri(
      DEFS +
        // Origin O(125, 138), B(125, 58), F(215, 138), E(215, 58) -> back face BEFO
        // Front offset (-48, 36): D(77, 174), A(77, 94), H(167, 94), G(167, 174)
        // Hidden edges from O
        seg(125, 138, 125, 58, C_MUTED, 1.3, '4 3') +
        seg(125, 138, 215, 138, C_MUTED, 1.3, '4 3') +
        seg(125, 138, 77, 174, C_MUTED, 1.3, '4 3') +
        // Axes arrows extending from O
        arrow(125, 58, 125, 18, C_BLUE, 1.4) +
        arrow(215, 138, 262, 138, C_BLUE, 1.4) +
        arrow(77, 174, 48, 196, C_BLUE, 1.4) +
        // Visible cube edges
        `<polygon points="77,94 167,94 167,174 77,174" fill="none" stroke="${C_WIRE}" stroke-width="1.7"/>` +
        seg(77, 94, 125, 58, C_WIRE, 1.7) +
        seg(167, 94, 215, 58, C_WIRE, 1.7) +
        seg(167, 174, 215, 138, C_WIRE, 1.7) +
        seg(125, 58, 215, 58, C_WIRE, 1.7) +
        seg(215, 58, 215, 138, C_WIRE, 1.7) +
        // Labels
        txt(136, 132, 'O', 11, C_TEXT, '700', 'start') +
        txt(118, 52, 'B', 12, C_TEXT, '700', 'end') +
        txt(222, 54, 'E', 12, C_TEXT, '700', 'start') +
        txt(224, 132, 'F', 12, C_TEXT, '700', 'start') +
        txt(68, 92, 'A', 12, C_TEXT, '700', 'end') +
        txt(176, 98, 'H', 12, C_TEXT, '700', 'start') +
        txt(176, 178, 'G', 12, C_TEXT, '700', 'start') +
        txt(82, 192, 'D', 12, C_TEXT, '700') +
        txt(135, 22, 'z', 12, C_BLUE, '700', 'start', true) +
        txt(268, 142, 'y', 12, C_BLUE, '700', 'start', true) +
        txt(40, 200, 'x', 12, C_BLUE, '700', 'end', true) +
        txt(122, 190, 'a', 11, C_TEXT, '600', 'middle', true) +
        txt(228, 102, 'a', 11, C_TEXT, '600', 'start', true),
      310,
      215
    ),
    imageName: 'vec_q025_cube.svg',
  },

  // Q33: Circle with center O and vectors OP (0°), OQ (90°), OR (-45°)
  33: {
    image: svgDataUri(
      DEFS +
        `<circle cx="150" cy="105" r="68" fill="#f8fafc" stroke="${C_BLUE}" stroke-width="1.5"/>` +
        arrow(150, 105, 218, 105, C_WIRE, 1.7) +
        arrow(150, 105, 150, 37, C_WIRE, 1.7) +
        arrow(150, 105, 198, 153, C_WIRE, 1.7) +
        `<rect x="150" y="93" width="12" height="12" fill="none" stroke="${C_TEXT}" stroke-width="1.1"/>` +
        txt(167, 87, '90°', 10.5, C_TEXT, '700', 'start') +
        `<path d="M 176 105 A 26 26 0 0 1 168 123" fill="none" stroke="${C_TEXT}" stroke-width="1.1"/>` +
        txt(184, 122, '45°', 10.5, C_TEXT, '700', 'start') +
        txt(140, 114, 'O', 12, C_TEXT, '700', 'end') +
        txt(228, 109, 'P', 12, C_TEXT, '700', 'start') +
        txt(150, 28, 'Q', 12, C_TEXT, '700') +
        txt(206, 165, 'R', 12, C_TEXT, '700', 'start'),
      300,
      200
    ),
    imageName: 'vec_q033_circle_vectors.svg',
  },

  // Q42: Truss frame AB, AC fixed to vertical wall on right with downward force P at A
  42: {
    image: svgDataUri(
      DEFS +
        // Vertical wall on right
        seg(220, 22, 220, 210, C_WIRE, 2) +
        `<rect x="220" y="22" width="10" height="188" fill="url(#hatch)"/>` +
        // Joint A at (95, 72), B at (220, 118), C at (220, 190)
        seg(95, 72, 220, 118, C_BLUE, 2) +
        seg(95, 72, 220, 190, C_BLUE, 2) +
        dot(95, 72, 3.2, C_TEXT) +
        // Downward force P at A
        arrow(95, 72, 95, 134, C_WIRE, 1.8) +
        txt(82, 128, 'P⃗', 13, C_TEXT, '700', 'end') +
        txt(86, 66, 'A', 12, C_TEXT, '700', 'end') +
        txt(238, 122, 'B', 12, C_TEXT, '700', 'start') +
        txt(238, 192, 'C', 12, C_TEXT, '700', 'start') +
        // Angle 70° at B between AB and upward wall
        `<path d="M 220 92 A 26 26 0 0 0 196 109" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(206, 86, '70°', 11, C_TEXT, '700', 'end') +
        // Angle 145° at C between AC and downward vertical extension
        seg(220, 190, 220, 220, C_MUTED, 1.2, '3 3') +
        `<path d="M 220 212 A 22 22 0 0 1 200 179" fill="none" stroke="${C_TEXT}" stroke-width="1.2"/>` +
        txt(186, 206, '145°', 11, C_TEXT, '700', 'end'),
      320,
      230
    ),
    imageName: 'vec_q042_frame.svg',
  },
};
