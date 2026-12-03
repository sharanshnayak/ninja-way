import React from 'react';

interface ReadableChatTextProps {
  text: string;
  isUser?: boolean;
}

const LATEX_SYMBOLS: Record<string, string> = {
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\delta': 'δ',
  '\\Delta': 'Δ',
  '\\epsilon': 'ε',
  '\\varepsilon': 'ε',
  '\\zeta': 'ζ',
  '\\eta': 'η',
  '\\theta': 'θ',
  '\\Theta': 'Θ',
  '\\iota': 'ι',
  '\\kappa': 'κ',
  '\\lambda': 'λ',
  '\\Lambda': 'Λ',
  '\\mu': 'μ',
  '\\nu': 'ν',
  '\\xi': 'ξ',
  '\\pi': 'π',
  '\\Pi': 'Π',
  '\\rho': 'ρ',
  '\\sigma': 'σ',
  '\\Sigma': 'Σ',
  '\\tau': 'τ',
  '\\phi': 'φ',
  '\\varphi': 'φ',
  '\\Phi': 'Φ',
  '\\chi': 'χ',
  '\\psi': 'ψ',
  '\\Psi': 'Ψ',
  '\\omega': 'ω',
  '\\Omega': 'Ω',
  '\\times': '×',
  '\\cdot': '·',
  '\\div': '÷',
  '\\pm': '±',
  '\\mp': '∓',
  '\\approx': '≈',
  '\\equiv': '≡',
  '\\neq': '≠',
  '\\ne': '≠',
  '\\leq': '≤',
  '\\le': '≤',
  '\\geq': '≥',
  '\\ge': '≥',
  '\\ll': '≪',
  '\\gg': '≫',
  '\\propto': '∝',
  '\\infty': '∞',
  '\\rightarrow': '→',
  '\\longrightarrow': '→',
  '\\to': '→',
  '\\leftarrow': '←',
  '\\leftrightarrow': '↔',
  '\\rightleftharpoons': '⇌',
  '\\Rightarrow': '⇒',
  '\\implies': '⇒',
  '\\iff': '⇔',
  '\\circ': '°',
  '\\degree': '°',
  '\\partial': '∂',
  '\\nabla': '∇',
  '\\int': '∫',
  '\\sum': '∑',
  '\\prod': '∏',
  '\\therefore': '∴',
  '\\because': '∵',
  '\\in': '∈',
  '\\notin': '∉',
  '\\subset': '⊂',
  '\\subseteq': '⊆',
  '\\cup': '∪',
  '\\cap': '∩',
  '\\forall': '∀',
  '\\exists': '∃',
  '\\angle': '∠',
  '\\perp': '⊥',
  '\\parallel': '∥',
  '\\sim': '~',
  '\\hbar': 'ℏ',
  '\\AA': 'Å',
  '\\quad': '  ',
  '\\qquad': '   ',
  '\\,': ' ',
  '\\;': ' ',
  '\\:': ' ',
  '\\!': '',
};

const SUPER_DIGITS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  'n': 'ⁿ',
  'i': 'ⁱ',
};

const SUB_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  '=': '₌',
  '(': '₍',
  ')': '₎',
  'a': 'ₐ',
  'e': 'ₑ',
  'i': 'ᵢ',
  'j': 'ⱼ',
  'k': 'ₖ',
  'm': 'ₘ',
  'n': 'ₙ',
  'o': 'ₒ',
  'p': 'ₚ',
  'r': 'ᵣ',
  's': 'ₛ',
  't': 'ₜ',
  'x': 'ₓ',
};

function toScriptText(raw: string, map: Record<string, string>): string | null {
  let out = '';
  for (const ch of raw) {
    if (!map[ch]) return null;
    out += map[ch];
  }
  return out;
}

function replaceBracedMacro(
  input: string,
  macro: string,
  argsCount: 1 | 2,
  formatter: (...args: string[]) => string
): string {
  let result = input;
  let guard = 0;
  while (result.includes(macro) && guard < 40) {
    guard++;
    const idx = result.indexOf(macro);
    if (idx === -1) break;
    let pos = idx + macro.length;
    while (pos < result.length && result[pos] === ' ') pos++;
    if (result[pos] !== '{') break;

    const readGroup = (start: number): [string, number] | null => {
      let depth = 0;
      let i = start;
      while (i < result.length) {
        if (result[i] === '{') depth++;
        else if (result[i] === '}') {
          depth--;
          if (depth === 0) {
            return [result.slice(start + 1, i), i + 1];
          }
        }
        i++;
      }
      return null;
    };

    const g1 = readGroup(pos);
    if (!g1) break;
    if (argsCount === 1) {
      result = result.slice(0, idx) + formatter(g1[0]) + result.slice(g1[1]);
    } else {
      let pos2 = g1[1];
      while (pos2 < result.length && result[pos2] === ' ') pos2++;
      if (result[pos2] !== '{') break;
      const g2 = readGroup(pos2);
      if (!g2) break;
      result = result.slice(0, idx) + formatter(g1[0], g2[0]) + result.slice(g2[1]);
    }
  }
  return result;
}

/**
 * Normalizes LaTeX / TeX expressions into crisp human-readable mathematical Unicode text
 * without leaving messy `\frac`, `$$`, `\left(`, or backslash clutter.
 */
function cleanMathAndTex(raw: string): string {
  let s = raw;

  // Strip block math $$...$$ and \[...\] -> keep inner content cleanly
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner) => `\n${inner.trim()}\n`);
  s = s.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => `\n${inner.trim()}\n`);
  // Inline math $...$ and \(...\)
  s = s.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner) => inner);
  s = s.replace(/\$([^$\n]+?)\$/g, (_, inner) => inner);

  // Common LaTeX macros with 2 args
  s = replaceBracedMacro(s, '\\dfrac', 2, (a, b) => {
    const cleanA = a.includes(' ') || a.includes('+') || a.includes('-') ? `(${a})` : a;
    const cleanB = b.includes(' ') || b.includes('+') || b.includes('-') ? `(${b})` : b;
    return `${cleanA} / ${cleanB}`;
  });
  s = replaceBracedMacro(s, '\\frac', 2, (a, b) => {
    const cleanA = a.includes(' ') || a.includes('+') || a.includes('-') ? `(${a})` : a;
    const cleanB = b.includes(' ') || b.includes('+') || b.includes('-') ? `(${b})` : b;
    return `${cleanA} / ${cleanB}`;
  });
  s = replaceBracedMacro(s, '\\binom', 2, (a, b) => `C(${a}, ${b})`);

  // Common 1-arg macros
  s = replaceBracedMacro(s, '\\sqrt', 1, (x) => `√(${x})`);
  s = replaceBracedMacro(s, '\\vec', 1, (x) => `${x}⃗`);
  s = replaceBracedMacro(s, '\\hat', 1, (x) => `${x}̂`);
  s = replaceBracedMacro(s, '\\bar', 1, (x) => `${x}̄`);
  s = replaceBracedMacro(s, '\\overline', 1, (x) => `${x}̄`);
  s = replaceBracedMacro(s, '\\text', 1, (x) => x);
  s = replaceBracedMacro(s, '\\textbf', 1, (x) => x);
  s = replaceBracedMacro(s, '\\mathrm', 1, (x) => x);
  s = replaceBracedMacro(s, '\\mathbf', 1, (x) => x);
  s = replaceBracedMacro(s, '\\mathit', 1, (x) => x);
  s = replaceBracedMacro(s, '\\operatorname', 1, (x) => x);
  s = replaceBracedMacro(s, '\\boxed', 1, (x) => `[ ${x} ]`);

  // \left and \right sizing directives
  s = s.replace(/\\left\s*/g, '').replace(/\\right\s*/g, '');
  s = s.replace(/\\\{/g, '{').replace(/\\\}/g, '}');
  s = s.replace(/\\\|/g, '‖');

  // Replace known TeX symbols longest-first so prefixes don't swallow longer tokens
  const keys = Object.keys(LATEX_SYMBOLS).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (s.includes(key)) {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const boundary = /^\\[a-zA-Z]+$/.test(key) ? '(?![a-zA-Z])' : '';
      s = s.replace(new RegExp(`${escaped}${boundary}`, 'g'), LATEX_SYMBOLS[key]);
    }
  }

  // Convert ^{...} and _{...} into readable Unicode scripts where possible
  s = s.replace(/\^\{([^}]+)\}/g, (_, inner) => toScriptText(inner, SUPER_DIGITS) ?? `^(${inner})`);
  s = s.replace(/_\{([^}]+)\}/g, (_, inner) => toScriptText(inner, SUB_DIGITS) ?? `_${inner}`);
  s = s.replace(/\^([0-9ni+-])(?![0-9])/g, (_, ch) => SUPER_DIGITS[ch] || `^${ch}`);
  s = s.replace(/_([0-9aeijkmnoprstx])(?![a-zA-Z0-9])/g, (_, ch) => SUB_DIGITS[ch] || `_${ch}`);

  // Common trig/log backslashes like \sin, \cos, \tan, \ln, \log
  s = s.replace(/\\(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|ln|log|exp|lim|max|min)\b/g, '$1');

  return s;
}

function renderInlineSpans(line: string, isUser: boolean): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  // Match **bold**, `code`, or *italic*
  const pattern = /(\*\*[^*\n]+?\*\*|`[^`\n]+?`|\*[^*\n]+?\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong
          key={`b-${keyIdx++}`}
          className={isUser ? 'font-bold text-white' : 'font-bold text-white'}
        >
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(
        <code
          key={`c-${keyIdx++}`}
          className={`px-1.5 py-0.5 rounded font-mono-num text-[0.9em] ${
            isUser
              ? 'bg-black/25 text-white'
              : 'bg-[#0B0D16] border border-slate-700/80 text-orange-300'
          }`}
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={`i-${keyIdx++}`} className="italic text-slate-200">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens;
}

export const ReadableChatText: React.FC<ReadableChatTextProps> = ({ text, isUser = false }) => {
  const normalized = cleanMathAndTex(text);
  const lines = normalized.split('\n');
  const elements: React.ReactNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Fenced code blocks ```...```
    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push(
        <pre
          key={`code-${i}`}
          className="p-3 rounded-xl bg-[#090B12] border border-slate-800 text-slate-100 font-mono-num text-xs md:text-[13px] overflow-x-auto leading-relaxed my-2"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      elements.push(<hr key={`hr-${i}`} className="border-slate-700/70 my-2" />);
      i++;
      continue;
    }

    // Markdown headings (#, ##, ###, ####)
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      elements.push(
        <div
          key={`h-${i}`}
          className={`font-bold tracking-wide mt-2.5 mb-1 ${
            level <= 2
              ? 'text-sm md:text-base text-orange-300'
              : 'text-[13px] md:text-[15px] text-amber-200'
          }`}
        >
          {renderInlineSpans(content, isUser)}
        </div>
      );
      i++;
      continue;
    }

    // Markdown table block (lines starting and containing |)
    if (trimmed.startsWith('|') && trimmed.includes('|', 1)) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const dataRows = tableLines.filter((r) => !/^\|[\s:-]+(\|[\s:-]+)*\|?$/.test(r));
      if (dataRows.length > 0) {
        const parseCells = (row: string) =>
          row
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => c.trim());
        const headerCells = parseCells(dataRows[0]);
        const bodyRows = dataRows.slice(1).map(parseCells);
        elements.push(
          <div key={`tbl-${i}`} className="overflow-x-auto my-2 rounded-xl border border-slate-700/80">
            <table className="w-full text-left text-xs md:text-[13px] border-collapse">
              <thead className="bg-[#0C0E18] text-orange-300 font-bold">
                <tr>
                  {headerCells.map((cell, ci) => (
                    <th key={ci} className="px-3 py-2 border-b border-slate-700/80">
                      {renderInlineSpans(cell, isUser)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {bodyRows.map((row, ri) => (
                  <tr key={ri} className="bg-[#121523]/70">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2 text-slate-200">
                        {renderInlineSpans(cell, isUser)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Bullet item (- or * or •)
    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.+)$/);
    if (bulletMatch) {
      elements.push(
        <div key={`li-${i}`} className="flex items-start gap-2 pl-1 leading-relaxed">
          <span className={isUser ? 'text-orange-200 mt-1 text-xs' : 'text-orange-400 mt-1 text-xs'}>
            •
          </span>
          <div className="flex-1">{renderInlineSpans(bulletMatch[1], isUser)}</div>
        </div>
      );
      i++;
      continue;
    }

    // Numbered list item (1. / 2. / 1))
    const numMatch = trimmed.match(/^(\d+[.)])\s+(.+)$/);
    if (numMatch) {
      elements.push(
        <div key={`ol-${i}`} className="flex items-start gap-2 pl-0.5 leading-relaxed">
          <span
            className={`font-mono-num font-bold shrink-0 ${
              isUser ? 'text-orange-100' : 'text-orange-400'
            }`}
          >
            {numMatch[1]}
          </span>
          <div className="flex-1">{renderInlineSpans(numMatch[2], isUser)}</div>
        </div>
      );
      i++;
      continue;
    }

    // Empty line spacer
    if (trimmed === '') {
      elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      i++;
      continue;
    }

    // Regular paragraph line
    elements.push(
      <p key={`p-${i}`} className="leading-[1.7] tracking-[0.005em]">
        {renderInlineSpans(line, isUser)}
      </p>
    );
    i++;
  }

  return (
    <div
      className={`text-[13.5px] md:text-[15px] space-y-1.5 break-words select-text ${
        isUser ? 'text-white font-medium' : 'text-slate-100 font-normal'
      }`}
    >
      {elements}
    </div>
  );
};
