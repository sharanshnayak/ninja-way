import React, { useState, useMemo } from 'react';
import { PERIODIC_ELEMENTS_118, PeriodicElement, ElementCategory } from '../../data/periodicTable118';
import { ThreeMoleculeAtomViewer, AtomVisualMode } from './ThreeMoleculeAtomViewer';
import { Search } from 'lucide-react';

const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'Alkali Metal': 'border-rose-500/40 bg-rose-950/35 text-rose-200',
  'Alkaline Earth': 'border-amber-500/40 bg-amber-950/35 text-amber-200',
  'Transition Metal': 'border-sky-500/40 bg-sky-950/35 text-sky-200',
  'Post-Transition': 'border-teal-500/40 bg-teal-950/35 text-teal-200',
  Metalloid: 'border-emerald-500/40 bg-emerald-950/35 text-emerald-200',
  'Reactive Nonmetal': 'border-indigo-500/40 bg-indigo-950/35 text-indigo-200',
  Halogen: 'border-lime-500/40 bg-lime-950/35 text-lime-200',
  'Noble Gas': 'border-purple-500/40 bg-purple-950/35 text-purple-200',
  Lanthanide: 'border-pink-500/40 bg-pink-950/35 text-pink-200',
  Actinide: 'border-orange-500/40 bg-orange-950/35 text-orange-200',
};

interface PeriodicTableExplorerProps {
  initialSymbol?: string;
}

export const PeriodicTableExplorer: React.FC<PeriodicTableExplorerProps> = ({ initialSymbol }) => {
  const [selectedEl, setSelectedEl] = useState<PeriodicElement>(
    (initialSymbol && PERIODIC_ELEMENTS_118.find((e) => e.symbol.toLowerCase() === initialSymbol.toLowerCase())) ||
      PERIODIC_ELEMENTS_118.find((e) => e.z === 6) ||
      PERIODIC_ELEMENTS_118[0]
  );
  const [atomMode, setAtomMode] = useState<AtomVisualMode>('bohr');
  const [selectedIsotope, setSelectedIsotope] = useState<number>(12);
  const [query, setQuery] = useState<string>('');
  const [blockFilter, setBlockFilter] = useState<'All' | 's' | 'p' | 'd' | 'f'>('All');

  React.useEffect(() => {
    if (!initialSymbol) return;
    const matched = PERIODIC_ELEMENTS_118.find(
      (e) => e.symbol.toLowerCase() === initialSymbol.toLowerCase()
    );
    if (matched) {
      setSelectedEl(matched);
      setSelectedIsotope(matched.isotopes[0] || Math.round(matched.atomicMass));
    }
  }, [initialSymbol]);

  const handleSelect = (el: PeriodicElement) => {
    setSelectedEl(el);
    setSelectedIsotope(el.isotopes[0] || Math.round(el.atomicMass));
  };

  const matchedSet = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      PERIODIC_ELEMENTS_118.filter((e) => {
        if (blockFilter !== 'All' && e.block !== blockFilter) return false;
        if (!q) return true;
        return (
          e.name.toLowerCase().includes(q) ||
          e.symbol.toLowerCase() === q ||
          String(e.z) === q
        );
      }).map((e) => e.z)
    );
  }, [query, blockFilter]);

  const neutrons = Math.max(0, selectedIsotope - selectedEl.z);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      {/* LEFT + CENTER: 18-Column Periodic Table (7 cols on xl) */}
      <div className="xl:col-span-7 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-black font-ninja text-white tracking-wide">
              IUPAC 118-ELEMENT PERIODIC TABLE
            </h2>
            <p className="text-[11px] text-slate-400">
              Select any element to inspect electron shells, orbital model, isotopes, and oxidation states.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#08090D] p-1 rounded-lg border border-slate-800">
              {(['All', 's', 'p', 'd', 'f'] as const).map((blk) => (
                <button
                  key={blk}
                  type="button"
                  onClick={() => setBlockFilter(blk)}
                  className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors ${
                    blockFilter === blk
                      ? 'bg-cyan-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {blk === 'All' ? 'All' : `${blk}-blk`}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name / Sym / Z..."
                className="w-36 pl-7 pr-2 py-1 rounded-lg bg-[#08090D] border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Scrollable 18-column grid */}
        <div className="overflow-x-auto pb-2">
          <div
            className="grid gap-1 min-w-[680px]"
            style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}
          >
            {PERIODIC_ELEMENTS_118.map((el) => {
              const isSelected = el.z === selectedEl.z;
              const isHighlighted = matchedSet.has(el.z);
              return (
                <button
                  key={el.z}
                  type="button"
                  onClick={() => handleSelect(el)}
                  style={{
                    gridColumn: el.gridCol,
                    gridRow: el.gridRow,
                  }}
                  title={`${el.z} ${el.name} (${el.atomicMass})`}
                  className={`p-1 rounded border text-left transition-all ${
                    CATEGORY_COLORS[el.category]
                  } ${
                    isSelected
                      ? 'ring-2 ring-white scale-105 z-10 shadow-lg'
                      : isHighlighted
                      ? 'hover:brightness-125'
                      : 'opacity-20'
                  }`}
                >
                  <div className="text-[8px] font-mono-num leading-none opacity-80">{el.z}</div>
                  <div className="text-[11px] font-black leading-tight text-center my-0.5">
                    {el.symbol}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: 3D Atom Visualizer + Full IUPAC Properties (5 cols on xl) */}
      <div className="xl:col-span-5 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <div className="text-[11px] font-mono-num text-cyan-400 font-bold">
              Z = {selectedEl.z} · {selectedEl.category} · {selectedEl.block}-block
            </div>
            <h3 className="text-xl font-black font-ninja text-white">
              {selectedEl.name} ({selectedEl.symbol})
            </h3>
          </div>

          <div className="flex flex-wrap gap-1 bg-[#08090D] p-1 rounded-lg border border-slate-800">
            {(
              [
                { id: 'bohr', label: 'Bohr' },
                { id: 'orbital', label: 'Orbitals' },
                { id: 'config', label: 'Shell 3D' },
                { id: 'lewis', label: 'Lewis Dot' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setAtomMode(m.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                  atomMode === m.id
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <ThreeMoleculeAtomViewer
          mode="atom"
          element={selectedEl}
          atomMode={atomMode}
          isotopeA={selectedIsotope}
          heightClass="h-60"
        />

        {/* Isotope & Subatomic Counter */}
        <div className="grid grid-cols-3 gap-2 text-center font-mono-num">
          <div className="p-2 bg-[#0B0D14] border border-slate-800 rounded-xl">
            <div className="text-[10px] text-slate-400 uppercase">Protons (Z)</div>
            <div className="text-base font-black text-rose-400">{selectedEl.z}</div>
          </div>
          <div className="p-2 bg-[#0B0D14] border border-slate-800 rounded-xl">
            <div className="text-[10px] text-slate-400 uppercase">Neutrons (A−Z)</div>
            <div className="text-base font-black text-slate-200">{neutrons}</div>
          </div>
          <div className="p-2 bg-[#0B0D14] border border-slate-800 rounded-xl">
            <div className="text-[10px] text-slate-400 uppercase">Electrons</div>
            <div className="text-base font-black text-cyan-400">{selectedEl.z}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#0B0D14] border border-slate-800 rounded-xl p-2.5">
          <span className="text-slate-400 font-semibold">Isotope Mass (A):</span>
          <div className="flex flex-wrap gap-1.5">
            {selectedEl.isotopes.map((isoA) => (
              <button
                key={isoA}
                type="button"
                onClick={() => setSelectedIsotope(isoA)}
                className={`px-2 py-0.5 rounded font-mono-num text-[11px] font-bold border ${
                  selectedIsotope === isoA
                    ? 'border-cyan-500 bg-cyan-950/50 text-cyan-300'
                    : 'border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                {selectedEl.symbol}-{isoA}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5 text-xs bg-[#0B0D14] border border-slate-800 rounded-xl p-3">
          <div className="flex justify-between gap-2">
            <span className="text-slate-400">Configuration</span>
            <span className="font-mono-num font-bold text-orange-300 text-right">
              {selectedEl.electronConfig}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-400">Shell Distribution</span>
            <span className="font-mono-num text-slate-200">
              [{selectedEl.shells.join(', ')}]
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-400">Atomic Mass / State</span>
            <span className="font-mono-num text-slate-200">
              {selectedEl.atomicMass} u · {selectedEl.state}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-400">Group / Period</span>
            <span className="font-mono-num text-slate-200">
              G{selectedEl.group} · P{selectedEl.period}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-400">Valency / Ox. States</span>
            <span className="font-mono-num text-emerald-300">
              {selectedEl.valency} ({selectedEl.oxidationStates})
            </span>
          </div>
          {selectedEl.electronegativity !== undefined && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">Pauling EN</span>
              <span className="font-mono-num text-amber-300">{selectedEl.electronegativity}</span>
            </div>
          )}
          <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300 leading-relaxed">
            <strong className="text-cyan-400">JEE Insight:</strong> {selectedEl.jeeNote}
          </div>
        </div>
      </div>
    </div>
  );
};
