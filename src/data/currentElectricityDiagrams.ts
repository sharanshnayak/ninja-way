import {
  CE_DEFS,
  CE_DIAGRAMS_PART1,
  cellH,
  cellV,
  dot,
  meter,
  resA,
  resH,
  resV,
  svgUri,
  txt,
  wire,
} from './currentElectricityDiagramsPart1';
import { CE_DIAGRAMS_PART2 } from './currentElectricityDiagramsPart2';

const CE_DIAGRAMS_PART3: Record<number, { image: string; imageName: string }> = {
  290: {
    imageName: 'Q290 Meter Bridge Setup',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 36, 130, 36)}${resH(90, 155, 36, 'X', -12)}
      ${wire(155, 36, 210, 36)}${resH(210, 275, 36, 'Y', -12)}${wire(275, 36, 322, 36)}
      ${dot(182, 36)}${txt(182, 24, 'B', 12)}
      ${wire(48, 36, 48, 102)}${wire(322, 36, 322, 102)}
      ${wire(182, 36, 182, 54)}${meter(182, 68, 'G', 12)}
      <path d="M 182 80 L 182 90 L 154 90 L 154 100" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      ${txt(164, 114, 'J', 11)}
      <line x1="48" y1="102" x2="322" y2="102" stroke="#0f172a" stroke-width="2.6"/>
      ${dot(48, 102)}${dot(322, 102)}${txt(36, 106, 'A', 12)}${txt(334, 106, 'C', 12)}
      ${txt(101, 96, '39.5 cm', 10)}${txt(238, 96, '(100 − l₁)', 10)}
      <rect x="65" y="122" width="240" height="14" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
      ${txt(185, 133, 'METER SCALE', 10)}
      ${wire(48, 102, 48, 165)}${wire(322, 102, 322, 165)}
      ${cellH(48, 220, 165, 'Battery', true, 20)}
      ${wire(220, 165, 255, 165)}${dot(255, 165, 2.5)}${dot(280, 165, 2.5)}
      <text x="267" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>
      ${txt(267, 184, 'Key', 10)}
      ${wire(280, 165, 322, 165)}`,
      370,
      200
    ),
  },
  291: {
    imageName: 'Q291 Symmetric Resistor Grid',
    image: svgUri(
      `${CE_DEFS}
      ${dot(34, 96)}${txt(20, 100, 'A', 13)}
      ${dot(34, 158)}${txt(20, 162, 'B', 13)}
      ${resH(34, 98, 96, 'R', -10)}
      ${resH(34, 98, 158, 'R', 18)}
      ${resA(98, 96, 152, 30, 'R', -12, -4)}
      ${resH(152, 232, 30, 'R', -10)}
      ${resA(152, 30, 192, 96, 'R', 10, -4)}
      ${resA(192, 96, 232, 30, 'R', -10, -4)}
      ${resA(232, 30, 286, 96, 'R', 12, -4)}
      ${resV(98, 96, 158, 'R', -10)}
      ${resA(98, 158, 192, 96, 'R', -8, 14)}
      ${wire(98, 158, 192, 158)}${wire(192, 96, 192, 158)}
      ${resH(192, 286, 96, 'R', -10)}
      ${resH(192, 286, 158, 'R', 18)}
      ${resA(192, 96, 286, 158, 'R', 10, -4)}
      ${resV(286, 96, 158, 'R', 12)}
      ${dot(98, 96)}${dot(152, 30)}${dot(232, 30)}${dot(192, 96)}${dot(286, 96)}
      ${dot(98, 158)}${dot(192, 158)}${dot(286, 158)}`,
      330,
      195
    ),
  },
  293: {
    imageName: 'Q293 Three Resistor Networks I II III',
    image: svgUri(
      `${CE_DEFS}
      <!-- Circuit I -->
      ${txt(62, 16, '(I)', 12)}
      ${wire(62, 28, 30, 56)}${resV(30, 56, 118, '1Ω', -10)}${wire(30, 118, 62, 146)}
      ${resV(62, 28, 86, '1Ω', 10)}${resV(62, 86, 146, '1Ω', 10)}
      ${wire(62, 28, 94, 56)}${resV(94, 56, 118, '1Ω', 10)}${wire(94, 118, 62, 146)}
      ${wire(30, 86, 94, 86)}
      ${wire(62, 28, 118, 28)}${wire(62, 146, 118, 146)}${cellV(118, 28, 146, '3V', true, 10)}
      <!-- Circuit II -->
      ${txt(198, 16, '(II)', 12)}
      ${resA(198, 28, 166, 72, '1Ω', -14, -4)}${resA(198, 28, 230, 72, '1Ω', 14, -4)}
      ${resV(198, 28, 146, '1Ω', 10)}
      ${resA(166, 104, 198, 146, '1Ω', -14, 10)}${resA(230, 104, 198, 146, '1Ω', 14, 10)}
      ${wire(166, 72, 166, 104)}${wire(230, 72, 230, 104)}
      ${wire(230, 72, 258, 72)}${wire(230, 104, 258, 104)}
      ${wire(258, 28, 258, 146)}${wire(198, 28, 258, 28)}${wire(198, 146, 258, 146)}
      ${cellV(258, 56, 118, '3V', true, 10)}
      <!-- Circuit III -->
      ${txt(334, 16, '(III)', 12)}
      ${resA(300, 56, 334, 28, '1Ω', -12, -4)}${resA(334, 28, 368, 56, '1Ω', 12, -4)}
      ${resV(300, 56, 118, '1Ω', -10)}${resV(334, 86, 146, '1Ω', -10)}${resV(368, 56, 118, '1Ω', 10)}
      ${wire(300, 118, 334, 146)}${wire(334, 146, 368, 118)}
      ${wire(334, 28, 396, 28)}${wire(334, 146, 396, 146)}${cellV(396, 28, 146, '3V', true, 10)}`,
      430,
      175
    ),
  },
  294: {
    imageName: 'Q294 Meter Bridge Experiment',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 36, 95, 36)}${resH(95, 145, 36, 'P', -12)}${wire(145, 36, 215, 36)}${resH(215, 265, 36, 'Q', -12)}${wire(265, 36, 312, 36)}
      ${dot(180, 36)}
      ${wire(48, 36, 48, 96)}${wire(312, 36, 312, 96)}
      ${wire(180, 36, 180, 52)}${meter(180, 66, 'G', 12)}
      <path d="M 180 78 L 180 94" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(194, 112, 'N', 12)}
      <line x1="48" y1="96" x2="312" y2="96" stroke="#0f172a" stroke-width="2.4"/>
      ${dot(48, 96)}${dot(312, 96)}${txt(36, 100, 'A', 12)}${txt(324, 100, 'B', 12)}
      ${wire(48, 96, 48, 152)}${wire(312, 96, 312, 152)}
      ${cellH(48, 145, 152, 'E', true, 20)}
      ${resH(145, 240, 152, 'R_h', 20)}
      <line x1="175" y1="166" x2="210" y2="136" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      ${wire(240, 152, 265, 152)}
      <text x="278" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>
      ${txt(278, 174, 'K', 11)}
      ${wire(292, 152, 312, 152)}`,
      360,
      190
    ),
  },
  295: {
    imageName: 'Q295 Infinite Ladder Ammeters Voltmeter',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(42, 42, 162, '9 V', true, -10)}${txt(24, 118, '0.5 Ω', 10)}
      ${wire(42, 42, 74, 42)}${wire(42, 162, 74, 162)}
      ${wire(74, 42, 74, 88)}${meter(74, 102, 'V', 12)}${wire(74, 116, 74, 162)}
      ${wire(74, 42, 94, 42)}${meter(108, 42, 'A₁', 12)}${wire(122, 42, 134, 42)}
      ${resH(134, 186, 42, '1 Ω', -10)}
      ${resH(186, 248, 42, '1 Ω', -10)}
      ${resH(248, 310, 42, '1 Ω', -10)}
      ${wire(310, 42, 336, 42)}
      ${wire(186, 42, 186, 70)}${meter(186, 82, 'A₂', 11)}${resV(186, 94, 162, '4 Ω', 10)}
      ${wire(248, 42, 248, 70)}${meter(248, 82, 'A₃', 11)}${resV(248, 94, 162, '4 Ω', 10)}
      ${resV(310, 42, 162, '4 Ω', 10)}
      ${resH(74, 186, 162, '1 Ω', 18)}${resH(186, 248, 162, '1 Ω', 18)}${resH(248, 310, 162, '1 Ω', 18)}
      ${wire(310, 162, 336, 162)}
      ${txt(344, 105, '∞', 16)}`,
      370,
      195
    ),
  },
  296: {
    imageName: 'Q296 Symmetrical Ladder Cells and Resistors',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(42, 138, 46, '2 V', true, -14)}
      ${cellH(138, 234, 46, '2 V', true, -14)}
      ${cellH(234, 330, 46, '2 V', true, -14)}
      ${cellH(42, 138, 158, '2 V', true, 20)}
      ${cellH(138, 234, 158, '2 V', true, 20)}
      ${cellH(234, 330, 158, '2 V', true, 20)}
      ${resV(138, 46, 158, '1 Ω', 12)}
      ${resV(234, 46, 158, '1 Ω', 12)}
      ${resV(330, 46, 158, '1 Ω', 12)}
      ${wire(42, 46, 42, 158)}${dot(138, 46)}${dot(234, 46)}${dot(138, 158)}${dot(234, 158)}`,
      370,
      195
    ),
  },
  300: {
    imageName: 'Q300 Galvanometer Resistance Box Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${resH(135, 255, 42, 'R', -12)}
      ${wire(72, 42, 135, 42)}${wire(255, 42, 285, 42)}
      ${wire(72, 42, 72, 102)}${wire(285, 42, 285, 168)}
      ${wire(72, 102, 100, 102)}${meter(116, 102, 'G', 14)}${wire(130, 102, 285, 102)}
      ${wire(72, 102, 72, 168)}${cellH(72, 185, 168, '2 V', true, 20)}
      ${wire(185, 168, 222, 168)}
      <text x="236" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>
      ${wire(250, 168, 285, 168)}`,
      340,
      205
    ),
  },
  303: {
    imageName: 'Q303 Maximum Power Transfer Variable r',
    image: svgUri(
      `${CE_DEFS}
      ${wire(64, 44, 168, 44)}${resH(168, 282, 44, 'R', -12)}
      ${resV(64, 44, 110, 'R', -12)}${wire(64, 110, 64, 168)}
      ${wire(168, 44, 168, 110)}${resH(168, 282, 110, 'r', 20)}
      <line x1="205" y1="126" x2="246" y2="94" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      ${wire(282, 44, 282, 168)}
      ${cellH(64, 282, 168, '', true, 18)}
      ${dot(168, 44)}${dot(282, 110)}`,
      340,
      200
    ),
  },
  305: {
    imageName: 'Q305 Multi-loop Circuit No Current in EB',
    image: svgUri(
      `${CE_DEFS}
      ${dot(72, 48)}${txt(62, 40, 'F', 12)}${cellH(72, 130, 48, '2V', false, -14)}${resH(130, 180, 48, '2Ω', -10)}
      ${dot(180, 48)}${txt(180, 34, 'E', 12)}${wire(180, 48, 275, 48)}${dot(275, 48)}${txt(284, 40, 'D', 12)}
      ${resV(72, 48, 152, '2Ω', -12)}
      ${resV(180, 48, 104, '4Ω', 12)}${cellV(180, 104, 152, '4V', true, -12)}
      ${resV(275, 48, 152, 'R', 12)}
      ${dot(72, 152)}${txt(62, 166, 'A', 12)}${cellH(72, 180, 152, '9V', true, 20)}
      ${dot(180, 152)}${txt(180, 168, 'B', 12)}${cellH(180, 275, 152, '3V', true, 20)}${dot(275, 152)}${txt(284, 166, 'C', 12)}`,
      340,
      190
    ),
  },
  306: {
    imageName: 'Q306 Non-Ohmic V-I Graph Options',
    image: svgUri(
      `${CE_DEFS}
      <!-- (A) -->
      ${txt(26, 24, '(A)', 12)}
      <line x1="54" y1="88" x2="54" y2="20" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="44" y1="78" x2="148" y2="78" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="54" y1="78" x2="132" y2="26" stroke="#2563eb" stroke-width="2"/>
      ${txt(44, 24, 'V', 11)}${txt(144, 92, 'I', 11)}
      <!-- (B) -->
      ${txt(196, 24, '(B)', 12)}
      <line x1="224" y1="88" x2="224" y2="20" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="214" y1="78" x2="318" y2="78" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <path d="M 224 78 Q 246 36 306 28" fill="none" stroke="#2563eb" stroke-width="2"/>
      ${txt(214, 24, 'V', 11)}${txt(314, 92, 'I', 11)}
      <!-- (C) -->
      ${txt(26, 128, '(C)', 12)}
      <line x1="54" y1="194" x2="54" y2="124" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="44" y1="184" x2="148" y2="184" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <path d="M 54 184 Q 108 182 126 128" fill="none" stroke="#2563eb" stroke-width="2"/>
      ${txt(44, 128, 'V', 11)}${txt(144, 198, 'I', 11)}
      <!-- (D) -->
      ${txt(196, 128, '(D)', 12)}
      <line x1="224" y1="194" x2="224" y2="124" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="214" y1="184" x2="318" y2="184" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <path d="M 224 184 C 248 184 252 132 268 132 C 284 132 288 180 310 180" fill="none" stroke="#2563eb" stroke-width="2"/>
      ${txt(214, 128, 'V', 11)}${txt(314, 198, 'I', 11)}`,
      345,
      212
    ),
  },
  307: {
    imageName: 'Q307 Parallel Batteries Across Voltmeter',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(92, 165, 42, '10V', true, -16)}${resH(165, 250, 42, '1Ω', 18)}
      ${cellH(92, 165, 100, '15V', true, -16)}${resH(165, 250, 100, '0.6Ω', 18)}
      ${wire(92, 42, 92, 164)}${wire(250, 42, 250, 164)}
      ${wire(92, 164, 156, 164)}${meter(171, 164, 'V', 13)}${wire(186, 164, 250, 164)}
      ${dot(92, 100)}${dot(250, 100)}`,
      340,
      195
    ),
  },
  309: {
    imageName: 'Q309 Two-Loop Circuit 1 Ohm Central Resistor',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(56, 180, 42, '6V', true, -14)}
      ${dot(180, 42)}${txt(180, 28, 'P', 12)}
      ${resH(180, 290, 42, '2Ω', -12)}
      ${wire(56, 42, 56, 152)}
      ${resV(180, 42, 152, '1Ω', 12)}
      ${cellV(290, 42, 152, '9V', true, 14)}
      ${resH(56, 180, 152, '3Ω', 18)}
      ${dot(180, 152)}${txt(180, 170, 'Q', 12)}
      ${resH(180, 290, 152, '3Ω', 18)}`,
      350,
      190
    ),
  },
  310: {
    imageName: 'Q310 Four Parallel Bulbs Ammeter Reading',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 42, 296, 42)}
      ${wire(52, 42, 52, 148)}${txt(32, 98, '220 V', 12)}
      ${wire(52, 148, 128, 148)}${meter(142, 148, 'A', 12)}${wire(154, 148, 296, 148)}
      ${txt(142, 176, 'Ammeter', 11)}
      ${wire(112, 42, 112, 148)}
      <circle cx="112" cy="95" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(132, 99, 'B₁', 11)}
      ${wire(172, 42, 172, 148)}
      <circle cx="172" cy="95" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(192, 99, 'B₂', 11)}
      ${wire(234, 42, 234, 148)}
      <circle cx="234" cy="95" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(254, 99, 'B₃', 11)}
      ${wire(296, 42, 296, 148)}
      <circle cx="296" cy="95" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(316, 99, 'B₄', 11)}`,
      350,
      192
    ),
  },
  311: {
    imageName: 'Q311 Two-Battery Multi-Branch Network',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(64, 44, 154, '50 V', true, -12)}
      ${wire(64, 44, 140, 44)}${resH(140, 224, 44, '5 Ω', -12)}${wire(224, 44, 300, 44)}
      ${resV(140, 44, 154, '20 Ω', -12)}
      ${resV(224, 44, 154, '10 Ω', -12)}
      ${cellV(300, 44, 154, '30 V', true, 12)}
      ${wire(64, 154, 140, 154)}${resH(140, 224, 154, '5 Ω', 18)}${wire(224, 154, 300, 154)}
      ${dot(140, 44)}${dot(224, 44)}${dot(140, 154)}${dot(224, 154)}`,
      360,
      190
    ),
  },
  312: {
    imageName: 'Q312 Half Deflection Method Circuit Options',
    image: svgUri(
      `${CE_DEFS}
      <!-- (A) -->
      ${txt(22, 20, '(A)', 11)}
      ${resH(48, 130, 26, 'R', -10)}
      ${resH(48, 56, 54, '', 0)}${resH(56, 90, 54, 'S', 14)}${meter(112, 54, 'G', 10)}${wire(122, 54, 144, 54)}
      ${cellH(48, 108, 86, '', true, 14)}<text x="122" y="90" font-size="10" font-weight="700" fill="#0f172a">(•)</text>
      ${wire(134, 86, 144, 86)}${wire(48, 54, 48, 86)}${wire(144, 26, 144, 86)}
      ${wire(96, 26, 96, 54)}<text x="140" y="29" font-size="9" font-weight="700" fill="#0f172a">K₂</text>${txt(122, 102, 'K₁', 10)}
      <!-- (B) -->
      ${txt(188, 20, '(B)', 11)}
      ${wire(214, 26, 310, 26)}<text x="262" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">( ) K₂</text>
      ${resH(214, 260, 54, 'R', -10)}${meter(272, 54, 'G', 10)}${resH(284, 310, 54, 'S', 14)}
      ${wire(214, 26, 214, 86)}${wire(310, 26, 310, 86)}
      ${cellH(214, 274, 86, '', true, 14)}<text x="290" y="90" font-size="10" font-weight="700" fill="#0f172a">(•)</text>${wire(300, 86, 310, 86)}
      ${txt(290, 102, 'K₁', 10)}
      <!-- (C) -->
      ${txt(22, 126, '(C)', 11)}
      ${wire(48, 134, 144, 134)}<text x="96" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">( ) K₂</text>
      ${resH(48, 86, 162, 'S', -10)}${meter(98, 162, 'G', 10)}${resH(110, 144, 162, 'R', -10)}
      ${wire(48, 134, 48, 194)}${wire(144, 134, 144, 194)}
      ${cellH(48, 108, 194, '', true, 14)}<text x="122" y="198" font-size="10" font-weight="700" fill="#0f172a">(•)</text>${wire(134, 194, 144, 194)}
      ${txt(122, 210, 'K₁', 10)}
      <!-- (D) -->
      ${txt(188, 126, '(D)', 11)}
      ${wire(254, 134, 310, 134)}${resH(254, 286, 134, 'S', -10)}<text x="298" y="137" font-size="10" font-weight="700" fill="#0f172a">( )</text>
      ${resH(214, 254, 162, 'R', -10)}${meter(282, 162, 'G', 10)}${wire(292, 162, 310, 162)}
      ${wire(254, 134, 254, 162)}${wire(214, 162, 214, 194)}${wire(310, 134, 310, 194)}
      ${cellH(214, 274, 194, '', true, 14)}<text x="290" y="198" font-size="10" font-weight="700" fill="#0f172a">(•)</text>${wire(300, 194, 310, 194)}
      ${txt(290, 210, 'K₁', 10)}${txt(304, 150, 'K₂', 9)}`,
      340,
      220
    ),
  },
  315: {
    imageName: 'Q315 Triangle Six Equal Resistors PQR',
    image: svgUri(
      `${CE_DEFS}
      ${dot(170, 34)}${txt(170, 20, 'P', 13)}
      ${dot(78, 174)}${txt(64, 178, 'Q', 13)}
      ${dot(262, 174)}${txt(276, 178, 'R', 13)}
      ${resA(170, 34, 78, 174, 'r', -14, -4)}
      ${resH(78, 262, 174, 'r', 18)}
      ${resH(116, 224, 146, 'r', -10)}
      ${wire(78, 174, 116, 146)}${wire(224, 146, 262, 174)}
      ${wire(170, 34, 196, 74)}${wire(236, 134, 262, 174)}
      ${resA(182, 84, 222, 144, 'r', -12, 8)}
      ${resA(196, 74, 236, 134, 'r', 10, 0)}
      ${resA(212, 64, 252, 124, 'r', 12, -8)}
      ${wire(196, 74, 182, 84)}${wire(196, 74, 212, 64)}
      ${wire(236, 134, 222, 144)}${wire(236, 134, 252, 124)}`,
      340,
      205
    ),
  },
  316: {
    imageName: 'Q316 Series-Parallel Bridge PQRS',
    image: svgUri(
      `${CE_DEFS}
      ${dot(44, 102)}${txt(30, 106, 'A', 13)}
      ${dot(296, 102)}${txt(310, 106, 'B', 13)}
      ${wire(44, 102, 86, 102)}${wire(254, 102, 296, 102)}
      ${wire(86, 102, 106, 56)}${resH(106, 170, 56, 'P = 2Ω', -12)}${resH(170, 234, 56, 'Q = 4Ω', -12)}${wire(234, 56, 254, 102)}
      ${wire(86, 102, 106, 148)}${resH(106, 170, 148, 'R = 1Ω', 18)}${resH(170, 234, 148, 'S = 2Ω', 18)}${wire(234, 148, 254, 102)}`,
      340,
      195
    ),
  },
  317: {
    imageName: 'Q317 Ohm Law Setup Options',
    image: svgUri(
      `${CE_DEFS}
      <!-- (A) -->
      ${txt(22, 22, '(A)', 11)}
      ${resH(52, 108, 28, '', 0)}${meter(136, 28, 'A', 10)}${wire(108, 28, 126, 28)}${wire(146, 28, 162, 28)}
      ${resV(108, 28, 86, '', 0)}${meter(138, 58, 'V', 10)}${wire(108, 42, 138, 42)}${wire(138, 42, 138, 48)}${wire(138, 68, 138, 74)}${wire(108, 74, 138, 74)}
      ${resV(52, 28, 86, '', 0)}${cellH(52, 162, 86, '', true, 12)}${wire(162, 28, 162, 86)}
      <!-- (B) -->
      ${txt(190, 22, '(B)', 11)}
      ${resH(220, 316, 28, '', 0)}${wire(220, 28, 220, 46)}${meter(220, 56, 'A', 10)}${wire(220, 66, 220, 86)}
      ${resV(270, 28, 86, '', 0)}${meter(300, 56, 'V', 10)}${wire(270, 42, 300, 42)}${wire(300, 42, 300, 46)}${wire(300, 66, 300, 74)}${wire(270, 74, 300, 74)}
      ${cellH(220, 316, 86, '', true, 12)}${wire(316, 28, 316, 86)}
      <!-- (C) -->
      ${txt(22, 124, '(C)', 11)}
      ${resH(52, 108, 132, '', 0)}${wire(108, 132, 126, 132)}${meter(136, 132, 'A', 10)}${wire(146, 132, 162, 132)}
      ${resV(52, 132, 190, '', 0)}${meter(92, 190, 'V', 10)}${wire(52, 190, 82, 190)}${wire(102, 190, 122, 190)}
      ${resV(108, 132, 190, '', 0)}${cellH(122, 162, 190, '', true, 12)}${wire(162, 132, 162, 190)}
      <!-- (D) -->
      ${txt(190, 124, '(D)', 11)}
      ${resH(220, 268, 132, '', 0)}${wire(268, 132, 284, 132)}${meter(294, 132, 'V', 10)}${wire(304, 132, 316, 132)}
      ${resV(220, 132, 190, '', 0)}${meter(252, 190, 'A', 10)}${wire(220, 190, 242, 190)}${wire(262, 190, 276, 190)}
      ${resV(268, 132, 190, '', 0)}${cellH(276, 316, 190, '', true, 12)}${wire(316, 132, 316, 190)}`,
      340,
      212
    ),
  },
  318: {
    imageName: 'Q318 Two Sources and Load Resistor R',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(62, 165, 42, 'E₁', true, -14)}${resH(165, 290, 42, 'r = 0.5 Ω', -12)}
      ${cellH(62, 290, 102, 'E₂', true, 20)}
      ${resH(62, 290, 164, 'R', 20)}
      ${wire(62, 42, 62, 164)}${wire(290, 42, 290, 164)}
      ${dot(62, 102)}${dot(290, 102)}`,
      350,
      200
    ),
  },
  319: {
    imageName: 'Q319 Half Deflection Three Resistors',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(62, 150, 42, 'i →', true, 18)}${wire(150, 42, 286, 42)}
      ${resH(62, 174, 102, 'R₁', -12)}${resH(174, 286, 102, 'R₂', -12)}
      ${wire(62, 42, 62, 102)}${wire(286, 42, 286, 166)}
      ${wire(174, 102, 174, 166)}
      ${wire(174, 166, 202, 166)}${meter(216, 166, 'G', 13)}${resH(230, 286, 166, 'R₃', 18)}
      <line x1="196" y1="184" x2="234" y2="148" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>`,
      340,
      200
    ),
  },
  326: {
    imageName: 'Q326 Two Parallel Light Bulbs',
    image: svgUri(
      `${CE_DEFS}
      ${wire(64, 48, 146, 48)}${meter(165, 48, '💡', 14)}${wire(182, 48, 276, 48)}
      ${txt(165, 24, 'Bulb 1 (3Ω)', 12)}
      ${wire(64, 108, 146, 108)}${meter(165, 108, '💡', 14)}${wire(182, 108, 276, 108)}
      ${txt(165, 84, 'Bulb 2 (6Ω)', 12)}
      ${wire(64, 48, 64, 168)}${wire(276, 48, 276, 168)}
      ${cellH(64, 276, 168, '6.0 V', true, 20)}`,
      340,
      202
    ),
  },
  334: {
    imageName: 'Q334 Meter Bridge Null at 20 cm',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 36, 95, 36)}${resH(95, 150, 36, '55Ω', -12)}${wire(150, 36, 210, 36)}${resH(210, 265, 36, 'R', -12)}${wire(265, 36, 312, 36)}
      ${dot(180, 36)}
      ${wire(48, 36, 48, 104)}${wire(312, 36, 312, 104)}
      ${wire(180, 36, 180, 56)}${meter(180, 70, 'G', 12)}
      <path d="M 180 82 L 180 92 L 108 92 L 108 103" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      <line x1="48" y1="104" x2="312" y2="104" stroke="#0f172a" stroke-width="2.6"/>
      ${dot(48, 104)}${dot(312, 104)}${txt(78, 122, '← 20 cm →', 11)}
      ${wire(48, 104, 48, 162)}${wire(312, 104, 312, 162)}
      ${cellH(48, 312, 162, '', true, 16)}`,
      360,
      190
    ),
  },
  335: {
    imageName: 'Q335 Conducting Block Current Spread',
    image: svgUri(
      `${CE_DEFS}
      <polygon points="44,126 112,88 308,88 240,126" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="44,126 240,126 240,164 44,164" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="240,126 308,88 308,126 240,164" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      ${dot(106, 108)}${txt(106, 122, 'A', 11)}
      ${dot(148, 108)}${txt(148, 122, 'B', 11)}
      ${dot(188, 108)}${txt(188, 122, 'C', 11)}
      ${dot(230, 108)}${txt(230, 122, 'D', 11)}
      ${txt(127, 103, 'a', 10)}${txt(168, 103, 'b', 10)}${txt(209, 103, 'a', 10)}
      <line x1="106" y1="30" x2="106" y2="104" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(116, 46, 'I', 12)}
      <line x1="230" y1="108" x2="230" y2="30" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(240, 46, 'I', 12)}
      <line x1="148" y1="108" x2="148" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="188" y1="108" x2="188" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="148" y1="42" x2="188" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      ${txt(168, 36, 'ΔV', 12)}`,
      345,
      185
    ),
  },
  336: {
    imageName: 'Q336 Conducting Block Radial Spread',
    image: svgUri(
      `${CE_DEFS}
      <polygon points="44,126 112,88 308,88 240,126" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="44,126 240,126 240,164 44,164" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="240,126 308,88 308,126 240,164" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      ${dot(106, 108)}${txt(106, 122, 'A', 11)}
      ${dot(148, 108)}${txt(148, 122, 'B', 11)}
      ${dot(188, 108)}${txt(188, 122, 'C', 11)}
      ${dot(230, 108)}${txt(230, 122, 'D', 11)}
      ${txt(127, 103, 'a', 10)}${txt(168, 103, 'b', 10)}${txt(209, 103, 'a', 10)}
      <line x1="106" y1="30" x2="106" y2="104" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(116, 46, 'I', 12)}
      <line x1="230" y1="108" x2="230" y2="30" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${txt(240, 46, 'I', 12)}
      <line x1="148" y1="108" x2="148" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="188" y1="108" x2="188" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      <line x1="148" y1="42" x2="188" y2="42" stroke="#2563eb" stroke-width="1.4"/>
      ${txt(168, 36, 'ΔV', 12)}`,
      345,
      185
    ),
  },
  337: {
    imageName: 'Q337 Parallel Cells 5V and 2V Across 10 Ohm',
    image: svgUri(
      `${CE_DEFS}
      ${wire(64, 42, 276, 42)}
      ${wire(64, 166, 276, 166)}
      ${cellV(64, 42, 104, '5V', true, -12)}${resV(64, 104, 166, '2Ω', -12)}
      ${txt(170, 28, 'P₂', 12)}${resV(170, 42, 166, '10Ω', 12)}${txt(170, 184, 'P₁', 12)}
      ${cellV(276, 42, 104, '2V', false, 12)}${resV(276, 104, 166, '1Ω', 12)}
      ${dot(170, 42)}${dot(170, 166)}`,
      340,
      200
    ),
  },
  343: {
    imageName: 'Q343 Balanced Bridge 5V Source',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 102, 52, 168)}${wire(296, 102, 296, 168)}
      ${cellH(52, 296, 168, '5 volt', true, 20)}
      ${txt(38, 146, 'I ↑', 11)}
      ${dot(52, 102)}${dot(296, 102)}${dot(126, 102)}${dot(208, 102)}
      ${resH(52, 126, 102, '5Ω', -12)}
      ${resH(126, 208, 102, '10Ω', -12)}
      ${resH(208, 296, 102, '20Ω', -12)}
      ${wire(52, 102, 52, 42)}${resH(52, 208, 42, '10Ω', -12)}${wire(208, 42, 208, 102)}
      ${wire(126, 102, 126, 144)}${resH(126, 296, 144, '10Ω', 16)}${wire(296, 102, 296, 144)}`,
      350,
      200
    ),
  },
  347: {
    imageName: 'Q347 Zero Deflection Galvanometer 12V and 2V',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(62, 42, 158, '12V', true, -12)}${txt(74, 108, 'B', 11)}
      ${wire(62, 42, 92, 42)}${resH(92, 165, 42, '500 Ω', -12)}
      ${dot(165, 42)}
      ${resV(165, 42, 158, 'R', 12)}
      ${wire(165, 42, 212, 42)}${meter(226, 42, 'G', 13)}${wire(240, 42, 286, 42)}
      ${cellV(286, 42, 158, '2V', true, 14)}${txt(274, 108, 'A', 11)}
      ${wire(62, 158, 286, 158)}${dot(165, 158)}`,
      350,
      190
    ),
  },
  353: {
    imageName: 'Q353 Circular Circuit 6V Battery',
    image: svgUri(
      `${CE_DEFS}
      <circle cx="170" cy="100" r="82" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      ${cellV(88, 60, 140, '6V', true, -14)}
      ${wire(112, 60, 142, 38)}
      ${resA(142, 38, 198, 92, '2Ω', -14, 10)}
      ${resA(198, 92, 228, 60, '6Ω', 12, 10)}
      ${resA(212, 44, 246, 86, '3Ω', 16, -4)}
      ${resA(122, 140, 198, 92, '1.5Ω', 12, 18)}`,
      340,
      198
    ),
  },
  366: {
    imageName: 'Q366 Triangular Resistor Loop 3V Battery',
    image: svgUri(
      `${CE_DEFS}
      ${cellV(54, 48, 148, '3V', true, 12)}
      ${wire(54, 48, 175, 48)}${wire(54, 148, 130, 148)}
      ${resA(175, 48, 130, 148, '3Ω', -16, -2)}
      ${resA(175, 48, 220, 148, '3Ω', 16, -2)}
      ${resH(130, 220, 148, '3Ω', 18)}
      ${dot(175, 48)}${dot(130, 148)}${dot(220, 148)}`,
      310,
      185
    ),
  },
  370: {
    imageName: 'Q370 Parallel Resistors R and 2 Ohm Across 15 V',
    image: svgUri(
      `${CE_DEFS}
      ${wire(56, 44, 284, 44)}${resH(56, 284, 44, 'R', -12)}
      ${resH(56, 284, 96, '2Ω', 18)}
      ${wire(56, 44, 56, 152)}${wire(284, 44, 284, 152)}
      ${cellH(56, 284, 152, '15 V', true, 20)}
      ${dot(56, 96)}${dot(284, 96)}`,
      340,
      190
    ),
  },
  375: {
    imageName: 'Q375 Potentiometer With Resistance Box',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 36, 92, 36)}${cellH(92, 160, 36, '4V', true, -14)}
      <text x="178" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>
      ${wire(194, 36, 224, 36)}
      <rect x="224" y="24" width="46" height="24" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      ${txt(247, 40, 'RB', 11)}${txt(247, 16, 'R', 11)}
      ${wire(270, 36, 312, 36)}
      ${wire(48, 36, 48, 102)}${wire(312, 36, 312, 102)}
      <line x1="48" y1="102" x2="312" y2="102" stroke="#0f172a" stroke-width="2.4"/>
      ${dot(48, 102)}${dot(312, 102)}${txt(36, 106, 'A', 12)}${txt(324, 106, 'B', 12)}
      ${wire(48, 102, 48, 164)}
      ${cellH(48, 150, 164, '20 mV', true, 20)}
      ${wire(150, 164, 168, 164)}${meter(182, 164, 'G', 12)}
      <path d="M 194 164 L 210 164 L 210 104" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>`,
      360,
      200
    ),
  },
  378: {
    imageName: 'Q378 Potentiometer Internal Resistance Circuit',
    image: svgUri(
      `${CE_DEFS}
      ${wire(48, 36, 86, 36)}${cellH(86, 148, 36, '4 V', true, -14)}
      <text x="170" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>${txt(170, 20, 'K', 11)}
      ${wire(186, 36, 204, 36)}${resH(204, 278, 36, 'R_h', -14)}
      <line x1="224" y1="48" x2="258" y2="22" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr)"/>
      ${wire(278, 36, 312, 36)}
      ${wire(48, 36, 48, 92)}${wire(312, 36, 312, 92)}
      <line x1="48" y1="92" x2="312" y2="92" stroke="#0f172a" stroke-width="2.4"/>
      ${dot(48, 92)}${dot(312, 92)}${txt(36, 96, 'A', 12)}${txt(324, 96, 'B', 12)}
      ${wire(48, 92, 48, 174)}
      ${cellH(48, 200, 134, 'E = 1.5 V', true, -12)}
      ${wire(200, 134, 224, 134)}${meter(238, 134, 'G', 12)}
      <path d="M 250 134 L 266 134 L 266 94" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#arrBlue)"/>
      ${resH(48, 148, 174, '4 Ω', 18)}
      <text x="166" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">( )</text>${txt(166, 194, 'K₁', 11)}
      ${wire(180, 174, 200, 174)}${wire(200, 134, 200, 174)}`,
      360,
      206
    ),
  },
  382: {
    imageName: 'Q382 Multi-Wire Potentiometer E1 and E2',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(80, 130, 74, 'E', true, 16)}
      <text x="58" y="88" font-size="12" font-weight="700" fill="#0f172a">•</text>${txt(46, 92, 'K', 11)}
      ${resV(58, 96, 162, 'Rh', -14)}
      ${wire(58, 74, 80, 74)}${wire(130, 74, 148, 74)}${wire(58, 162, 58, 190)}${wire(58, 190, 148, 190)}
      <!-- 4-wire potentiometer -->
      ${dot(148, 74)}${txt(138, 72, 'A', 12)}
      <polyline points="148,74 300,74 300,98 148,98 148,122 300,122 300,146 148,146 148,170 300,170" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      ${dot(148, 190)}${txt(138, 194, 'B', 11)}${txt(224, 196, '← 1 m →', 10)}
      ${txt(196, 90, '20 cm → J₁', 10)}${txt(248, 138, 'J₂ ← 60 cm', 10)}
      <!-- Secondary -->
      ${wire(148, 74, 148, 22)}${wire(148, 22, 196, 22)}${wire(148, 44, 196, 44)}
      ${cellH(196, 232, 22, 'E₁', true, 14)}${cellH(196, 232, 44, 'E₂', true, 14)}
      <text x="246" y="26" font-size="10" font-weight="700" fill="#0f172a">(•) K₁</text>
      <text x="246" y="48" font-size="10" font-weight="700" fill="#0f172a">( ) K₂</text>
      ${wire(268, 22, 268, 44)}${wire(268, 33, 294, 33)}${meter(308, 33, 'G', 11)}
      <path d="M 320 33 L 332 33 L 332 104 L 210 104 L 210 98" fill="none" stroke="#2563eb" stroke-width="1.4" marker-end="url(#arrBlue)"/>`,
      355,
      210
    ),
  },
  385: {
    imageName: 'Q385 Carbon Resistor Violet Green Red Gold',
    image: svgUri(
      `${CE_DEFS}
      <line x1="28" y1="74" x2="88" y2="74" stroke="#334155" stroke-width="2.5"/>
      <line x1="252" y1="74" x2="312" y2="74" stroke="#334155" stroke-width="2.5"/>
      <rect x="88" y="46" width="164" height="56" rx="18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <rect x="114" y="47" width="12" height="54" fill="#7c3aed"/>
      <rect x="142" y="47" width="12" height="54" fill="#16a34a"/>
      <rect x="170" y="47" width="12" height="54" fill="#dc2626"/>
      <rect x="210" y="47" width="12" height="54" fill="#d97706"/>
      <polyline points="120,102 120,174 148,174" fill="none" stroke="#0f172a" stroke-width="1.2"/>${txt(174, 178, 'Violet', 12)}
      <polyline points="148,102 148,154 176,154" fill="none" stroke="#0f172a" stroke-width="1.2"/>${txt(202, 158, 'Green', 12)}
      <polyline points="176,102 176,134 204,134" fill="none" stroke="#0f172a" stroke-width="1.2"/>${txt(224, 138, 'Red', 12)}
      <polyline points="216,102 216,114 244,114" fill="none" stroke="#0f172a" stroke-width="1.2"/>${txt(268, 118, 'Gold', 12)}`,
      340,
      195
    ),
  },
  386: {
    imageName: 'Q386 Potentiometer Two Cells Comparison',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 34, 92, 34)}<text x="108" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">(•)</text>${txt(108, 52, 'K', 11)}
      ${wire(124, 34, 144, 34)}${cellH(144, 198, 34, 'V', true, 16)}
      ${resH(198, 290, 34, '', 0)}
      <path d="M 244 48 L 244 36" fill="none" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr)"/>
      ${wire(290, 34, 290, 88)}${wire(52, 34, 52, 88)}
      <line x1="52" y1="88" x2="290" y2="88" stroke="#0f172a" stroke-width="2.4"/>
      ${dot(52, 88)}${dot(290, 88)}${txt(38, 92, 'A', 12)}${txt(302, 92, 'B', 12)}${txt(196, 80, 'C', 12)}
      ${wire(52, 88, 52, 166)}
      ${cellH(52, 152, 166, 'ε₁', true, 18)}${wire(152, 166, 200, 166)}${cellH(200, 260, 166, 'ε₂', true, 18)}
      <circle cx="152" cy="144" r="9" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>${txt(152, 148, '1', 10)}
      <circle cx="204" cy="144" r="9" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>${txt(204, 148, '2', 10)}
      ${wire(152, 153, 152, 166)}${wire(204, 153, 204, 166)}${wire(260, 144, 260, 166)}${wire(204, 144, 260, 144)}
      ${meter(178, 120, 'G', 12)}
      <line x1="178" y1="132" x2="158" y2="142" stroke="#0f172a" stroke-width="1.5"/>
      <path d="M 178 108 L 198 108 L 198 89" fill="none" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>`,
      340,
      200
    ),
  },
  387: {
    imageName: 'Q387 Potentiometer Divider Across 2 Ohm',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(54, 286, 40, '20 V', true, -14)}
      ${wire(54, 40, 54, 102)}${wire(286, 40, 286, 102)}
      ${dot(54, 102)}${dot(286, 102)}${txt(38, 106, 'A', 12)}${txt(302, 106, 'B', 12)}
      ${resH(54, 286, 102, '', 0)}
      ${wire(54, 102, 54, 162)}${resH(54, 170, 162, '2 Ω', 18)}
      <path d="M 170 162 L 170 106" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>`,
      340,
      195
    ),
  },
  388: {
    imageName: 'Q388 Potentiometer 10 m Wire Null at 550 cm',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(52, 118, 38, 'E', true, -14)}${txt(58, 30, '+', 10)}${txt(106, 30, '−', 10)}
      ${resH(118, 178, 38, 'r', -12)}${wire(178, 38, 224, 38)}
      ${wire(224, 38, 224, 52)}${meter(224, 66, 'G', 12)}
      <path d="M 224 78 L 224 100" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      ${wire(52, 38, 52, 104)}${dot(52, 104)}${dot(298, 104)}${txt(38, 108, 'A', 12)}${txt(312, 108, 'B', 12)}
      <line x1="52" y1="104" x2="298" y2="104" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(218, 122, 'J', 11)}
      ${txt(138, 124, '← 550 cm →', 10)}${txt(260, 124, '← 450 cm →', 10)}
      ${wire(52, 104, 52, 162)}${wire(298, 104, 298, 162)}
      ${cellH(52, 134, 162, '6 V', true, 18)}${resH(134, 214, 162, '20 Ω', 18)}
      ${wire(214, 162, 232, 162)}<line x1="232" y1="162" x2="254" y2="152" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(244, 178, 'K', 11)}${wire(256, 162, 298, 162)}`,
      345,
      195
    ),
  },
  389: {
    imageName: 'Q389 Potentiometer Switch S Open',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 36, 290, 36)}${cellH(120, 220, 36, 'E₁', true, -14)}
      ${wire(52, 36, 52, 92)}${wire(290, 36, 290, 92)}
      <line x1="52" y1="92" x2="290" y2="92" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(38, 96, 'P', 12)}${txt(304, 96, 'Q', 12)}${txt(168, 76, 'J', 12)}
      ${wire(52, 92, 52, 152)}
      ${cellH(52, 170, 152, 'E₂', true, 20)}
      ${wire(170, 152, 238, 152)}${wire(238, 152, 238, 120)}${meter(238, 120, 'G', 12)}
      <path d="M 238 108 L 238 102 L 168 102 L 168 94" fill="none" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      ${wire(120, 152, 120, 122)}${resH(120, 198, 122, 'r', -10)}${wire(198, 122, 198, 152)}
      ${wire(120, 152, 120, 178)}<line x1="145" y1="178" x2="174" y2="168" stroke="#0f172a" stroke-width="1.6"/>
      ${txt(160, 194, 'S', 11)}${wire(176, 178, 198, 178)}${wire(198, 152, 198, 178)}`,
      340,
      205
    ),
  },
  391: {
    imageName: 'Q391 Four-Wire Potentiometer 400 cm Voltmeter',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(68, 146, 56, '1.5V, 1.5V', true, -14)}${txt(107, 74, '0.5Ω, 0.5Ω', 10)}
      ${wire(54, 56, 68, 56)}${wire(146, 56, 168, 56)}${wire(168, 56, 168, 174)}
      ${resV(54, 56, 174, '1 Ω', 10)}${wire(54, 174, 168, 174)}
      ${dot(208, 60)}${txt(196, 64, 'A', 11)}
      <polyline points="208,60 326,60 326,90 208,90 208,120 326,120 326,150 208,150 208,176" fill="none" stroke="#0f172a" stroke-width="1.6"/>
      ${dot(208, 176)}${txt(196, 180, 'B', 11)}
      ${wire(168, 56, 208, 56)}${wire(168, 174, 208, 174)}
      ${wire(208, 56, 208, 28)}${meter(236, 28, 'V', 11)}
      <path d="M 248 28 L 266 28 L 266 58" fill="none" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      ${txt(268, 52, 'J', 10)}${txt(238, 72, '50 cm', 10)}${txt(268, 186, '← 100 cm →', 10)}`,
      350,
      200
    ),
  },
  394: {
    imageName: 'Q394 Potentiometer AB Rheostat Comparison',
    image: svgUri(
      `${CE_DEFS}
      ${wire(52, 42, 168, 42)}${cellH(92, 136, 42, 'ε', true, -14)}
      ${wire(52, 42, 52, 102)}${wire(168, 42, 168, 76)}
      ${meter(168, 66, 'G', 12)}
      <path d="M 168 78 L 168 100" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="52" y1="102" x2="296" y2="102" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(38, 106, 'A', 12)}${txt(310, 106, 'B', 12)}${txt(168, 118, 'J', 12)}
      ${wire(52, 102, 52, 162)}${wire(296, 102, 296, 162)}
      ${cellH(52, 168, 162, '6V', true, 20)}
      ${resH(168, 296, 162, 'R_h', 20)}`,
      340,
      195
    ),
  },
  395: {
    imageName: 'Q395 Wheatstone Bridge Carbon Resistors',
    image: svgUri(
      `${CE_DEFS}
      ${resA(74, 96, 168, 28, 'R₁', -14, -4)}
      ${resA(168, 28, 262, 96, 'R₂', 14, -4)}
      ${resA(74, 96, 168, 164, 'R₃', -14, 12)}
      ${resA(168, 164, 262, 96, 'R₄', 14, 12)}
      ${wire(168, 28, 168, 82)}${meter(168, 96, 'G', 13)}${wire(168, 110, 168, 164)}
      ${wire(74, 96, 52, 96)}${wire(52, 96, 52, 194)}
      ${wire(262, 96, 284, 96)}${wire(284, 96, 284, 194)}
      ${cellH(52, 284, 194, '', true, 16)}
      ${txt(154, 182, '+', 11)}`,
      340,
      215
    ),
  },
  397: {
    imageName: 'Q397 Potentiometer 12r With Internal Resistances',
    image: svgUri(
      `${CE_DEFS}
      ${cellH(62, 296, 40, 'ε, r', true, -14)}${txt(162, 28, 'D', 12)}
      ${wire(62, 40, 62, 98)}${wire(296, 40, 296, 98)}
      <line x1="62" y1="98" x2="296" y2="98" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(46, 102, 'A', 12)}${txt(312, 102, 'B', 12)}${txt(198, 84, 'J', 12)}
      ${wire(62, 98, 62, 162)}
      ${cellH(62, 146, 162, 'ε/2, 3r', true, 20)}${txt(94, 186, 'C', 11)}
      ${wire(146, 162, 164, 162)}${meter(178, 162, 'G', 12)}
      <path d="M 190 162 L 198 162 L 198 100" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr)"/>`,
      350,
      200
    ),
  },
  398: {
    imageName: 'Q398 Carbon Resistor Green Orange Yellow Gold',
    image: svgUri(
      `${CE_DEFS}
      <line x1="28" y1="74" x2="88" y2="74" stroke="#334155" stroke-width="2.5"/>
      <line x1="252" y1="74" x2="312" y2="74" stroke="#334155" stroke-width="2.5"/>
      <rect x="88" y="46" width="164" height="56" rx="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <rect x="114" y="47" width="12" height="54" fill="#16a34a"/>
      <rect x="142" y="47" width="12" height="54" fill="#f97316"/>
      <rect x="170" y="47" width="12" height="54" fill="#eab308"/>
      <rect x="210" y="47" width="12" height="54" fill="#d97706"/>
      ${txt(120, 124, 'G', 14)}${txt(148, 124, 'O', 14)}${txt(176, 124, 'Y', 14)}${txt(222, 124, 'Golden', 13)}`,
      340,
      150
    ),
  },
  399: {
    imageName: 'Q399 Carbon Resistor Red Violet Orange Silver',
    image: svgUri(
      `${CE_DEFS}
      <line x1="28" y1="90" x2="88" y2="90" stroke="#334155" stroke-width="2.5"/>
      <line x1="252" y1="90" x2="312" y2="90" stroke="#334155" stroke-width="2.5"/>
      <rect x="88" y="62" width="164" height="56" rx="18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <rect x="114" y="63" width="12" height="54" fill="#dc2626"/>
      <rect x="142" y="63" width="12" height="54" fill="#7c3aed"/>
      <rect x="170" y="63" width="12" height="54" fill="#f97316"/>
      <rect x="210" y="63" width="12" height="54" fill="#94a3b8"/>
      <line x1="120" y1="62" x2="100" y2="30" stroke="#0f172a" stroke-width="1.2"/>${txt(94, 24, 'Red', 12)}
      <line x1="176" y1="62" x2="196" y2="30" stroke="#0f172a" stroke-width="1.2"/>${txt(206, 24, 'orange', 12)}
      <line x1="148" y1="118" x2="128" y2="152" stroke="#0f172a" stroke-width="1.2"/>${txt(122, 168, 'violet', 12)}
      <line x1="216" y1="118" x2="236" y2="152" stroke="#0f172a" stroke-width="1.2"/>${txt(244, 168, 'silver', 12)}`,
      340,
      185
    ),
  },
  401: {
    imageName: 'Q401 Potentiometer Comparing R1 and R2',
    image: svgUri(
      `${CE_DEFS}
      <!-- Top circuit -->
      ${wire(48, 30, 74, 30)}${meter(88, 30, 'A', 12)}${wire(102, 30, 128, 30)}
      ${cellH(128, 178, 30, 'E₂', true, -14)}
      ${resH(178, 250, 30, 'Rh₂', -14)}${wire(250, 30, 270, 30)}
      <text x="282" y="34" font-size="11" font-weight="700" fill="#0f172a">( )</text>${txt(282, 48, 'K₂', 10)}
      ${wire(296, 30, 312, 30)}${wire(48, 30, 48, 72)}${wire(312, 30, 312, 72)}
      <!-- R1 and R2 -->
      ${resH(48, 180, 72, 'R₁', 16)}${resH(180, 312, 72, 'R₂', 16)}
      ${dot(48, 72)}${dot(180, 72)}${dot(312, 72)}
      <text x="176" y="92" font-size="10" font-weight="700" fill="#0f172a">2</text>
      <text x="234" y="92" font-size="10" font-weight="700" fill="#0f172a">3</text>
      ${wire(180, 72, 180, 100)}${wire(240, 72, 240, 100)}${wire(204, 100, 204, 114)}
      <text x="218" y="114" font-size="10" font-weight="700" fill="#0f172a">1  K₃</text>
      ${meter(156, 112, 'G', 11)}${wire(48, 72, 48, 148)}${wire(48, 112, 145, 112)}${wire(167, 112, 204, 112)}
      <path d="M 156 123 L 156 146" fill="none" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr)"/>
      <!-- Potentiometer wire PQ -->
      <line x1="48" y1="148" x2="312" y2="148" stroke="#0f172a" stroke-width="2.4"/>
      ${txt(36, 152, 'P', 12)}${txt(324, 152, 'Q', 12)}
      <!-- Primary loop -->
      ${wire(48, 148, 48, 190)}${wire(312, 148, 312, 190)}
      ${cellH(48, 130, 190, 'E₁', true, 16)}
      ${resH(130, 224, 190, 'Rh₁', 16)}${wire(224, 190, 250, 190)}
      <text x="266" y="194" font-size="12" font-weight="700" fill="#0f172a">(•)</text>${txt(266, 208, 'K₁', 10)}
      ${wire(280, 190, 312, 190)}`,
      355,
      218
    ),
  },
};

export const CURRENT_ELECTRICITY_DIAGRAMS: Record<number, { image: string; imageName: string }> = {
  ...CE_DIAGRAMS_PART1,
  ...CE_DIAGRAMS_PART2,
  ...CE_DIAGRAMS_PART3,
};
