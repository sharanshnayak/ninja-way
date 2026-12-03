function svgDataUri(body: string, width = 360, height = 200): string {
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

function beatCurvePath(
  x0: number,
  y0: number,
  w: number,
  amp: number,
  lobesOverWidth: number,
  phaseShift: number,
  sign: 1 | -1
): string {
  const pts: string[] = [];
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = x0 + f * w;
    const env = Math.abs(Math.sin(Math.PI * lobesOverWidth * f + phaseShift));
    const y = y0 + sign * amp * env;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export interface DiagramAsset {
  image: string;
  imageName: string;
}

// Q4: Two loudspeakers L1, L2 separated by 10 m; observer moves 25 m along AB at 40 m distance
const Q004_SVG = svgDataUri(
  DEFS +
    // Vertical line L1-L2
    seg(80, 62, 80, 152, C_BLUE, 1.5, '4 3') +
    dot(80, 62, 4, C_BLUE) +
    dot(80, 152, 4, C_BLUE) +
    txt(80, 50, 'L₁', 14, C_BLUE, '700', 'middle', true) +
    txt(80, 170, 'L₂', 14, C_BLUE, '700', 'middle', true) +
    // 10 m dimension on left
    arrow(62, 65, 62, 149, C_TEXT, 1.3, true) +
    txt(54, 111, '10 m', 12, C_TEXT, '600', 'end') +
    // Horizontal midpoint line to A
    seg(80, 107, 250, 107, C_BLUE, 1.5, '4 3') +
    arrow(84, 121, 246, 121, C_TEXT, 1.3, true) +
    txt(165, 136, '40 m', 12, C_TEXT, '600') +
    // Vertical path AB
    seg(250, 26, 250, 152, C_BLUE, 1.7) +
    dot(250, 107, 3.2, C_BLUE) +
    dot(250, 26, 3.2, C_BLUE) +
    txt(250, 18, 'B', 14, C_BLUE, '700', 'middle', true) +
    txt(238, 103, 'A', 14, C_BLUE, '700', 'end', true) +
    // 25 m dimension on right of AB
    arrow(272, 28, 272, 105, C_TEXT, 1.3, true) +
    txt(280, 70, '25 m', 12, C_TEXT, '600', 'start'),
  340,
  190
);

// Q74: Two coherent sources S1, S2 (1.5 m apart); listener moves on circle of radius 2 m centered at S2
const Q074_EXACT_SVG = svgDataUri(
  DEFS +
    seg(65, 105, 65, 185, C_WIRE, 1.8) +
    dot(65, 105, 3, C_WIRE) +
    dot(65, 185, 3, C_WIRE) +
    txt(54, 108, 'S₂', 12, C_TEXT, '700', 'end') +
    txt(54, 188, 'S₁', 12, C_TEXT, '700', 'end') +
    txt(46, 148, '1.5 m', 11, C_TEXT, '600', 'end') +
    seg(65, 105, 205, 105, C_WIRE, 1.7) +
    dot(205, 105, 3.2, C_WIRE) +
    txt(214, 109, 'L', 12, C_TEXT, '700', 'start') +
    txt(140, 120, '2 m', 11, C_TEXT, '600') +
    `<path d="M 205 105 A 140 140 0 0 0 154 24" fill="none" stroke="${C_WIRE}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    // Point on circle: theta = 42 deg => x = 65 + 140*cos(42)=169, y = 105 - 140*sin(42)=11.3? Let's use theta=30 deg: x=65+121.2=186.2, y=105-70=35
    `<path d="M 186.2 35 A 140 140 0 0 1 205 105" fill="none" stroke="${C_BLUE}" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    seg(65, 105, 186.2, 35, C_WIRE, 1.5) +
    seg(65, 185, 186.2, 35, C_WIRE, 1.5) +
    dot(186.2, 35, 3.2, C_BLUE) +
    txt(118, 63, '2 m', 11, C_TEXT, '600') +
    txt(136, 128, 'd', 12, C_TEXT, '700', 'start', true),
  280,
  205
);

// Q86: Snapshot of y = A sin(kx - wt + phi) at t = 0 => y = -A sin(kx) (passes through origin downward)
function q086Svg(): string {
  const pts: string[] = [];
  const xStart = 45;
  const xEnd = 305;
  const lambda = 104;
  for (let i = 0; i <= 110; i++) {
    const x = xStart + ((xEnd - xStart) * i) / 110;
    const physY = -56 * Math.sin((2 * Math.PI * (x - 175)) / lambda);
    const svgY = 100 - physY;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${svgY.toFixed(1)}`);
  }
  return svgDataUri(
    DEFS +
      arrow(28, 100, 326, 100, C_TEXT, 1.5) +
      arrow(175, 178, 175, 18, C_TEXT, 1.5) +
      txt(334, 104, 'x', 13, C_TEXT, '700', 'start', true) +
      txt(186, 26, 'y', 13, C_TEXT, '700', 'start', true) +
      `<path d="${pts.join(' ')}" fill="none" stroke="${C_WIRE}" stroke-width="1.9"/>` +
      seg(136, 44, 190, 44, C_MUTED, 1.1, '3 2') +
      arrow(187, 46, 187, 98, C_TEXT, 1.2, true) +
      txt(198, 76, 'A', 12, C_TEXT, '700'),
    360,
    195
  );
}

// Q87: Four beat envelope plots (A)-(D) for 9 Hz and 11 Hz (f_beat = 2 Hz => period 0.5 s between nodes => 4 lobes in 2s)
function beatSubPlot(
  ox: number,
  oy: number,
  label: string,
  lobes: number,
  phaseShift: number
): string {
  const pw = 132;
  const x0 = ox + 22;
  const y0 = oy + 40;
  return (
    txt(ox + 6, oy + 14, label, 11, C_TEXT, '700', 'start') +
    // Axes
    arrow(x0, oy + 72, x0, oy + 6, C_TEXT, 1.2) +
    arrow(x0 - 8, y0, x0 + pw + 12, y0, C_TEXT, 1.2) +
    txt(x0 - 8, oy + 12, 'y', 10, C_TEXT, '600', 'end', true) +
    txt(x0 - 6, y0 - 4, '0', 9, C_TEXT, '600', 'end') +
    txt(x0 + pw + 16, y0 + 3, 't(s)', 10, C_TEXT, '600', 'start') +
    // Reference horizontal envelope bounds & tick marks at t = 1 and t = 2
    seg(x0, y0 - 20, x0 + pw - 10, y0 - 20, C_MUTED, 0.9) +
    seg(x0, y0 + 20, x0 + pw - 10, y0 + 20, C_MUTED, 0.9) +
    seg(x0 + 52, y0 - 22, x0 + 52, y0 + 22, C_MUTED, 0.9) +
    seg(x0 + 104, y0 - 22, x0 + 104, y0 + 22, C_MUTED, 0.9) +
    txt(x0 + 52, y0 + 33, '1', 9, C_TEXT, '600') +
    txt(x0 + 104, y0 + 33, '2', 9, C_TEXT, '600') +
    // Upper and lower beat envelopes over 2 s (= 104 px) -> extends slightly past t=2 to 116 px
    `<path d="${beatCurvePath(x0, y0, 104, 20, lobes, phaseShift, -1)}" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>` +
    `<path d="${beatCurvePath(x0, y0, 104, 20, lobes, phaseShift, 1)}" fill="none" stroke="${C_BLUE}" stroke-width="1.5"/>`
  );
}

const Q087_SVG = svgDataUri(
  DEFS +
    beatSubPlot(8, 6, '(A)', 1, Math.PI / 2) + // node at t = 1
    beatSubPlot(190, 6, '(B)', 1, 0) + // nodes at t = 0 and 2, antinode at t = 1
    beatSubPlot(8, 108, '(C)', 4, 0) + // 4 lobes in 2 s (f_beat = 2 Hz, correct)
    beatSubPlot(190, 108, '(D)', 3, 0), // 3 lobes in 2 s
  372,
  210
);

// Q91: Composite wire (A thin radius r, B thick radius 2r), each length L between rigid walls
const Q091_SVG = svgDataUri(
  DEFS +
    `<rect x="38" y="34" width="12" height="72" fill="url(#hatch)" stroke="${C_WIRE}" stroke-width="1.4"/>` +
    `<rect x="310" y="34" width="12" height="72" fill="url(#hatch)" stroke="${C_WIRE}" stroke-width="1.4"/>` +
    // Thin wire A
    `<rect x="50" y="68" width="130" height="4" fill="#cbd5e1" stroke="${C_WIRE}" stroke-width="1.3"/>` +
    // Thick wire B
    `<rect x="180" y="65" width="130" height="10" fill="#94a3b8" stroke="${C_WIRE}" stroke-width="1.3"/>` +
    // Labels A and B
    txt(115, 52, 'A', 14, C_TEXT, '700') +
    txt(245, 52, 'B', 14, C_TEXT, '700') +
    // Length L dimensions
    seg(180, 78, 180, 96, C_MUTED, 1.1, '3 2') +
    arrow(52, 90, 178, 90, C_TEXT, 1.2, true) +
    arrow(182, 90, 308, 90, C_TEXT, 1.2, true) +
    `<rect x="106" y="83" width="18" height="13" fill="#ffffff"/>` +
    `<rect x="236" y="83" width="18" height="13" fill="#ffffff"/>` +
    txt(115, 94, 'L', 12, C_TEXT, '700', 'middle', true) +
    txt(245, 94, 'L', 12, C_TEXT, '700', 'middle', true),
  360,
  130
);

// Q102: Sonometer composite wire W1 (rho1) + O + W2 (rho2) on two bridges with pulley & mass
const Q102_SVG = svgDataUri(
  DEFS +
    // Left wall & base
    `<rect x="24" y="42" width="10" height="62" fill="url(#hatch)" stroke="${C_BLUE}" stroke-width="1.3"/>` +
    seg(34, 98, 290, 98, C_BLUE, 1.8) +
    // Left and right triangular bridges
    `<polygon points="74,98 84,74 94,98" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.5"/>` +
    `<polygon points="244,98 254,74 264,98" fill="#dbeafe" stroke="${C_BLUE}" stroke-width="1.5"/>` +
    // Pulley at right
    `<circle cx="294" cy="84" r="11" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.5"/>` +
    dot(294, 84, 2.5, C_BLUE) +
    // Wire from wall -> bridges -> pulley -> hanging mass
    seg(34, 74, 294, 73, C_BLUE, 2.2) +
    seg(305, 84, 305, 118, C_BLUE, 1.8) +
    `<rect x="291" y="118" width="28" height="24" fill="#eff6ff" stroke="${C_BLUE}" stroke-width="1.5"/>` +
    // Joint O at midpoint x = 169
    dot(169, 73.5, 3.6, C_TEXT) +
    txt(126, 56, 'ρ₁', 14, C_BLUE, '700', 'middle', true) +
    txt(212, 56, 'ρ₂', 14, C_BLUE, '700', 'middle', true) +
    txt(126, 91, 'W₁', 13, C_BLUE, '700') +
    txt(169, 91, 'O', 13, C_TEXT, '700') +
    txt(212, 91, 'W₂', 13, C_BLUE, '700'),
  350,
  160
);

// Q153: Four Doppler frequency-time plots (A)-(D) around (t0, nu0)
function dopplerTimeSubPlot(
  ox: number,
  oy: number,
  label: string,
  curvePath: string
): string {
  const x0 = ox + 28;
  const y0 = oy + 76;
  const xMid = x0 + 56;
  const yNu0 = oy + 42;
  return (
    txt(ox + 4, oy + 14, label, 11, C_TEXT, '700', 'start') +
    arrow(x0, y0, x0, oy + 8, C_TEXT, 1.2) +
    arrow(x0, y0, x0 + 118, y0, C_TEXT, 1.2) +
    txt(x0 - 6, oy + 14, 'ν', 11, C_TEXT, '600', 'end', true) +
    txt(x0 - 5, yNu0 + 4, 'ν₀', 10, C_TEXT, '600', 'end') +
    txt(xMid, y0 + 13, 't₀', 10, C_TEXT, '600') +
    txt(x0 + 114, y0 + 13, 't', 11, C_TEXT, '600', 'start', true) +
    // Reference dashed lines
    seg(x0, yNu0, x0 + 110, yNu0, C_MUTED, 1, '3 3') +
    seg(xMid, oy + 14, xMid, y0, C_MUTED, 1, '3 3') +
    `<path d="${curvePath}" fill="none" stroke="${C_BLUE}" stroke-width="1.8"/>`
  );
}

const Q153_SVG = svgDataUri(
  DEFS +
    // (A) Step drop at t0
    dopplerTimeSubPlot(8, 6, '(A)', 'M36,28 L92,28 L92,68 L142,68') +
    // (B) Symmetric dip below nu0 at t0
    dopplerTimeSubPlot(190, 6, '(B)', 'M218,48 C242,48 258,68 274,68 C290,68 306,48 330,48') +
    // (C) Symmetric peak above nu0 at t0
    dopplerTimeSubPlot(8, 108, '(C)', 'M36,150 C60,150 76,126 92,126 C108,126 124,150 148,150') +
    // (D) Smooth decreasing sigmoid crossing (t0, nu0)
    dopplerTimeSubPlot(190, 108, '(D)', 'M218,132 C250,132 260,144 274,150 C288,156 298,168 330,168'),
  372,
  210
);

// Q169: Two Doppler graphs (A) f vs v0 and (B) f vs 1/v0
const Q169_SVG = svgDataUri(
  DEFS +
    // Graph (A)
    arrow(36, 128, 36, 20, C_TEXT, 1.4) +
    arrow(24, 114, 152, 114, C_TEXT, 1.4) +
    txt(148, 34, '(A)', 12, C_TEXT, '700') +
    txt(27, 68, 'f', 12, C_TEXT, '700', 'end', true) +
    txt(146, 130, 'v₀', 12, C_TEXT, '700', 'end', true) +
    seg(28, 80, 36, 74, C_WIRE, 1.3, '2 2') +
    seg(36, 74, 128, 28, C_BLUE, 1.9) +
    // Graph (B)
    arrow(206, 128, 206, 20, C_TEXT, 1.4) +
    arrow(194, 114, 326, 114, C_TEXT, 1.4) +
    txt(318, 34, '(B)', 12, C_TEXT, '700') +
    txt(197, 68, 'f', 12, C_TEXT, '700', 'end', true) +
    txt(318, 134, '1/v₀', 12, C_TEXT, '700', 'end', true) +
    seg(206, 74, 298, 28, C_BLUE, 1.9),
  350,
  152
);

// Q174: Two sources A and B on a line with listener C between them
const Q174_SVG = svgDataUri(
  DEFS +
    seg(40, 46, 300, 46, C_BLUE, 2.2) +
    dot(40, 46, 4.5, C_BLUE) +
    dot(170, 46, 4.5, C_BLUE) +
    dot(300, 46, 4.5, C_BLUE) +
    txt(40, 30, 'A', 15, C_BLUE, '700') +
    txt(170, 30, 'C', 15, C_BLUE, '700') +
    txt(300, 30, 'B', 15, C_BLUE, '700'),
  340,
  78
);

export const WAVES_DIAGRAMS: Record<number, DiagramAsset> = {
  4: { image: Q004_SVG, imageName: 'wav_q004_loudspeakers.svg' },
  74: { image: Q074_EXACT_SVG, imageName: 'wav_q074_coherent_sources.svg' },
  86: { image: q086Svg(), imageName: 'wav_q086_wave_snapshot.svg' },
  87: { image: Q087_SVG, imageName: 'wav_q087_beat_patterns.svg' },
  91: { image: Q091_SVG, imageName: 'wav_q091_composite_wire.svg' },
  102: { image: Q102_SVG, imageName: 'wav_q102_sonometer_two_wires.svg' },
  153: { image: Q153_SVG, imageName: 'wav_q153_doppler_frequency_time.svg' },
  169: { image: Q169_SVG, imageName: 'wav_q169_doppler_graphs.svg' },
  174: { image: Q174_SVG, imageName: 'wav_q174_two_sources_listener.svg' },
};
