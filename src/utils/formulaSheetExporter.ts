import { FormulaSheetRecord } from '../types';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_) {
    return false;
  }
}

export function formatFormulaSheetAsText(sheet: FormulaSheetRecord): string {
  const lines: string[] = [];
  const divider = '====================================================================';
  const subDivider = '--------------------------------------------------------------------';

  lines.push(divider);
  lines.push(`NINJA WAY · JUJUTSU FORMULA SHEET`);
  lines.push(`Subject : ${sheet.subject}`);
  lines.push(`Chapter : ${sheet.chapterName}`);
  lines.push(`Generated: ${new Date(sheet.createdAt).toLocaleString()}`);
  lines.push(divider);
  lines.push('');

  if (sheet.overview) {
    lines.push('CHAPTER OVERVIEW');
    lines.push(sheet.overview);
    lines.push('');
  }

  sheet.sections.forEach((sec, secIdx) => {
    lines.push(`${secIdx + 1}. ${sec.sectionTitle.toUpperCase()}`);
    lines.push(subDivider);
    if (sec.summary) {
      lines.push(sec.summary);
      lines.push('');
    }

    sec.formulas.forEach((f, fIdx) => {
      const tag = f.isKeyFormula ? ' [HIGH-YIELD KEY FORMULA]' : '';
      lines.push(`  (${secIdx + 1}.${fIdx + 1}) ${f.name}${tag}`);
      lines.push(`      Formula      : ${f.formula}`);
      lines.push(`      Explanation  : ${f.explanation}`);
      if (f.variables && f.variables.length > 0) {
        lines.push(`      Variables    : ${f.variables.join('; ')}`);
      }
      if (f.siUnits) {
        lines.push(`      SI Units     : ${f.siUnits}`);
      }
      if (f.relationship) {
        lines.push(`      Relationship : ${f.relationship}`);
      }
      if (f.specialCases && f.specialCases.length > 0) {
        lines.push(`      Special Cases: ${f.specialCases.join(' | ')}`);
      }
      lines.push('');
    });
  });

  if (sheet.shortcutsAndTricks.length > 0) {
    lines.push('SHORTCUTS & EXAM TRICKS');
    lines.push(subDivider);
    sheet.shortcutsAndTricks.forEach((item, i) => lines.push(`  ${i + 1}. ${item}`));
    lines.push('');
  }

  if (sheet.jeeConcepts.length > 0) {
    lines.push('IMPORTANT JEE MAIN & ADVANCED CONCEPTS');
    lines.push(subDivider);
    sheet.jeeConcepts.forEach((item, i) => lines.push(`  ${i + 1}. ${item}`));
    lines.push('');
  }

  if (sheet.commonMistakes.length > 0) {
    lines.push('COMMON MISTAKES & FORMULA APPLICATION NOTES');
    lines.push(subDivider);
    sheet.commonMistakes.forEach((item, i) => lines.push(`  ${i + 1}. ${item}`));
    lines.push('');
  }

  lines.push(divider);
  lines.push('Exported from NINJA WAY · Jujutsu Formula Sheet Maker');
  return lines.join('\n');
}

function buildSafeFilename(sheet: FormulaSheetRecord, ext: 'txt' | 'pdf'): string {
  const slug = `${sheet.subject}_${sheet.chapterName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60);
  return `ninja_way_${slug || 'formula_sheet'}.${ext}`;
}

export function exportFormulaSheetAsTxt(sheet: FormulaSheetRecord): void {
  const content = formatFormulaSheetAsText(sheet);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = buildSafeFilename(sheet, 'txt');
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Converts Unicode mathematical symbols cleanly into readable WinAnsi ASCII text
 * so generated standard-font PDFs render formulas legibly in every PDF viewer.
 */
export function sanitizeForPdfWinAnsi(input: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/₀/g, '_0'], [/₁/g, '_1'], [/₂/g, '_2'], [/₃/g, '_3'], [/₄/g, '_4'],
    [/₅/g, '_5'], [/₆/g, '_6'], [/₇/g, '_7'], [/₈/g, '_8'], [/₉/g, '_9'],
    [/⁰/g, '^0'], [/¹/g, '^1'], [/²/g, '^2'], [/³/g, '^3'], [/⁴/g, '^4'],
    [/⁵/g, '^5'], [/⁶/g, '^6'], [/⁷/g, '^7'], [/⁸/g, '^8'], [/⁹/g, '^9'],
    [/⁻/g, '^-'], [/⁺/g, '^+'], [/ⁿ/g, '^n'],
    [/½/g, '1/2'], [/⅓/g, '1/3'], [/¼/g, '1/4'], [/¾/g, '3/4'],
    [/α/g, 'alpha'], [/β/g, 'beta'], [/γ/g, 'gamma'], [/δ/g, 'delta'], [/Δ/g, 'Delta'],
    [/ε/g, 'epsilon'], [/ζ/g, 'zeta'], [/η/g, 'eta'], [/θ/g, 'theta'], [/Θ/g, 'Theta'],
    [/κ/g, 'kappa'], [/λ/g, 'lambda'], [/μ/g, 'mu'], [/ν/g, 'nu'], [/ξ/g, 'xi'],
    [/π/g, 'pi'], [/Π/g, 'Pi'], [/ρ/g, 'rho'], [/σ/g, 'sigma'], [/Σ/g, 'Sum'],
    [/τ/g, 'tau'], [/φ/g, 'phi'], [/Φ/g, 'Phi'], [/χ/g, 'chi'], [/ψ/g, 'psi'],
    [/ω/g, 'omega'], [/Ω/g, 'Ohm'],
    [/√/g, 'sqrt'], [/∫/g, 'integral '], [/∑/g, 'sum '], [/∂/g, 'd'], [/∞/g, 'infinity'],
    [/→/g, '->'], [/←/g, '<-'], [/⇒/g, '=>'], [/⇔/g, '<=>'],
    [/≤/g, '<='], [/≥/g, '>='], [/≠/g, '!='], [/≈/g, '~='], [/∝/g, ' prop.to '],
    [/±/g, '+/-'], [/×/g, '*'], [/÷/g, '/'], [/·/g, '*'], [/•/g, '-'],
    [/°/g, ' deg'], [/Å/g, 'Angstrom'], [/ℏ/g, 'h_bar'],
    [/[“”]/g, '"'], [/[‘’]/g, "'"], [/[—–]/g, '-'],
  ];

  let out = input;
  for (const [pattern, rep] of replacements) {
    out = out.replace(pattern, rep);
  }
  return out.replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfLiteral(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars: number): string[] {
  const clean = sanitizeForPdfWinAnsi(text).replace(/\s+/g, ' ').trim();
  if (!clean) return [''];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (word.length > maxChars) {
      if (current) {
        lines.push(current);
        current = '';
      }
      for (let i = 0; i < word.length; i += maxChars) {
        lines.push(word.slice(i, i + maxChars));
      }
      continue;
    }
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface PdfLineSpec {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  indent?: number;
  spaceAfter?: number;
}

/**
 * Generates valid multi-page binary PDF bytes (pure TypeScript, zero external dependencies).
 */
export function buildFormulaSheetPdfBytes(sheet: FormulaSheetRecord): Uint8Array {
  const specs: PdfLineSpec[] = [];

  const pushWrapped = (
    rawText: string,
    opts: { font?: 'F1' | 'F2'; size?: number; indent?: number; spaceAfter?: number } = {}
  ) => {
    const font = opts.font || 'F1';
    const size = opts.size || 10;
    const indent = opts.indent || 0;
    const usableWidth = 510 - indent;
    const approxCharWidth = size * 0.54;
    const maxChars = Math.max(24, Math.floor(usableWidth / approxCharWidth));
    const wrapped = wrapLine(rawText, maxChars);
    wrapped.forEach((line, idx) => {
      specs.push({
        text: line,
        font,
        size,
        indent,
        spaceAfter: idx === wrapped.length - 1 ? opts.spaceAfter ?? 3 : 2,
      });
    });
  };

  pushWrapped(`NINJA WAY - JUJUTSU FORMULA SHEET`, { font: 'F2', size: 15, spaceAfter: 4 });
  pushWrapped(`Subject: ${sheet.subject}  |  Chapter: ${sheet.chapterName}`, {
    font: 'F2',
    size: 11,
    spaceAfter: 8,
  });

  if (sheet.overview) {
    pushWrapped('CHAPTER OVERVIEW', { font: 'F2', size: 11, spaceAfter: 3 });
    pushWrapped(sheet.overview, { font: 'F1', size: 10, spaceAfter: 8 });
  }

  sheet.sections.forEach((sec, sIdx) => {
    pushWrapped(`${sIdx + 1}. ${sec.sectionTitle.toUpperCase()}`, {
      font: 'F2',
      size: 11,
      spaceAfter: 3,
    });
    if (sec.summary) {
      pushWrapped(sec.summary, { font: 'F1', size: 9, indent: 8, spaceAfter: 4 });
    }
    sec.formulas.forEach((f, fIdx) => {
      const badge = f.isKeyFormula ? ' [KEY FORMULA]' : '';
      pushWrapped(`(${sIdx + 1}.${fIdx + 1}) ${f.name}${badge}`, {
        font: 'F2',
        size: 10,
        indent: 8,
        spaceAfter: 2,
      });
      pushWrapped(`Formula: ${f.formula}`, { font: 'F2', size: 10, indent: 18, spaceAfter: 2 });
      pushWrapped(`Explanation: ${f.explanation}`, { font: 'F1', size: 9, indent: 18, spaceAfter: 2 });
      if (f.variables.length > 0) {
        pushWrapped(`Variables: ${f.variables.join('; ')}`, {
          font: 'F1',
          size: 9,
          indent: 18,
          spaceAfter: 2,
        });
      }
      if (f.siUnits) {
        pushWrapped(`SI Units: ${f.siUnits}`, { font: 'F1', size: 9, indent: 18, spaceAfter: 2 });
      }
      if (f.relationship) {
        pushWrapped(`Relationship: ${f.relationship}`, {
          font: 'F1',
          size: 9,
          indent: 18,
          spaceAfter: 2,
        });
      }
      if (f.specialCases && f.specialCases.length > 0) {
        pushWrapped(`Special Cases: ${f.specialCases.join(' | ')}`, {
          font: 'F1',
          size: 9,
          indent: 18,
          spaceAfter: 6,
        });
      }
    });
  });

  if (sheet.shortcutsAndTricks.length > 0) {
    pushWrapped('SHORTCUTS & EXAM TRICKS', { font: 'F2', size: 11, spaceAfter: 4 });
    sheet.shortcutsAndTricks.forEach((item, idx) =>
      pushWrapped(`${idx + 1}. ${item}`, { font: 'F1', size: 9, indent: 8, spaceAfter: 3 })
    );
    specs.push({ text: '', font: 'F1', size: 8, spaceAfter: 5 });
  }

  if (sheet.jeeConcepts.length > 0) {
    pushWrapped('IMPORTANT JEE MAIN & ADVANCED CONCEPTS', { font: 'F2', size: 11, spaceAfter: 4 });
    sheet.jeeConcepts.forEach((item, idx) =>
      pushWrapped(`${idx + 1}. ${item}`, { font: 'F1', size: 9, indent: 8, spaceAfter: 3 })
    );
    specs.push({ text: '', font: 'F1', size: 8, spaceAfter: 5 });
  }

  if (sheet.commonMistakes.length > 0) {
    pushWrapped('COMMON MISTAKES & FORMULA APPLICATION NOTES', {
      font: 'F2',
      size: 11,
      spaceAfter: 4,
    });
    sheet.commonMistakes.forEach((item, idx) =>
      pushWrapped(`${idx + 1}. ${item}`, { font: 'F1', size: 9, indent: 8, spaceAfter: 3 })
    );
  }

  // Paginate onto Letter/A4 pages (595 x 842 pt)
  const PAGE_TOP = 795;
  const PAGE_BOTTOM = 52;
  const LEFT_MARGIN = 42;

  const pages: string[][] = [[]];
  let cursorY = PAGE_TOP;

  for (const spec of specs) {
    const lineHeight = spec.size + 4 + (spec.spaceAfter || 0);
    if (cursorY - lineHeight < PAGE_BOTTOM) {
      pages.push([]);
      cursorY = PAGE_TOP;
    }
    const pageCmds = pages[pages.length - 1];
    if (spec.text) {
      const x = LEFT_MARGIN + (spec.indent || 0);
      pageCmds.push(
        `BT /${spec.font} ${spec.size} Tf 1 0 0 1 ${x} ${cursorY} Tm (${escapePdfLiteral(spec.text)}) Tj ET`
      );
    }
    cursorY -= lineHeight;
  }

  // Add subtle page footers
  pages.forEach((cmds, idx) => {
    const footer = `NINJA WAY Formula Sheet | ${sanitizeForPdfWinAnsi(sheet.chapterName)} | Page ${idx + 1} of ${pages.length}`;
    cmds.push(`BT /F1 8 Tf 1 0 0 1 ${LEFT_MARGIN} 28 Tm (${escapePdfLiteral(footer)}) Tj ET`);
  });

  // Assemble PDF object graph
  // Objects: 1=Catalog, 2=Pages, 3=Font F1 (Helvetica), 4=Font F2 (Helvetica-Bold), then per page: Page obj + Content stream obj
  const objects: string[] = [];
  const totalPages = pages.length;
  const pageObjNums: number[] = [];

  for (let i = 0; i < totalPages; i++) {
    const pageObj = 5 + i * 2;
    const contentObj = 6 + i * 2;
    pageObjNums.push(pageObj);
    const streamData = pages[i].join('\n');
    objects[pageObj] = `${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`;
    objects[contentObj] = `${contentObj} 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream\nendobj\n`;
  }

  objects[1] = `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`;
  objects[2] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${totalPages} >>\nendobj\n`;
  objects[3] = `3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`;
  objects[4] = `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`;

  const chunks: string[] = ['%PDF-1.4\n'];
  const offsets: number[] = [0];
  let byteLen = chunks[0].length;

  const maxObj = 4 + totalPages * 2;
  for (let objNum = 1; objNum <= maxObj; objNum++) {
    offsets[objNum] = byteLen;
    const body = objects[objNum];
    chunks.push(body);
    byteLen += body.length;
  }

  const xrefOffset = byteLen;
  chunks.push(`xref\n0 ${maxObj + 1}\n`);
  chunks.push('0000000000 65535 f \n');
  for (let objNum = 1; objNum <= maxObj; objNum++) {
    chunks.push(`${String(offsets[objNum]).padStart(10, '0')} 00000 n \n`);
  }
  chunks.push(
    `trailer\n<< /Size ${maxObj + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const encoder = new TextEncoder();
  return encoder.encode(chunks.join(''));
}

export function exportFormulaSheetAsPdf(sheet: FormulaSheetRecord): void {
  const pdfBytes = buildFormulaSheetPdfBytes(sheet);
  const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = buildSafeFilename(sheet, 'pdf');
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
