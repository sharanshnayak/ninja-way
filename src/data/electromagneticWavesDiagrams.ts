function svgDataUri(body: string, width = 360, height = 190): string {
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

const C_BLUE = '#2563eb';
const C_TEXT = '#0f172a';
const C_MUTED = '#64748b';

function seg(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = C_BLUE,
  sw = 1.8,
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
  color = C_BLUE,
  sw = 1.8
): string {
  const m = color === C_BLUE ? 'url(#arrBlue)' : 'url(#arr)';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" marker-end="${m}" stroke-linecap="round"/>`;
}

function txt(
  x: number,
  y: number,
  t: string,
  size = 13,
  fill = C_TEXT,
  weight = '600',
  anchor = 'middle',
  italic = false
): string {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}"${
    italic ? ' font-style="italic"' : ''
  } text-anchor="${anchor}" fill="${fill}">${t}</text>`;
}

export interface DiagramAsset {
  image: string;
  imageName: string;
}

// Q68: Three vertical media regions (Air -> Medium 1 -> Medium 2)
const Q068_SVG = svgDataUri(
  DEFS +
    // Shaded slight tint for Medium 1 & Medium 2
    `<rect x="115" y="18" width="110" height="154" fill="#eff6ff" opacity="0.55"/>` +
    `<rect x="225" y="18" width="115" height="154" fill="#dbeafe" opacity="0.45"/>` +
    // Vertical boundaries
    seg(115, 18, 115, 172, C_BLUE, 2.2) +
    seg(225, 18, 225, 172, C_BLUE, 2.2) +
    // Medium headers
    txt(66, 44, 'Air', 15, C_BLUE, '700') +
    txt(170, 44, 'Medium 1', 15, C_BLUE, '700') +
    txt(282, 44, 'Medium 2', 15, C_BLUE, '700') +
    // Material parameters
    txt(170, 82, 'μᵣ = 1', 14, C_BLUE, '600') +
    txt(170, 108, 'εᵣ = 4', 14, C_BLUE, '600') +
    txt(282, 82, 'μᵣ = 1', 14, C_BLUE, '600') +
    txt(282, 108, 'εᵣ = 9', 14, C_BLUE, '600') +
    // Horizontal wave propagation axis with arrows in each medium
    arrow(24, 134, 108, 134, C_BLUE, 2) +
    arrow(115, 134, 218, 134, C_BLUE, 2) +
    arrow(225, 134, 336, 134, C_BLUE, 2) +
    // Speed labels below arrows
    txt(66, 158, 'c', 15, C_TEXT, '700', 'middle', true) +
    txt(170, 158, 'v₁', 15, C_TEXT, '700', 'middle', true) +
    txt(282, 158, 'v₂', 15, C_TEXT, '700', 'middle', true) +
    txt(180, 182, 'Electromagnetic wave propagation across media', 10, C_MUTED, '500'),
  360,
  190
);

export const ELECTROMAGNETIC_WAVES_DIAGRAMS: Record<number, DiagramAsset> = {
  68: { image: Q068_SVG, imageName: 'emw_q068_three_media.svg' },
};
