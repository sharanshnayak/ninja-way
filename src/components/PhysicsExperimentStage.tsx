import React, { useState, useEffect, useRef, useMemo } from 'react';
import { PhysicsExperimentMeta } from '../data/jeeExperiments';
import { Play, Pause, RotateCcw, Plus, Trash2, Zap, AlertTriangle } from 'lucide-react';

interface PhysicsExperimentStageProps {
  meta: PhysicsExperimentMeta;
  onLogSuccess?: (expName: string) => void;
}

interface ObservationRow {
  id: string;
  cols: string[];
}

export const PhysicsExperimentStage: React.FC<PhysicsExperimentStageProps> = ({
  meta,
  onLogSuccess,
}) => {
  const [logs, setLogs] = useState<ObservationRow[]>([]);

  useEffect(() => {
    setLogs([]);
  }, [meta.id]);

  const addLog = (cols: string[]) => {
    setLogs((prev) => [{ id: `log-${Date.now()}`, cols }, ...prev].slice(0, 7));
    if (onLogSuccess && logs.length === 0) {
      onLogSuccess(meta.shortTitle);
    }
  };

  // -------------------------------------------------------------------------
  // 1. VERNIER CALIPERS STATE
  // -------------------------------------------------------------------------
  const [vernierObjectMm, setVernierObjectMm] = useState<number>(23.4);
  const [vernierZeroErrorMm, setVernierZeroErrorMm] = useState<number>(0.2);

  // -------------------------------------------------------------------------
  // 2. SCREW GAUGE STATE
  // -------------------------------------------------------------------------
  const [screwWireMm, setScrewWireMm] = useState<number>(2.46);
  const [screwZeroErrorDiv, setScrewZeroErrorDiv] = useState<number>(-3);

  // -------------------------------------------------------------------------
  // 3. SIMPLE PENDULUM STATE
  // -------------------------------------------------------------------------
  const [pendulumLength, setPendulumLength] = useState<number>(1.0);
  const [pendulumGravity, setPendulumGravity] = useState<number>(9.81);
  const [pendulumAmpDeg, setPendulumAmpDeg] = useState<number>(14);
  const [isPendulumRunning, setIsPendulumRunning] = useState<boolean>(true);
  const [pendulumTime, setPendulumTime] = useState<number>(0);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (meta.id !== 'pendulum' || !isPendulumRunning) {
      lastFrameRef.current = null;
      return;
    }
    let raf = 0;
    const tick = (ts: number) => {
      if (lastFrameRef.current !== null) {
        const dt = Math.min(0.05, (ts - lastFrameRef.current) / 1000);
        setPendulumTime((t) => t + dt);
      }
      lastFrameRef.current = ts;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [meta.id, isPendulumRunning]);

  // -------------------------------------------------------------------------
  // 4. METRE SCALE TORQUE STATE
  // -------------------------------------------------------------------------
  const [knownMassG, setKnownMassG] = useState<number>(100);
  const [knownDistCm, setKnownDistCm] = useState<number>(30);
  const [unknownMassG, setUnknownMassG] = useState<number>(150);
  const [sliderUnknownDistCm, setSliderUnknownDistCm] = useState<number>(20);

  // -------------------------------------------------------------------------
  // 5. YOUNG'S MODULUS STATE
  // -------------------------------------------------------------------------
  const [loadMassKg, setLoadMassKg] = useState<number>(3.0);
  const [wireLengthM, setWireLengthM] = useState<number>(2.0);
  const [wireRadiusMm, setWireRadiusMm] = useState<number>(0.4);
  const [wireMaterialY, setWireMaterialY] = useState<number>(200); // GPa (Steel=200, Copper=110, Brass=90)

  // -------------------------------------------------------------------------
  // 6. SURFACE TENSION CAPILLARY RISE STATE
  // -------------------------------------------------------------------------
  const [capillaryRadiusMm, setCapillaryRadiusMm] = useState<number>(0.35);
  const [hasDetergent, setHasDetergent] = useState<boolean>(false);

  // -------------------------------------------------------------------------
  // 7. VISCOSITY (STOKES) STATE
  // -------------------------------------------------------------------------
  const [sphereRadiusMm, setSphereRadiusMm] = useState<number>(2.0);
  const [fluidType, setFluidType] = useState<'glycerine' | 'castor' | 'water'>('glycerine');
  const [dropProgress, setDropProgress] = useState<number>(0);
  const [isDropRunning, setIsDropRunning] = useState<boolean>(true);

  const fluidEta = fluidType === 'glycerine' ? 0.95 : fluidType === 'castor' ? 0.65 : 0.001;
  const fluidRho = fluidType === 'glycerine' ? 1260 : fluidType === 'castor' ? 960 : 1000;
  const steelRho = 7800;
  const rMeters = sphereRadiusMm / 1000;
  const terminalVelocityMs =
    (2 * rMeters * rMeters * (steelRho - fluidRho) * 9.81) / (9 * fluidEta);

  useEffect(() => {
    if (meta.id !== 'viscosity' || !isDropRunning) return;
    const id = setInterval(() => {
      setDropProgress((p) => (p + Math.min(8, Math.max(0.4, terminalVelocityMs * 18))) % 100);
    }, 50);
    return () => clearInterval(id);
  }, [meta.id, isDropRunning, terminalVelocityMs]);

  // -------------------------------------------------------------------------
  // 8. RESONANCE TUBE STATE
  // -------------------------------------------------------------------------
  const [forkFreqHz, setForkFreqHz] = useState<number>(512);
  const [airColumnCm, setAirColumnCm] = useState<number>(16.0);
  const [roomTempC, setRoomTempC] = useState<number>(27);

  // -------------------------------------------------------------------------
  // 9. CALORIMETRY STATE
  // -------------------------------------------------------------------------
  const [solidMassG, setSolidMassG] = useState<number>(120);
  const [solidTempC, setSolidTempC] = useState<number>(100);
  const [solidSpecificHeat, setSolidSpecificHeat] = useState<number>(0.386); // Copper=0.386, Al=0.90, Fe=0.45 J/gC
  const [waterMassG, setWaterMassG] = useState<number>(150);
  const [waterInitC, setWaterInitC] = useState<number>(25);

  // -------------------------------------------------------------------------
  // 10. TRAVELLING MICROSCOPE SLAB STATE
  // -------------------------------------------------------------------------
  const [slabThicknessMm, setSlabThicknessMm] = useState<number>(24.0);
  const [slabMu, setSlabMu] = useState<number>(1.5);

  // -------------------------------------------------------------------------
  // 11. PRISM MINIMUM DEVIATION STATE
  // -------------------------------------------------------------------------
  const [prismAngleDeg, setPrismAngleDeg] = useState<number>(60);
  const [prismMu, setPrismMu] = useState<number>(1.52);
  const [incidenceDeg, setIncidenceDeg] = useState<number>(48);

  // -------------------------------------------------------------------------
  // 12. OPTICS BENCH (CONVEX LENS / CONCAVE MIRROR / CONCAVE LENS)
  // -------------------------------------------------------------------------
  const [opticMode, setOpticMode] = useState<'convex_lens' | 'concave_mirror' | 'concave_lens'>('convex_lens');
  const [opticFocalCm, setOpticFocalCm] = useState<number>(15);
  const [opticDistCm, setOpticDistCm] = useState<number>(30);
  const [opticHeightCm, setOpticHeightCm] = useState<number>(3);

  // -------------------------------------------------------------------------
  // 13. OHM'S LAW CIRCUIT
  // -------------------------------------------------------------------------
  const [emfV, setEmfV] = useState<number>(12);
  const [loadOhm, setLoadOhm] = useState<number>(20);
  const [rheostatOhm, setRheostatOhm] = useState<number>(4);
  const [switchClosed, setSwitchClosed] = useState<boolean>(true);
  const [pulsePhase, setPulsePhase] = useState<number>(0);

  const ohmCurrent = switchClosed ? emfV / Math.max(0.5, loadOhm + rheostatOhm) : 0;

  useEffect(() => {
    if (meta.id !== 'ohm' || !switchClosed) return;
    const id = setInterval(() => {
      setPulsePhase((p) => (p + Math.max(1, Math.round(ohmCurrent * 4))) % 100);
    }, 60);
    return () => clearInterval(id);
  }, [meta.id, switchClosed, ohmCurrent]);

  // -------------------------------------------------------------------------
  // 14. METRE BRIDGE
  // -------------------------------------------------------------------------
  const [knownBoxOhm, setKnownBoxOhm] = useState<number>(10);
  const [trueUnknownOhm, setTrueUnknownOhm] = useState<number>(15);
  const [jockeyCm, setJockeyCm] = useState<number>(40.0);

  // -------------------------------------------------------------------------
  // 15. POTENTIOMETER
  // -------------------------------------------------------------------------
  const [cell1Emf, setCell1Emf] = useState<number>(1.5);
  const [cell2Emf, setCell2Emf] = useState<number>(1.1);
  const [cell1InternalR, setCell1InternalR] = useState<number>(1.5);
  const [potShuntR, setPotShuntR] = useState<number>(5.0);
  const [potShuntClosed, setPotShuntClosed] = useState<boolean>(false);
  const [potActiveCell, setPotActiveCell] = useState<1 | 2>(1);

  // -------------------------------------------------------------------------
  // 16. GALVANOMETER HALF-DEFLECTION
  // -------------------------------------------------------------------------
  const [galvSeriesR, setGalvSeriesR] = useState<number>(4500);
  const [galvShuntS, setGalvShuntS] = useState<number>(100);
  const [galvShuntClosed, setGalvShuntClosed] = useState<boolean>(false);
  const trueGalvG = 100; // internal coil resistance 100 ohm

  // -------------------------------------------------------------------------
  // 17. P-N JUNCTION DIODE
  // -------------------------------------------------------------------------
  const [diodeMaterial, setDiodeMaterial] = useState<'Si' | 'Ge'>('Si');
  const [diodeBiasV, setDiodeBiasV] = useState<number>(0.75);

  // -------------------------------------------------------------------------
  // 16. ZENER VOLTAGE REGULATOR
  // -------------------------------------------------------------------------
  const [zenerVin, setZenerVin] = useState<number>(12);
  const [zenerVz, setZenerVz] = useState<number>(6.2);
  const [zenerLoadOhm, setZenerLoadOhm] = useState<number>(470);
  const [zenerRsOhm, setZenerRsOhm] = useState<number>(220);

  // -------------------------------------------------------------------------
  // 17. ELECTRONIC COMPONENTS IDENTIFICATION & MULTIMETER
  // -------------------------------------------------------------------------
  const [compType, setCompType] = useState<'resistor' | 'capacitor' | 'diode' | 'led' | 'transistor' | 'ic'>('resistor');
  const [probeReversed, setProbeReversed] = useState<boolean>(false);
  const [band1Idx, setBand1Idx] = useState<number>(1); // Brown = 1
  const [band2Idx, setBand2Idx] = useState<number>(0); // Black = 0
  const [multIdx, setMultIdx] = useState<number>(2);  // Red = x10^2 = 1000 ohm (1 kΩ)

  // =========================================================================
  // RENDER HELPER FOR STAGE + CONTROLS
  // =========================================================================
  const renderExperiment = () => {
    switch (meta.id) {
      // ---------------------------------------------------------------------
      // P01: VERNIER CALIPERS
      // ---------------------------------------------------------------------
      case 'vernier': {
        const observedMm = Number((vernierObjectMm + vernierZeroErrorMm).toFixed(1));
        const msrMm = Math.floor(observedMm);
        const vsrDiv = Math.round((observedMm - msrMm) * 10);
        const trueReadingMm = Number((observedMm - vernierZeroErrorMm).toFixed(2));
        const jawShiftPx = 30 + observedMm * 5.4;
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 480 210" className="w-full h-52">
                  {/* Fixed Main Scale Body */}
                  <rect x="30" y="65" width="420" height="36" rx="4" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
                  {/* Fixed Left Jaw */}
                  <path d="M 30 101 L 30 180 L 52 150 L 52 101 Z" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
                  {/* Main Scale Ticks (0 to 60 mm) */}
                  {Array.from({ length: 61 }).map((_, mm) => {
                    const x = 52 + mm * 5.4;
                    const isCm = mm % 10 === 0;
                    const isHalf = mm % 5 === 0;
                    return (
                      <g key={mm}>
                        <line
                          x1={x}
                          y1="101"
                          x2={x}
                          y2={isCm ? 82 : isHalf ? 87 : 92}
                          stroke="#E2E8F0"
                          strokeWidth={isCm ? 1.5 : 1}
                        />
                        {isCm && (
                          <text x={x} y="78" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                            {mm / 10}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Measured Cylinder Between Jaws */}
                  <ellipse
                    cx={(52 + 22 + jawShiftPx) / 2}
                    cy="142"
                    rx={Math.max(4, (jawShiftPx - 30) / 2)}
                    ry="24"
                    fill="#F9731640"
                    stroke="#FB923C"
                    strokeWidth="2"
                  />

                  {/* Sliding Vernier Carriage */}
                  <g transform={`translate(${jawShiftPx - 30}, 0)`}>
                    <rect x="52" y="102" width="110" height="28" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                    <path d="M 52 102 L 52 180 L 70 150 L 70 130 Z" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.5" />
                    {/* 10 Vernier Scale Divisions (9 mm total = 0.9 mm each) */}
                    {Array.from({ length: 11 }).map((_, v) => {
                      const vx = 52 + v * (0.9 * 5.4);
                      const isMatch = v === vsrDiv;
                      return (
                        <line
                          key={v}
                          x1={vx}
                          y1="102"
                          x2={vx}
                          y2={v % 5 === 0 ? 118 : 113}
                          stroke={isMatch ? '#22C55E' : '#38BDF8'}
                          strokeWidth={isMatch ? 2 : 1}
                        />
                      );
                    })}
                    <text x="107" y="125" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                      Vernier (LC 0.01cm)
                    </text>
                  </g>
                </svg>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">MSR</div>
                  <div className="text-base font-bold text-white">{(msrMm / 10).toFixed(1)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">VSR Coincidence</div>
                  <div className="text-base font-bold text-emerald-400">{vsrDiv} div</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Zero Error</div>
                  <div className="text-base font-bold text-amber-400">
                    {vernierZeroErrorMm >= 0 ? '+' : ''}
                    {(vernierZeroErrorMm / 10).toFixed(2)} cm
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">True Diameter</div>
                  <div className="text-base font-bold text-orange-400">
                    {(trueReadingMm / 10).toFixed(2)} cm
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Object Diameter</span>
                  <span className="text-orange-400 font-bold">{(vernierObjectMm / 10).toFixed(2)} cm</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={50}
                  step={0.1}
                  value={vernierObjectMm}
                  onChange={(e) => setVernierObjectMm(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Calibrated Zero Error</span>
                  <span className="text-amber-400 font-bold">
                    {vernierZeroErrorMm >= 0 ? '+' : ''}
                    {(vernierZeroErrorMm / 10).toFixed(2)} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={-0.5}
                  max={0.5}
                  step={0.1}
                  value={vernierZeroErrorMm}
                  onChange={(e) => setVernierZeroErrorMm(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  addLog([
                    `${(msrMm / 10).toFixed(1)} cm`,
                    `${vsrDiv}`,
                    `${(observedMm / 10).toFixed(2)} cm`,
                    `${(trueReadingMm / 10).toFixed(2)} cm`,
                  ])
                }
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Log Caliper Reading</span>
              </button>

              {renderLogsTable(['MSR', 'VSD', 'Obs.', 'True'])}
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P02: SCREW GAUGE
      // ---------------------------------------------------------------------
      case 'screw_gauge': {
        const zeroErrMm = screwZeroErrorDiv * 0.01;
        const observedMm = Number((screwWireMm + zeroErrMm).toFixed(2));
        const psrMm = Math.floor(observedMm * 2) / 2; // 0.5 mm pitch steps
        const csrDiv = Math.round(((observedMm - psrMm) / 0.01) % 50);
        const trueMm = Number((observedMm - zeroErrMm).toFixed(2));
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 460 190" className="w-full h-48">
                  {/* U-Frame */}
                  <path d="M 60 100 Q 60 165 130 165 Q 200 165 200 100" fill="none" stroke="#475569" strokeWidth="14" strokeLinecap="round" />
                  {/* Anvil */}
                  <rect x="52" y="75" width="18" height="26" fill="#94A3B8" />
                  {/* Wire sample */}
                  <circle cx={70 + screwWireMm * 4} cy="88" r={Math.max(4, screwWireMm * 3.8)} fill="#F97316" />
                  {/* Spindle */}
                  <rect x={70 + screwWireMm * 7.6} y="80" width="135" height="16" fill="#CBD5E1" />
                  {/* Pitch Scale Sleeve */}
                  <rect x="200" y="65" width="120" height="46" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="205" y1="88" x2="315" y2="88" stroke="#38BDF8" strokeWidth="1.5" />
                  {Array.from({ length: 11 }).map((_, mm) => (
                    <line key={mm} x1={210 + mm * 9} y1="88" x2={210 + mm * 9} y2={mm % 5 === 0 ? 73 : 79} stroke="#E2E8F0" strokeWidth="1.2" />
                  ))}
                  {/* Circular Scale Thimble */}
                  <rect x={220 + observedMm * 8} y="55" width="90" height="66" rx="4" fill="#0F172A" stroke="#F97316" strokeWidth="2" />
                  <text x={265 + observedMm * 8} y="92" textAnchor="middle" fill="#FDBA74" fontSize="11" fontFamily="monospace">
                    CSR: {csrDiv}
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">PSR (Pitch 0.5mm)</div>
                  <div className="text-base font-bold text-white">{psrMm.toFixed(1)} mm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">CSR (LC 0.01mm)</div>
                  <div className="text-base font-bold text-sky-400">{csrDiv} div</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Zero Error</div>
                  <div className="text-base font-bold text-amber-400">
                    {zeroErrMm >= 0 ? '+' : ''}
                    {zeroErrMm.toFixed(2)} mm
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">True Diameter</div>
                  <div className="text-base font-bold text-orange-400">{trueMm.toFixed(2)} mm</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Wire Thickness</span>
                  <span className="text-orange-400 font-bold">{screwWireMm.toFixed(2)} mm</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={6.5}
                  step={0.01}
                  value={screwWireMm}
                  onChange={(e) => setScrewWireMm(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Zero Error (divisions)</span>
                  <span className="text-amber-400 font-bold">{screwZeroErrorDiv} div</span>
                </div>
                <input
                  type="range"
                  min={-8}
                  max={8}
                  step={1}
                  value={screwZeroErrorDiv}
                  onChange={(e) => setScrewZeroErrorDiv(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  addLog([
                    `${psrMm.toFixed(1)}mm`,
                    `${csrDiv}`,
                    `${observedMm.toFixed(2)}mm`,
                    `${trueMm.toFixed(2)}mm`,
                  ])
                }
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Log Screw Gauge Reading</span>
              </button>

              {renderLogsTable(['PSR', 'CSR', 'Obs.', 'True'])}
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P03: SIMPLE PENDULUM
      // ---------------------------------------------------------------------
      case 'pendulum': {
        const T = 2 * Math.PI * Math.sqrt(pendulumLength / pendulumGravity);
        const omega = Math.sqrt(pendulumGravity / pendulumLength);
        const thetaRad = ((pendulumAmpDeg * Math.PI) / 180) * Math.cos(omega * pendulumTime);
        const pivotX = 210;
        const pivotY = 26;
        const ropePx = 70 + pendulumLength * 85;
        const bobX = pivotX + ropePx * Math.sin(thetaRad);
        const bobY = pivotY + ropePx * Math.cos(thetaRad);
        const oscCount = Math.floor(pendulumTime / T);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-mono-num text-slate-400">
                  t = {pendulumTime.toFixed(2)} s · Oscillations: {oscCount}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPendulumRunning((r) => !r)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 text-white flex items-center gap-1"
                  >
                    {isPendulumRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPendulumRunning ? 'Pause' : 'Start'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendulumTime(0)}
                    className="p-1.5 rounded-lg bg-[#151724] border border-slate-700 text-slate-300"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-3 flex justify-center">
                <svg viewBox="0 0 420 275" className="w-full max-w-md h-60">
                  <line x1="90" y1="26" x2="330" y2="26" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                  <line x1="115" y1="26" x2="115" y2="260" stroke="#334155" strokeWidth="4" />
                  <line x1={pivotX} y1={pivotY} x2={pivotX} y2={pivotY + ropePx + 15} stroke="#334155" strokeDasharray="4 4" />
                  <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#CBD5E1" strokeWidth="2" />
                  <circle cx={pivotX} cy={pivotY} r="5" fill="#F97316" />
                  <circle cx={bobX} cy={bobY} r="14" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Time Period (T)</div>
                  <div className="text-base font-bold text-orange-400">{T.toFixed(3)} s</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">T²</div>
                  <div className="text-base font-bold text-sky-400">{(T * T).toFixed(3)} s²</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Frequency</div>
                  <div className="text-base font-bold text-emerald-400">{(1 / T).toFixed(3)} Hz</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Length (L)</span>
                  <span className="text-orange-400 font-bold">{pendulumLength.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min={0.2}
                  max={2.0}
                  step={0.05}
                  value={pendulumLength}
                  onChange={(e) => setPendulumLength(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Gravity (g)</span>
                  <span className="text-sky-400 font-bold">{pendulumGravity.toFixed(2)} m/s²</span>
                </div>
                <input
                  type="range"
                  min={1.6}
                  max={25}
                  step={0.05}
                  value={pendulumGravity}
                  onChange={(e) => setPendulumGravity(Number(e.target.value))}
                  className="w-full accent-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Amplitude (θ₀)</span>
                  <span className="text-emerald-400 font-bold">{pendulumAmpDeg}°</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={20}
                  step={1}
                  value={pendulumAmpDeg}
                  onChange={(e) => setPendulumAmpDeg(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const gMeas = (4 * Math.PI * Math.PI * pendulumLength) / (T * T);
                  addLog([
                    `${pendulumLength.toFixed(2)}m`,
                    `${T.toFixed(3)}s`,
                    `${(T * T).toFixed(2)}`,
                    `${gMeas.toFixed(2)}`,
                  ]);
                }}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Log Trial (L, T, g)</span>
              </button>

              {renderLogsTable(['L', 'T', 'T²', 'g (m/s²)'])}
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P04: METRE SCALE TORQUE BALANCE
      // ---------------------------------------------------------------------
      case 'metre_scale': {
        const tauLeft = knownMassG * knownDistCm;
        const tauRight = unknownMassG * sliderUnknownDistCm;
        const netTiltDeg = Math.max(-14, Math.min(14, (tauRight - tauLeft) / 280));
        const isBalanced = Math.abs(tauRight - tauLeft) <= 80;
        const idealDist = tauLeft / unknownMassG;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 460 220" className="w-full h-52">
                  {/* Knife-edge fulcrum at x=230 */}
                  <polygon points="230,115 215,155 245,155" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
                  <rect x="195" y="155" width="70" height="8" rx="3" fill="#334155" />

                  <g transform={`rotate(${netTiltDeg}, 230, 112)`}>
                    {/* Metre Scale Beam */}
                    <rect x="40" y="102" width="380" height="10" rx="2" fill="#E2E8F0" stroke="#94A3B8" />
                    {/* Known Mass on Left */}
                    <line x1={230 - knownDistCm * 3.6} y1="112" x2={230 - knownDistCm * 3.6} y2="145" stroke="#38BDF8" strokeWidth="2" />
                    <rect x={230 - knownDistCm * 3.6 - 14} y="145" width="28" height="26" rx="4" fill="#0284C7" />
                    <text x={230 - knownDistCm * 3.6} y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                      {knownMassG}g
                    </text>

                    {/* Unknown Mass on Right */}
                    <line x1={230 + sliderUnknownDistCm * 3.6} y1="112" x2={230 + sliderUnknownDistCm * 3.6} y2="145" stroke="#F97316" strokeWidth="2" />
                    <rect x={230 + sliderUnknownDistCm * 3.6 - 14} y="145" width="28" height="26" rx="4" fill="#EA580C" />
                    <text x={230 + sliderUnknownDistCm * 3.6} y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                      m?
                    </text>
                  </g>

                  <text x="230" y="34" textAnchor="middle" fill={isBalanced ? '#34D399' : '#FACC15'} fontSize="12" fontWeight="bold" fontFamily="monospace">
                    {isBalanced ? 'HORIZONTAL EQUILIBRIUM ACHIEVED!' : `Tilted (${tauLeft > tauRight ? 'Anticlockwise' : 'Clockwise'} heavy)`}
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Left Moment</div>
                  <div className="text-base font-bold text-sky-400">{tauLeft} g·cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Right Moment</div>
                  <div className="text-base font-bold text-orange-400">{tauRight} g·cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Calculated m₂</div>
                  <div className="text-base font-bold text-emerald-400">
                    {(tauLeft / Math.max(1, sliderUnknownDistCm)).toFixed(1)} g
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Known Mass m₁</span>
                  <span className="text-sky-400 font-bold">{knownMassG} g</span>
                </div>
                <input type="range" min={50} max={250} step={10} value={knownMassG} onChange={(e) => setKnownMassG(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Distance d₁ from Fulcrum</span>
                  <span className="text-sky-400 font-bold">{knownDistCm} cm</span>
                </div>
                <input type="range" min={10} max={45} step={1} value={knownDistCm} onChange={(e) => setKnownDistCm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Unknown Object (True = {unknownMassG}g) · Move d₂</span>
                  <span className="text-orange-400 font-bold">{sliderUnknownDistCm} cm</span>
                </div>
                <input type="range" min={5} max={45} step={0.5} value={sliderUnknownDistCm} onChange={(e) => setSliderUnknownDistCm(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <button
                type="button"
                onClick={() => setUnknownMassG([80, 120, 150, 200][Math.floor(Math.random() * 4)])}
                className="w-full py-2 rounded-xl text-xs font-semibold bg-[#141624] border border-slate-700 text-slate-200 hover:border-orange-500"
              >
                New Unknown Mass (Target d₂ ≈ {idealDist.toFixed(1)} cm)
              </button>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P05: YOUNG'S MODULUS
      // ---------------------------------------------------------------------
      case 'youngs_modulus': {
        const areaM2 = Math.PI * (wireRadiusMm / 1000) ** 2;
        const forceN = loadMassKg * 9.81;
        const stressMPa = forceN / areaM2 / 1e6;
        const strain = (forceN / (areaM2 * wireMaterialY * 1e9));
        const deltaLMm = strain * wireLengthM * 1000;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                {/* Searle's Wire Visual */}
                <svg viewBox="0 0 200 200" className="w-full h-44">
                  <rect x="40" y="12" width="120" height="10" rx="3" fill="#475569" />
                  <line x1="75" y1="22" x2="75" y2="145" stroke="#64748B" strokeWidth="2" />
                  <line x1="125" y1="22" x2="125" y2={145 + Math.min(28, deltaLMm * 10)} stroke="#F97316" strokeWidth={Math.max(1.5, wireRadiusMm * 3)} />
                  <rect x="65" y="145" width="20" height="18" rx="2" fill="#334155" />
                  <rect x="110" y={145 + Math.min(28, deltaLMm * 10)} width="30" height={10 + loadMassKg * 3} rx="3" fill="#EA580C" />
                  <text x="125" y="195" textAnchor="middle" fill="#FB923C" fontSize="10" fontFamily="monospace">
                    Δl = {deltaLMm.toFixed(3)} mm
                  </text>
                </svg>

                {/* Stress-Strain Line Graph */}
                <svg viewBox="0 0 220 180" className="w-full h-44">
                  <line x1="32" y1="150" x2="205" y2="150" stroke="#475569" strokeWidth="1.5" />
                  <line x1="32" y1="15" x2="32" y2="150" stroke="#475569" strokeWidth="1.5" />
                  <line x1="32" y1="150" x2="190" y2={Math.max(25, 150 - wireMaterialY * 0.55)} stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
                  <circle
                    cx={32 + Math.min(155, strain * 1.4e5)}
                    cy={Math.max(20, 150 - stressMPa * 0.4)}
                    r="5"
                    fill="#F97316"
                  />
                  <text x="115" y="170" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                    Strain (ε)
                  </text>
                  <text x="14" y="85" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace" transform="rotate(-90, 14, 85)">
                    Stress
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Stress (F/A)</div>
                  <div className="text-base font-bold text-sky-400">{stressMPa.toFixed(1)} MPa</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Elongation (Δl)</div>
                  <div className="text-base font-bold text-orange-400">{deltaLMm.toFixed(3)} mm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Young&apos;s Y</div>
                  <div className="text-base font-bold text-emerald-400">{wireMaterialY} GPa</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Steel (200 GPa)', val: 200 },
                  { label: 'Copper (110 GPa)', val: 110 },
                  { label: 'Brass (90 GPa)', val: 90 },
                ].map((mat) => (
                  <button
                    key={mat.label}
                    type="button"
                    onClick={() => setWireMaterialY(mat.val)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      wireMaterialY === mat.val
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {mat.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Slotted Mass (M)</span>
                  <span className="text-orange-400 font-bold">{loadMassKg.toFixed(1)} kg</span>
                </div>
                <input type="range" min={0.5} max={8} step={0.5} value={loadMassKg} onChange={(e) => setLoadMassKg(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Wire Radius (r)</span>
                  <span className="text-sky-400 font-bold">{wireRadiusMm.toFixed(2)} mm</span>
                </div>
                <input type="range" min={0.2} max={1.0} step={0.05} value={wireRadiusMm} onChange={(e) => setWireRadiusMm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Wire Length (L)</span>
                  <span className="text-emerald-400 font-bold">{wireLengthM.toFixed(1)} m</span>
                </div>
                <input type="range" min={1.0} max={4.0} step={0.5} value={wireLengthM} onChange={(e) => setWireLengthM(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P06: SURFACE TENSION CAPILLARY RISE
      // ---------------------------------------------------------------------
      case 'surface_tension': {
        const T = hasDetergent ? 0.032 : 0.0728; // N/m
        const rM = capillaryRadiusMm / 1000;
        const riseCm = ((2 * T) / (rM * 1000 * 9.81)) * 100;
        const fillPx = Math.min(130, riseCm * 14);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 380 220" className="w-full max-w-md h-52">
                  {/* Outer Beaker */}
                  <rect x="95" y="130" width="190" height="75" fill="#0EA5E925" stroke="#64748B" strokeWidth="2" />
                  {/* Capillary Tube */}
                  <rect x={190 - capillaryRadiusMm * 14} y="25" width={capillaryRadiusMm * 28} height="165" fill="#08090D" stroke="#CBD5E1" strokeWidth="1.5" />
                  {/* Risen Water Column */}
                  <rect
                    x={190 - capillaryRadiusMm * 14 + 1}
                    y={130 - fillPx}
                    width={Math.max(2, capillaryRadiusMm * 28 - 2)}
                    height={fillPx + 60}
                    fill={hasDetergent ? '#34D39980' : '#38BDF890'}
                  />
                  {/* Height Dimension Line */}
                  <line x1="230" y1="130" x2="230" y2={130 - fillPx} stroke="#F97316" strokeWidth="1.5" />
                  <text x="240" y={130 - fillPx / 2} fill="#FB923C" fontSize="11" fontFamily="monospace">
                    h = {riseCm.toFixed(2)} cm
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Capillary Rise (h)</div>
                  <div className="text-base font-bold text-orange-400">{riseCm.toFixed(2)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Surface Tension (T)</div>
                  <div className="text-base font-bold text-sky-400">{(T * 1000).toFixed(1)} mN/m</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Contact Angle (θ)</div>
                  <div className="text-base font-bold text-emerald-400">0° (Water-Glass)</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Capillary Inner Radius (r)</span>
                  <span className="text-sky-400 font-bold">{capillaryRadiusMm.toFixed(2)} mm</span>
                </div>
                <input type="range" min={0.15} max={0.8} step={0.05} value={capillaryRadiusMm} onChange={(e) => setCapillaryRadiusMm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>

              <button
                type="button"
                onClick={() => setHasDetergent((d) => !d)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                  hasDetergent
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                    : 'bg-[#141624] border-slate-700 text-slate-300 hover:border-orange-500'
                }`}
              >
                {hasDetergent ? 'Detergent Added (T lowered to 32 mN/m)' : 'Add Detergent to Water'}
              </button>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P07: VISCOSITY (STOKES' LAW)
      // ---------------------------------------------------------------------
      case 'viscosity': {
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-mono-num text-slate-400">
                  Steel Sphere (ρ = 7800 kg/m³) falling in {fluidType}
                </div>
                <button
                  type="button"
                  onClick={() => setIsDropRunning((r) => !r)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 text-white"
                >
                  {isDropRunning ? 'Pause' : 'Drop'}
                </button>
              </div>
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 320 220" className="w-full max-w-sm h-52">
                  <rect x="115" y="18" width="90" height="190" rx="8" fill={fluidType === 'glycerine' ? '#FACC1522' : fluidType === 'castor' ? '#F9731622' : '#38BDF822'} stroke="#64748B" strokeWidth="2" />
                  <line x1="105" y1="65" x2="215" y2="65" stroke="#34D399" strokeDasharray="3 3" />
                  <line x1="105" y1="165" x2="215" y2="165" stroke="#34D399" strokeDasharray="3 3" />
                  <text x="222" y="69" fill="#34D399" fontSize="10" fontFamily="monospace">Mark A</text>
                  <text x="222" y="169" fill="#34D399" fontSize="10" fontFamily="monospace">Mark B</text>
                  <circle cx="160" cy={30 + dropProgress * 1.65} r={4 + sphereRadiusMm * 2.5} fill="#CBD5E1" stroke="#FFFFFF" />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Terminal Vel (v_t)</div>
                  <div className="text-base font-bold text-orange-400">{(terminalVelocityMs * 100).toFixed(2)} cm/s</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Viscosity (η)</div>
                  <div className="text-base font-bold text-sky-400">{fluidEta} Pa·s</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Drag Force (6πηrv)</div>
                  <div className="text-base font-bold text-emerald-400">
                    {((6 * Math.PI * fluidEta * rMeters * terminalVelocityMs) * 1000).toFixed(2)} mN
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {(['glycerine', 'castor', 'water'] as const).map((fl) => (
                  <button
                    key={fl}
                    type="button"
                    onClick={() => setFluidType(fl)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border ${
                      fluidType === fl
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {fl}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Sphere Radius (r)</span>
                  <span className="text-orange-400 font-bold">{sphereRadiusMm.toFixed(1)} mm</span>
                </div>
                <input type="range" min={1.0} max={4.0} step={0.2} value={sphereRadiusMm} onChange={(e) => setSphereRadiusMm(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P08: RESONANCE TUBE (SPEED OF SOUND)
      // ---------------------------------------------------------------------
      case 'resonance_tube': {
        const speedSound = 331.5 + 0.6 * roomTempC; // m/s
        const lambdaCm = (speedSound / forkFreqHz) * 100;
        const endCorrCm = 1.2;
        const l1 = lambdaCm / 4 - endCorrCm;
        const l2 = (3 * lambdaCm) / 4 - endCorrCm;
        const res1Match = Math.abs(airColumnCm - l1) < 1.2;
        const res2Match = Math.abs(airColumnCm - l2) < 1.2;
        const isResonant = res1Match || res2Match;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 380 230" className="w-full max-w-md h-56">
                  {/* Tuning Fork */}
                  <path d="M 178 12 L 178 35 M 202 12 L 202 35 M 178 35 Q 190 45 202 35 M 190 40 L 190 54" stroke={isResonant ? '#FACC15' : '#94A3B8'} strokeWidth="3" fill="none" />
                  {/* Vertical Glass Tube */}
                  <rect x="170" y="60" width="40" height="150" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                  {/* Water level */}
                  <rect
                    x="171"
                    y={60 + Math.min(145, airColumnCm * 2.2)}
                    width="38"
                    height={Math.max(4, 150 - Math.min(145, airColumnCm * 2.2))}
                    fill="#38BDF870"
                  />
                  {/* Loud Resonance indicator */}
                  {isResonant && (
                    <text x="230" y="90" fill="#34D399" fontSize="12" fontWeight="bold" fontFamily="monospace">
                      LOUD RESONANCE! ({res1Match ? '1st' : '2nd'} mode)
                    </text>
                  )}
                  <text x="230" y="130" fill="#FB923C" fontSize="11" fontFamily="monospace">
                    Air Col = {airColumnCm.toFixed(1)} cm
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">1st Resonance (l₁)</div>
                  <div className="text-base font-bold text-sky-400">{l1.toFixed(1)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">2nd Resonance (l₂)</div>
                  <div className="text-base font-bold text-orange-400">{l2.toFixed(1)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Speed v = 2f(l₂−l₁)</div>
                  <div className="text-base font-bold text-emerald-400">{speedSound.toFixed(1)} m/s</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Air Column Length (l)</span>
                  <span className="text-orange-400 font-bold">{airColumnCm.toFixed(1)} cm</span>
                </div>
                <input type="range" min={8} max={65} step={0.2} value={airColumnCm} onChange={(e) => setAirColumnCm(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Tuning Fork Frequency (f)</span>
                  <span className="text-sky-400 font-bold">{forkFreqHz} Hz</span>
                </div>
                <input type="range" min={384} max={640} step={32} value={forkFreqHz} onChange={(e) => setForkFreqHz(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Room Temp</span>
                  <span className="text-emerald-400 font-bold">{roomTempC} °C</span>
                </div>
                <input type="range" min={10} max={45} step={1} value={roomTempC} onChange={(e) => setRoomTempC(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P09: CALORIMETRY (METHOD OF MIXTURES)
      // ---------------------------------------------------------------------
      case 'calorimeter': {
        const cw = 4.184;
        const W = 12 * 0.386; // copper calorimeter water equivalent
        const tf =
          (solidMassG * solidSpecificHeat * solidTempC + (waterMassG * cw + W) * waterInitC) /
          (solidMassG * solidSpecificHeat + waterMassG * cw + W);
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 380 200" className="w-full max-w-md h-48">
                  <rect x="115" y="45" width="150" height="130" rx="6" fill="#0F172A" stroke="#B45309" strokeWidth="4" />
                  <rect x="120" y="90" width="140" height="80" fill="#38BDF855" />
                  <rect x="170" y="130" width="40" height="34" rx="4" fill="#EA580C" />
                  <line x1="235" y1="25" x2="235" y2="145" stroke="#EF4444" strokeWidth="3" />
                  <circle cx="235" cy="148" r="5" fill="#EF4444" />
                  <text x="190" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="monospace">
                    T_final = {tf.toFixed(2)} °C
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Final Temp (T_f)</div>
                  <div className="text-base font-bold text-orange-400">{tf.toFixed(2)} °C</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Heat Transferred (Q)</div>
                  <div className="text-base font-bold text-sky-400">
                    {(solidMassG * solidSpecificHeat * (solidTempC - tf)).toFixed(0)} J
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Specific Heat (c_s)</div>
                  <div className="text-base font-bold text-emerald-400">{solidSpecificHeat} J/g·°C</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Copper (0.386)', val: 0.386 },
                  { label: 'Iron (0.450)', val: 0.45 },
                  { label: 'Aluminium (0.900)', val: 0.9 },
                ].map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setSolidSpecificHeat(m.val)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      solidSpecificHeat === m.val
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Hot Solid Mass</span>
                  <span className="text-orange-400 font-bold">{solidMassG} g</span>
                </div>
                <input type="range" min={50} max={250} step={10} value={solidMassG} onChange={(e) => setSolidMassG(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Solid Temp (T_s)</span>
                  <span className="text-red-400 font-bold">{solidTempC} °C</span>
                </div>
                <input type="range" min={60} max={150} step={5} value={solidTempC} onChange={(e) => setSolidTempC(Number(e.target.value))} className="w-full accent-red-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Water Mass</span>
                  <span className="text-sky-400 font-bold">{waterMassG} g</span>
                </div>
                <input type="range" min={80} max={250} step={10} value={waterMassG} onChange={(e) => setWaterMassG(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P10: TRAVELLING MICROSCOPE SLAB
      // ---------------------------------------------------------------------
      case 'travelling_microscope': {
        const r1 = 10.0;
        const r3 = Number((r1 + slabThicknessMm).toFixed(2));
        const shift = slabThicknessMm * (1 - 1 / slabMu);
        const r2 = Number((r1 + shift).toFixed(2));
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 380 200" className="w-full max-w-md h-48">
                  <rect x="90" y={150 - slabThicknessMm * 2.5} width="200" height={slabThicknessMm * 2.5} fill="#38BDF825" stroke="#38BDF8" strokeWidth="2" />
                  <circle cx="190" cy="150" r="4" fill="#EF4444" />
                  <text x="202" y="154" fill="#EF4444" fontSize="10" fontFamily="monospace">Real Mark (R₁)</text>
                  <circle cx="190" cy={150 - shift * 2.5} r="4" fill="#34D399" />
                  <text x="202" y={154 - shift * 2.5} fill="#34D399" fontSize="10" fontFamily="monospace">Apparent Mark (R₂)</text>
                  <circle cx="190" cy={150 - slabThicknessMm * 2.5} r="3.5" fill="#FACC15" />
                  <text x="202" y={145 - slabThicknessMm * 2.5} fill="#FACC15" fontSize="10" fontFamily="monospace">Lycopodium Top (R₃)</text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Normal Shift (R₂−R₁)</div>
                  <div className="text-base font-bold text-emerald-400">{shift.toFixed(2)} mm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Apparent Depth (R₃−R₂)</div>
                  <div className="text-base font-bold text-sky-400">{(r3 - r2).toFixed(2)} mm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Refractive Index (μ)</div>
                  <div className="text-base font-bold text-orange-400">{((r3 - r1) / (r3 - r2)).toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Slab Thickness (t)</span>
                  <span className="text-sky-400 font-bold">{slabThicknessMm.toFixed(1)} mm</span>
                </div>
                <input type="range" min={10} max={36} step={1} value={slabThicknessMm} onChange={(e) => setSlabThicknessMm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Slab μ</span>
                  <span className="text-orange-400 font-bold">{slabMu.toFixed(2)}</span>
                </div>
                <input type="range" min={1.33} max={1.8} step={0.01} value={slabMu} onChange={(e) => setSlabMu(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P11: GLASS PRISM MINIMUM DEVIATION
      // ---------------------------------------------------------------------
      case 'prism': {
        const A = (prismAngleDeg * Math.PI) / 180;
        const iRad = (incidenceDeg * Math.PI) / 180;
        const r1 = Math.asin(Math.min(0.999, Math.sin(iRad) / prismMu));
        const r2 = A - r1;
        const sinE = prismMu * Math.sin(r2);
        const tirOccurs = Math.abs(sinE) > 1;
        const eDeg = tirOccurs ? 90 : (Math.asin(sinE) * 180) / Math.PI;
        const devDeg = tirOccurs ? 0 : incidenceDeg + eDeg - prismAngleDeg;
        const minDevDeg = (2 * Math.asin(Math.min(0.999, prismMu * Math.sin(A / 2))) * 180) / Math.PI - prismAngleDeg;
        const idealI = (prismAngleDeg + minDevDeg) / 2;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 380 200" className="w-full max-w-md h-48">
                  <polygon points="190,30 115,170 265,170" fill="#38BDF820" stroke="#38BDF8" strokeWidth="2" />
                  {/* Incident Ray */}
                  <line x1="65" y1={130 + (incidenceDeg - 48) * 0.8} x2="152" y2="100" stroke="#FACC15" strokeWidth="2.5" />
                  {/* Internal Ray */}
                  <line x1="152" y1="100" x2="228" y2={tirOccurs ? 150 : 100 + (incidenceDeg - idealI) * 0.4} stroke="#FB923C" strokeWidth="2.5" />
                  {/* Emergent Ray */}
                  {!tirOccurs && (
                    <line x1="228" y1={100 + (incidenceDeg - idealI) * 0.4} x2="320" y2={125 + devDeg * 0.6} stroke="#34D399" strokeWidth="2.5" />
                  )}
                  <text x="190" y="190" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
                    {tirOccurs ? 'Total Internal Reflection!' : `i = ${incidenceDeg}° · e = ${eDeg.toFixed(1)}° · δ = ${devDeg.toFixed(1)}°`}
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Deviation (δ)</div>
                  <div className="text-base font-bold text-orange-400">{tirOccurs ? 'TIR' : `${devDeg.toFixed(1)}°`}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Min Deviation (δ_m)</div>
                  <div className="text-base font-bold text-emerald-400">{minDevDeg.toFixed(1)}°</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Ideal i (= e)</div>
                  <div className="text-base font-bold text-sky-400">{idealI.toFixed(1)}°</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Angle of Incidence (i)</span>
                  <span className="text-orange-400 font-bold">{incidenceDeg}°</span>
                </div>
                <input type="range" min={25} max={80} step={1} value={incidenceDeg} onChange={(e) => setIncidenceDeg(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Prism Angle (A)</span>
                  <span className="text-sky-400 font-bold">{prismAngleDeg}°</span>
                </div>
                <input type="range" min={45} max={70} step={5} value={prismAngleDeg} onChange={(e) => setPrismAngleDeg(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Glass Refractive Index (μ)</span>
                  <span className="text-emerald-400 font-bold">{prismMu.toFixed(2)}</span>
                </div>
                <input type="range" min={1.4} max={1.7} step={0.02} value={prismMu} onChange={(e) => setPrismMu(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P12: OPTICS BENCH (CONVEX LENS, CONCAVE MIRROR, CONCAVE LENS)
      // ---------------------------------------------------------------------
      case 'optics_bench': {
        const u = -opticDistCm;
        const f = opticMode === 'convex_lens' ? opticFocalCm : -opticFocalCm;
        const isMirror = opticMode === 'concave_mirror';
        const v = isMirror
          ? Math.abs(u - f) < 0.1
            ? Infinity
            : (f * u) / (u - f)
          : Math.abs(u + f) < 0.1
          ? Infinity
          : (f * u) / (u + f);
        const m = v === Infinity ? Infinity : isMirror ? -v / u : v / u;
        const centerX = isMirror ? 340 : 240;
        const axisY = 120;
        const sc = 2.2;
        const objX = centerX + u * sc;
        const objTopY = axisY - opticHeightCm * 9;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'convex_lens', label: 'Convex Lens' },
                    { id: 'concave_mirror', label: 'Concave Mirror' },
                    { id: 'concave_lens', label: 'Concave Lens' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setOpticMode(mode.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      opticMode === mode.id
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-3">
                <svg viewBox="0 0 480 240" className="w-full h-56">
                  <line x1="20" y1={axisY} x2="460" y2={axisY} stroke="#475569" strokeWidth="1.5" />
                  {isMirror ? (
                    <path d={`M ${centerX - 8} 35 Q ${centerX + 18} ${axisY} ${centerX - 8} 205`} fill="none" stroke="#38BDF8" strokeWidth="4" />
                  ) : (
                    <path
                      d={
                        opticMode === 'convex_lens'
                          ? `M ${centerX} 35 Q ${centerX + 16} ${axisY} ${centerX} 205 Q ${centerX - 16} ${axisY} ${centerX} 35 Z`
                          : `M ${centerX - 10} 35 Q ${centerX} ${axisY} ${centerX - 10} 205 L ${centerX + 10} 205 Q ${centerX} ${axisY} ${centerX + 10} 35 Z`
                      }
                      fill="#0EA5E925"
                      stroke="#38BDF8"
                      strokeWidth="2"
                    />
                  )}
                  {/* Object */}
                  <line x1={objX} y1={axisY} x2={objX} y2={objTopY} stroke="#F97316" strokeWidth="3" />
                  {/* Rays */}
                  <line x1={objX} y1={objTopY} x2={centerX} y2={objTopY} stroke="#FACC15" strokeWidth="1.5" />
                  {v !== Infinity && Math.abs(v) < 100 && (() => {
                    const imgX = centerX + v * sc;
                    const imgY = Math.max(15, Math.min(225, axisY - (m as number) * opticHeightCm * 9));
                    return (
                      <>
                        <line x1={centerX} y1={objTopY} x2={imgX} y2={imgY} stroke="#FACC15" strokeWidth="1.5" />
                        <line x1={objX} y1={objTopY} x2={imgX} y2={imgY} stroke="#34D399" strokeWidth="1.2" />
                        <line x1={centerX} y1={axisY} x2={imgX} y2={imgY} stroke="#34D399" strokeWidth="1.2" />
                        <line x1={imgX} y1={axisY} x2={imgX} y2={imgY} stroke="#38BDF8" strokeWidth="3" />
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Image (v)</div>
                  <div className="text-base font-bold text-sky-400">
                    {v === Infinity ? '∞' : `${v.toFixed(1)} cm`}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Magnification (m)</div>
                  <div className="text-base font-bold text-orange-400">
                    {m === Infinity ? '∞' : `${(m as number).toFixed(2)}×`}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Focal Length (f)</div>
                  <div className="text-base font-bold text-emerald-400">{f} cm</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">|Focal Length| (|f|)</span>
                  <span className="text-emerald-400 font-bold">{opticFocalCm} cm</span>
                </div>
                <input type="range" min={10} max={30} step={1} value={opticFocalCm} onChange={(e) => setOpticFocalCm(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Object Distance (u)</span>
                  <span className="text-orange-400 font-bold">-{opticDistCm} cm</span>
                </div>
                <input type="range" min={6} max={75} step={1} value={opticDistCm} onChange={(e) => setOpticDistCm(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Object Height</span>
                  <span className="text-sky-400 font-bold">{opticHeightCm} cm</span>
                </div>
                <input type="range" min={1} max={5} step={0.5} value={opticHeightCm} onChange={(e) => setOpticHeightCm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P13: OHM'S LAW CIRCUIT
      // ---------------------------------------------------------------------
      case 'ohm': {
        const vr = ohmCurrent * loadOhm;
        const pW = ohmCurrent * vr;
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSwitchClosed((s) => !s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                    switchClosed ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Key: {switchClosed ? 'CLOSED' : 'OPEN'}</span>
                </button>
              </div>
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-3">
                <svg viewBox="0 0 440 200" className="w-full h-48">
                  <rect x="55" y="38" width="330" height="124" fill="none" stroke={switchClosed ? '#38BDF8' : '#475569'} strokeWidth="2.5" rx="8" />
                  {switchClosed && [0, 33, 66].map((o) => (
                    <circle key={o} cx={55 + (((pulsePhase + o) % 100) / 100) * 330} cy="38" r="4" fill="#FACC15" />
                  ))}
                  <rect x="170" y="27" width="100" height="22" rx="4" fill="#141624" stroke="#F97316" strokeWidth="2" />
                  <text x="220" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">R = {loadOhm}Ω</text>
                  <rect x="165" y="151" width="110" height="22" rx="4" fill="#141624" stroke="#64748B" strokeWidth="2" />
                  <text x="220" y="166" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="monospace">Rh = {rheostatOhm}Ω</text>
                  <text x="24" y="104" fill="#FB923C" fontSize="11" fontFamily="monospace">{emfV}V</text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Current (I)</div>
                  <div className="text-base font-bold text-sky-400">{ohmCurrent.toFixed(3)} A</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Voltage (V_R)</div>
                  <div className="text-base font-bold text-emerald-400">{vr.toFixed(2)} V</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Power (I²R)</div>
                  <div className="text-base font-bold text-orange-400">{pW.toFixed(2)} W</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">EMF (V)</span>
                  <span className="text-orange-400 font-bold">{emfV} V</span>
                </div>
                <input type="range" min={1} max={24} step={1} value={emfV} onChange={(e) => setEmfV(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Load R</span>
                  <span className="text-emerald-400 font-bold">{loadOhm} Ω</span>
                </div>
                <input type="range" min={2} max={100} step={2} value={loadOhm} onChange={(e) => setLoadOhm(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Rheostat Rh</span>
                  <span className="text-sky-400 font-bold">{rheostatOhm} Ω</span>
                </div>
                <input type="range" min={0} max={50} step={1} value={rheostatOhm} onChange={(e) => setRheostatOhm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <button
                type="button"
                disabled={!switchClosed}
                onClick={() => addLog([`${vr.toFixed(2)}V`, `${ohmCurrent.toFixed(3)}A`, `${loadOhm + rheostatOhm}Ω`, `${pW.toFixed(2)}W`])}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-600 to-red-600 text-white disabled:opacity-40"
              >
                Log V-I Point
              </button>
              {renderLogsTable(['V_R', 'I', 'R_tot', 'P'])}
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P14: METRE BRIDGE
      // ---------------------------------------------------------------------
      case 'metre_bridge': {
        const trueNullCm = (100 * knownBoxOhm) / (knownBoxOhm + trueUnknownOhm);
        const deflection = Math.max(-30, Math.min(30, (jockeyCm - trueNullCm) * 1.4));
        const isNull = Math.abs(jockeyCm - trueNullCm) < 0.6;
        const measuredX = (knownBoxOhm * (100 - jockeyCm)) / Math.max(0.5, jockeyCm);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 460 200" className="w-full h-48">
                  {/* Copper Strips & Resistance Gaps */}
                  <rect x="40" y="45" width="70" height="8" fill="#D97706" />
                  <rect x="195" y="45" width="70" height="8" fill="#D97706" />
                  <rect x="350" y="45" width="70" height="8" fill="#D97706" />
                  <rect x="115" y="38" width="75" height="22" rx="4" fill="#141624" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="152" y="53" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="monospace">R={knownBoxOhm}Ω</text>
                  <rect x="270" y="38" width="75" height="22" rx="4" fill="#141624" stroke="#F97316" strokeWidth="1.5" />
                  <text x="307" y="53" textAnchor="middle" fill="#FB923C" fontSize="10" fontFamily="monospace">X=?</text>

                  {/* 100 cm Resistance Wire */}
                  <line x1="40" y1="155" x2="420" y2="155" stroke="#CBD5E1" strokeWidth="3" />
                  <text x="40" y="175" fill="#94A3B8" fontSize="10" fontFamily="monospace">0 cm</text>
                  <text x="410" y="175" fill="#94A3B8" fontSize="10" fontFamily="monospace">100 cm</text>

                  {/* Galvanometer */}
                  <circle cx="230" cy="95" r="20" fill="#0F172A" stroke={isNull ? '#10B981' : '#94A3B8'} strokeWidth="2" />
                  <line x1="230" y1="104" x2={230 + deflection * 0.5} y2="80" stroke={isNull ? '#10B981' : '#EF4444'} strokeWidth="2" />
                  <text x="230" y="109" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="monospace">G</text>

                  {/* Jockey Connection */}
                  <line x1="230" y1="115" x2={40 + jockeyCm * 3.8} y2="155" stroke="#FACC15" strokeWidth="1.5" />
                  <circle cx={40 + jockeyCm * 3.8} cy="155" r="5" fill="#FACC15" />
                  <text x={40 + jockeyCm * 3.8} y="190" textAnchor="middle" fill="#FACC15" fontSize="10" fontFamily="monospace">
                    {isNull ? 'NULL POINT!' : `l = ${jockeyCm.toFixed(1)} cm`}
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Balancing Length (l)</div>
                  <div className="text-base font-bold text-amber-400">{jockeyCm.toFixed(1)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Galvanometer</div>
                  <div className={`text-base font-bold ${isNull ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isNull ? '0 (Null)' : `${deflection.toFixed(1)} div`}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Calculated X</div>
                  <div className="text-base font-bold text-orange-400">{measuredX.toFixed(2)} Ω</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Slide Jockey (l)</span>
                  <span className="text-amber-400 font-bold">{jockeyCm.toFixed(1)} cm</span>
                </div>
                <input type="range" min={5} max={95} step={0.5} value={jockeyCm} onChange={(e) => setJockeyCm(Number(e.target.value))} className="w-full accent-amber-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Known Resistance Box (R)</span>
                  <span className="text-sky-400 font-bold">{knownBoxOhm} Ω</span>
                </div>
                <input type="range" min={2} max={30} step={1} value={knownBoxOhm} onChange={(e) => setKnownBoxOhm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <button
                type="button"
                onClick={() => setTrueUnknownOhm([6, 12, 15, 22, 28][Math.floor(Math.random() * 5)])}
                className="w-full py-2 rounded-xl text-xs font-semibold bg-[#141624] border border-slate-700 text-slate-200 hover:border-orange-500"
              >
                Swap Unknown Wire (Target Null ≈ {trueNullCm.toFixed(1)} cm)
              </button>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P15: POTENTIOMETER
      // ---------------------------------------------------------------------
      case 'potentiometer': {
        const driverV = 4.0;
        const gradVperCm = driverV / 400; // 400 cm wire -> 0.01 V/cm
        const l1 = cell1Emf / gradVperCm;
        const l2 = cell2Emf / gradVperCm;
        const termV1 = potShuntClosed ? (cell1Emf * potShuntR) / (potShuntR + cell1InternalR) : cell1Emf;
        const lClosed = termV1 / gradVperCm;
        const activeNull = potActiveCell === 1 ? lClosed : l2;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPotActiveCell(1)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    potActiveCell === 1 ? 'bg-orange-600/20 border-orange-500 text-orange-300' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  Connect Cell E₁ ({cell1Emf}V)
                </button>
                <button
                  type="button"
                  onClick={() => setPotActiveCell(2)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    potActiveCell === 2 ? 'bg-sky-600/20 border-sky-500 text-sky-300' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  Connect Cell E₂ ({cell2Emf}V)
                </button>
                <button
                  type="button"
                  onClick={() => setPotShuntClosed((s) => !s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    potShuntClosed ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                  }`}
                >
                  Shunt Key K₂: {potShuntClosed ? 'CLOSED' : 'OPEN'}
                </button>
              </div>
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 460 175" className="w-full h-44">
                  <line x1="40" y1="60" x2="420" y2="60" stroke="#94A3B8" strokeWidth="3" />
                  <line x1="40" y1="90" x2="420" y2="90" stroke="#94A3B8" strokeWidth="3" />
                  <line x1="40" y1="120" x2="420" y2="120" stroke="#94A3B8" strokeWidth="3" />
                  <line x1="40" y1="150" x2="420" y2="150" stroke="#94A3B8" strokeWidth="3" />
                  <circle cx={40 + ((activeNull % 100) / 100) * 380} cy={60 + Math.floor(activeNull / 100) * 30} r="6" fill="#34D399" />
                  <text x="230" y="30" textAnchor="middle" fill="#34D399" fontSize="12" fontFamily="monospace">
                    Null Point = {activeNull.toFixed(1)} cm (k = {gradVperCm.toFixed(3)} V/cm)
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">E₁ / E₂ (= l₁/l₂)</div>
                  <div className="text-base font-bold text-sky-400">{(l1 / l2).toFixed(2)}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Active Null Length</div>
                  <div className="text-base font-bold text-emerald-400">{activeNull.toFixed(1)} cm</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Internal r = R(l₁/l′−1)</div>
                  <div className="text-base font-bold text-orange-400">{cell1InternalR.toFixed(2)} Ω</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Cell E₁ EMF</span>
                  <span className="text-orange-400 font-bold">{cell1Emf.toFixed(2)} V</span>
                </div>
                <input type="range" min={0.8} max={2.5} step={0.1} value={cell1Emf} onChange={(e) => setCell1Emf(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Cell E₁ Internal r</span>
                  <span className="text-sky-400 font-bold">{cell1InternalR.toFixed(1)} Ω</span>
                </div>
                <input type="range" min={0.5} max={5.0} step={0.5} value={cell1InternalR} onChange={(e) => setCell1InternalR(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Shunt Resistance R</span>
                  <span className="text-emerald-400 font-bold">{potShuntR.toFixed(1)} Ω</span>
                </div>
                <input type="range" min={2.0} max={20.0} step={1.0} value={potShuntR} onChange={(e) => setPotShuntR(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P16: GALVANOMETER HALF-DEFLECTION
      // ---------------------------------------------------------------------
      case 'galvanometer': {
        const thetaFull = Math.min(30, Math.round((2 / (galvSeriesR + trueGalvG)) * 45000));
        const thetaWithShunt = galvShuntClosed
          ? Math.round(thetaFull * (galvShuntS / (galvShuntS + trueGalvG)))
          : thetaFull;
        const measuredG = (galvSeriesR * galvShuntS) / Math.max(1, galvSeriesR - galvShuntS);
        const kMerit = 2 / ((galvSeriesR + trueGalvG) * Math.max(1, thetaFull));

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono-num text-slate-400">
                  Adjust S until needle reads θ/2 = {(thetaFull / 2).toFixed(1)} div
                </span>
                <button
                  type="button"
                  onClick={() => setGalvShuntClosed((s) => !s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    galvShuntClosed ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Shunt Key K₂: {galvShuntClosed ? 'CLOSED' : 'OPEN'}
                </button>
              </div>
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4 flex justify-center">
                <svg viewBox="0 0 360 180" className="w-full max-w-sm h-44">
                  <path d="M 80 140 A 100 100 0 0 1 280 140" fill="none" stroke="#475569" strokeWidth="3" />
                  <circle cx="180" cy="145" r="8" fill="#F97316" />
                  <line
                    x1="180"
                    y1="145"
                    x2={180 + Math.sin(((thetaWithShunt - 15) * 3.5 * Math.PI) / 180) * 85}
                    y2={145 - Math.cos(((thetaWithShunt - 15) * 3.5 * Math.PI) / 180) * 85}
                    stroke="#38BDF8"
                    strokeWidth="3"
                  />
                  <text x="180" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="monospace">
                    Deflection θ = {thetaWithShunt} div
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Deflection</div>
                  <div className="text-base font-bold text-sky-400">{thetaWithShunt} div</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">G = RS/(R−S)</div>
                  <div className="text-base font-bold text-orange-400">{measuredG.toFixed(1)} Ω</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Figure of Merit k</div>
                  <div className="text-base font-bold text-emerald-400">
                    {(kMerit * 1e6).toFixed(1)} μA/div
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">High Series Resistance R</span>
                  <span className="text-sky-400 font-bold">{galvSeriesR} Ω</span>
                </div>
                <input type="range" min={2000} max={9000} step={500} value={galvSeriesR} onChange={(e) => setGalvSeriesR(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Shunt Resistance S</span>
                  <span className="text-orange-400 font-bold">{galvShuntS} Ω</span>
                </div>
                <input type="range" min={20} max={200} step={5} value={galvShuntS} onChange={(e) => setGalvShuntS(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P17: P-N JUNCTION DIODE I-V CURVE
      // ---------------------------------------------------------------------
      case 'pn_diode': {
        const knee = diodeMaterial === 'Si' ? 0.7 : 0.3;
        const currentMa =
          diodeBiasV >= 0
            ? diodeBiasV < knee * 0.6
              ? 0.05
              : Math.min(80, Number((Math.exp((diodeBiasV - knee) * 6.5) * 4).toFixed(2)))
            : diodeBiasV < -5
            ? -25
            : -0.02;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex gap-2">
                {(['Si', 'Ge'] as const).map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => setDiodeMaterial(mat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      diodeMaterial === mat ? 'bg-orange-600/20 border-orange-500 text-orange-300' : 'bg-[#0B0C12] border-slate-800 text-slate-400'
                    }`}
                  >
                    {mat === 'Si' ? 'Silicon (Knee 0.7V)' : 'Germanium (Knee 0.3V)'}
                  </button>
                ))}
              </div>
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 380 190" className="w-full h-48">
                  <line x1="170" y1="15" x2="170" y2="175" stroke="#475569" strokeWidth="1.5" />
                  <line x1="20" y1="115" x2="360" y2="115" stroke="#475569" strokeWidth="1.5" />
                  {/* Forward exponential curve */}
                  <path
                    d={`M 170 115 L ${170 + knee * 110} 113 Q ${170 + knee * 135} 105 ${170 + knee * 150 + 35} 22`}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.5"
                  />
                  {/* Reverse curve */}
                  <path d="M 170 115 L 65 117 L 55 168" fill="none" stroke="#EF4444" strokeWidth="2.5" />
                  <circle
                    cx={170 + diodeBiasV * (diodeBiasV >= 0 ? 130 : 20)}
                    cy={diodeBiasV >= 0 ? Math.max(20, 115 - currentMa * 1.1) : 116}
                    r="5"
                    fill="#FACC15"
                  />
                  <text x="305" y="130" fill="#94A3B8" fontSize="10" fontFamily="monospace">+V (Forward)</text>
                  <text x="30" y="130" fill="#94A3B8" fontSize="10" fontFamily="monospace">-V (Reverse)</text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Bias Voltage</div>
                  <div className="text-base font-bold text-sky-400">{diodeBiasV.toFixed(2)} V</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Diode Current</div>
                  <div className="text-base font-bold text-emerald-400">{currentMa} mA</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Regime</div>
                  <div className="text-base font-bold text-orange-400">
                    {diodeBiasV >= knee ? 'Forward Conducting' : diodeBiasV >= 0 ? 'Sub-Knee' : 'Reverse Cutoff'}
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Applied Bias Voltage (V)</span>
                  <span className="text-orange-400 font-bold">{diodeBiasV.toFixed(2)} V</span>
                </div>
                <input type="range" min={-5} max={1.1} step={0.05} value={diodeBiasV} onChange={(e) => setDiodeBiasV(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P16: ZENER DIODE VOLTAGE REGULATOR & BREAKDOWN
      // ---------------------------------------------------------------------
      case 'zener_diode': {
        const vThevenin = (zenerVin * zenerLoadOhm) / (zenerRsOhm + zenerLoadOhm);
        const isRegulating = vThevenin >= zenerVz;
        const vOut = isRegulating ? zenerVz : vThevenin;
        const iSeriesMa = ((zenerVin - vOut) / zenerRsOhm) * 1000;
        const iLoadMa = (vOut / zenerLoadOhm) * 1000;
        const iZenerMa = Math.max(0, iSeriesMa - iLoadMa);

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 420 175" className="w-full h-44">
                  <rect x="40" y="35" width="335" height="100" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <rect x="115" y="25" width="70" height="20" rx="3" fill="#141624" stroke="#F97316" strokeWidth="1.5" />
                  <text x="150" y="39" textAnchor="middle" fill="#FB923C" fontSize="10" fontFamily="monospace">Rs={zenerRsOhm}Ω</text>
                  <line x1="250" y1="35" x2="250" y2="135" stroke="#A855F7" strokeWidth="2" />
                  <polygon points="240,95 260,95 250,75" fill={isRegulating ? '#34D399' : '#64748B'} />
                  <path d="M 237 72 L 240 75 L 260 75 L 263 78" fill="none" stroke="#C084FC" strokeWidth="2" />
                  <text x="275" y="88" fill="#C084FC" fontSize="10" fontFamily="monospace">Vz={zenerVz}V</text>
                  <rect x="352" y="60" width="48" height="50" rx="4" fill="#141624" stroke="#34D399" strokeWidth="1.5" />
                  <text x="376" y="89" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">RL={zenerLoadOhm}Ω</text>
                  <text x="20" y="90" fill="#FFFFFF" fontSize="11" fontFamily="monospace">{zenerVin}V</text>
                  <text x="210" y="156" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                    Is={iSeriesMa.toFixed(1)}mA | Iz={iZenerMa.toFixed(1)}mA | IL={iLoadMa.toFixed(1)}mA
                  </text>
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Output Voltage (V_out)</div>
                  <div className="text-base font-bold text-emerald-400">{vOut.toFixed(2)} V</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Zener Current (I_Z)</div>
                  <div className="text-base font-bold text-purple-400">{iZenerMa.toFixed(1)} mA</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Status</div>
                  <div className={`text-sm font-bold ${isRegulating ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {isRegulating ? 'REGULATED' : 'CUTOFF (Vth < Vz)'}
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Unregulated V_in</span>
                  <span className="text-orange-400 font-bold">{zenerVin} V</span>
                </div>
                <input type="range" min={5} max={20} step={0.5} value={zenerVin} onChange={(e) => setZenerVin(Number(e.target.value))} className="w-full accent-orange-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Series Resistance R_S</span>
                  <span className="text-sky-400 font-bold">{zenerRsOhm} Ω</span>
                </div>
                <input type="range" min={100} max={600} step={20} value={zenerRsOhm} onChange={(e) => setZenerRsOhm(Number(e.target.value))} className="w-full accent-sky-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Load Resistance R_L</span>
                  <span className="text-emerald-400 font-bold">{zenerLoadOhm} Ω</span>
                </div>
                <input type="range" min={100} max={1000} step={50} value={zenerLoadOhm} onChange={(e) => setZenerLoadOhm(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono-num">
                  <span className="text-slate-300">Zener Rating V_Z</span>
                  <span className="text-purple-400 font-bold">{zenerVz} V</span>
                </div>
                <input type="range" min={3.3} max={10.0} step={0.1} value={zenerVz} onChange={(e) => setZenerVz(Number(e.target.value))} className="w-full accent-purple-500" />
              </div>
              <button
                type="button"
                onClick={() =>
                  addLog([`${zenerVin} V`, `${zenerLoadOhm} Ω`, `${vOut.toFixed(2)} V`, `${iZenerMa.toFixed(1)} mA`])
                }
                className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Log Regulator Trial
              </button>
              {renderLogsTable(['V_in', 'R_L', 'V_out', 'I_Z'])}
            </div>
          </div>
        );
      }

      // ---------------------------------------------------------------------
      // P17: ELECTRONIC COMPONENTS IDENTIFICATION & MULTIMETER TEST
      // ---------------------------------------------------------------------
      case 'electronic_components':
      default: {
        const colorBands = [
          { name: 'Black', hex: '#0F172A', val: 0 },
          { name: 'Brown', hex: '#78350F', val: 1 },
          { name: 'Red', hex: '#DC2626', val: 2 },
          { name: 'Orange', hex: '#EA580C', val: 3 },
          { name: 'Yellow', hex: '#EAB308', val: 4 },
          { name: 'Green', hex: '#16A34A', val: 5 },
          { name: 'Blue', hex: '#2563EB', val: 6 },
          { name: 'Violet', hex: '#7C3AED', val: 7 },
        ];
        const b1 = colorBands[band1Idx] || colorBands[1];
        const b2 = colorBands[band2Idx] || colorBands[0];
        const bm = colorBands[multIdx] || colorBands[2];
        const resistorOhms = (b1.val * 10 + b2.val) * Math.pow(10, bm.val);
        const formatOhms = (r: number) =>
          r >= 1_000_000 ? `${(r / 1_000_000).toFixed(2)} MΩ` : r >= 1000 ? `${(r / 1000).toFixed(2)} kΩ` : `${r} Ω`;

        const compInfo: Record<
          typeof compType,
          { label: string; legs: string; fwdReadout: string; revReadout: string; diagnosis: string }
        > = {
          resistor: {
            label: 'Carbon Film Resistor',
            legs: '2 axial non-polar leads',
            fwdReadout: `${formatOhms(resistorOhms)} (Steady)`,
            revReadout: `${formatOhms(resistorOhms)} (Symmetric)`,
            diagnosis: 'Conducts equally in both probe polarities with constant ohmic resistance.',
          },
          capacitor: {
            label: 'Electrolytic Capacitor (100 μF)',
            legs: '2 leads (Longer = +, Stripe = −)',
            fwdReadout: 'Brief kick → climbs to OL (∞ Ω)',
            revReadout: 'Brief kick → climbs to OL (∞ Ω)',
            diagnosis: 'Multimeter momentarily charges capacitor plates, then steady-state DC blocks to ∞ Ω.',
          },
          diode: {
            label: 'P–N Junction Diode (1N4007)',
            legs: '2 leads (Silver band = Cathode)',
            fwdReadout: '0.62 V drop (Conducts)',
            revReadout: 'OL (∞ Ω, Blocks)',
            diagnosis: 'Unidirectional conduction: conducts only when Red (+) touches Anode and Black (−) touches Cathode.',
          },
          led: {
            label: 'Light Emitting Diode (LED)',
            legs: '2 leads (Longer = Anode +)',
            fwdReadout: '1.85 V · GLOWS BRIGHTLY',
            revReadout: 'OL (No Light)',
            diagnosis: 'Unidirectional device that emits visible light when forward biased above ~1.8 V.',
          },
          transistor: {
            label: 'BJT Transistor (BC547 NPN)',
            legs: '3 leads (Collector · Base · Emitter)',
            fwdReadout: 'Base(+) → E/C = 0.68 V',
            revReadout: 'C ↔ E = OL (Open)',
            diagnosis: '3-terminal device behaving like two back-to-back junctions sharing the Base terminal.',
          },
          ic: {
            label: 'Integrated Circuit (741 Op-Amp DIP-8)',
            legs: '8+ dual-in-line pins with notch',
            fwdReadout: 'Pin 1 left of U-notch',
            revReadout: 'Multi-junction silicon die',
            diagnosis: 'Flat rectangular package with 8+ pins and semicircular index notch marking Pin 1.',
          },
        };

        const info = compInfo[compType];
        const activeReadout = probeReversed ? info.revReadout : info.fwdReadout;

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'resistor', name: 'Resistor' },
                    { id: 'capacitor', name: 'Capacitor' },
                    { id: 'diode', name: 'Diode' },
                    { id: 'led', name: 'LED' },
                    { id: 'transistor', name: 'Transistor' },
                    { id: 'ic', name: 'IC Chip' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCompType(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      compType === item.id
                        ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                        : 'bg-[#08090D] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <div className="bg-[#08090D] border border-slate-800 rounded-xl p-4">
                <svg viewBox="0 0 430 190" className="w-full h-48">
                  {/* Component Graphic */}
                  {compType === 'resistor' && (
                    <g>
                      <line x1="35" y1="95" x2="105" y2="95" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="215" y1="95" x2="285" y2="95" stroke="#94A3B8" strokeWidth="4" />
                      <rect x="105" y="75" width="110" height="40" rx="10" fill="#D6B88A" stroke="#78350F" strokeWidth="1.5" />
                      <rect x="122" y="75" width="10" height="40" fill={b1.hex} />
                      <rect x="142" y="75" width="10" height="40" fill={b2.hex} />
                      <rect x="162" y="75" width="10" height="40" fill={bm.hex} />
                      <rect x="192" y="75" width="8" height="40" fill="#FACC15" />
                    </g>
                  )}
                  {compType === 'capacitor' && (
                    <g>
                      <rect x="125" y="45" width="70" height="80" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="2" />
                      <rect x="172" y="45" width="16" height="80" fill="#E2E8F0" opacity="0.85" />
                      <text x="180" y="90" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="bold">−</text>
                      <line x1="145" y1="125" x2="145" y2="165" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="175" y1="125" x2="175" y2="152" stroke="#94A3B8" strokeWidth="4" />
                      <text x="145" y="177" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">+ (Long)</text>
                    </g>
                  )}
                  {compType === 'diode' && (
                    <g>
                      <line x1="50" y1="95" x2="115" y2="95" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="205" y1="95" x2="270" y2="95" stroke="#94A3B8" strokeWidth="4" />
                      <rect x="115" y="75" width="90" height="40" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <rect x="182" y="75" width="14" height="40" fill="#CBD5E1" />
                      <text x="130" y="65" fill="#94A3B8" fontSize="10" fontFamily="monospace">Anode (+)</text>
                      <text x="175" y="65" fill="#CBD5E1" fontSize="10" fontFamily="monospace">Cathode (−)</text>
                    </g>
                  )}
                  {compType === 'led' && (
                    <g>
                      {!probeReversed && (
                        <circle cx="160" cy="70" r="44" fill="#EF4444" opacity="0.24" />
                      )}
                      <path
                        d="M 135 95 L 135 60 A 25 25 0 0 1 185 60 L 185 95 Z"
                        fill={!probeReversed ? '#EF4444' : '#7F1D1D'}
                        stroke="#FCA5A5"
                        strokeWidth="2"
                      />
                      <line x1="148" y1="95" x2="148" y2="155" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="172" y1="95" x2="172" y2="138" stroke="#94A3B8" strokeWidth="4" />
                      <text x="148" y="168" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">Anode</text>
                    </g>
                  )}
                  {compType === 'transistor' && (
                    <g>
                      <rect x="128" y="45" width="64" height="56" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
                      <text x="160" y="77" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace">BC547</text>
                      <line x1="140" y1="101" x2="140" y2="148" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="160" y1="101" x2="160" y2="148" stroke="#94A3B8" strokeWidth="4" />
                      <line x1="180" y1="101" x2="180" y2="148" stroke="#94A3B8" strokeWidth="4" />
                      <text x="140" y="164" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="monospace">C</text>
                      <text x="160" y="164" textAnchor="middle" fill="#FACC15" fontSize="10" fontFamily="monospace">B</text>
                      <text x="180" y="164" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">E</text>
                    </g>
                  )}
                  {compType === 'ic' && (
                    <g>
                      <rect x="112" y="48" width="96" height="84" rx="4" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
                      <path d="M 150 48 A 10 10 0 0 0 170 48" fill="#08090D" stroke="#94A3B8" strokeWidth="1.5" />
                      {[60, 80, 100, 120].map((y, idx) => (
                        <g key={y}>
                          <rect x="96" y={y} width="16" height="7" fill="#CBD5E1" />
                          <rect x="208" y={y} width="16" height="7" fill="#CBD5E1" />
                          <text x="86" y={y + 6} textAnchor="end" fill="#94A3B8" fontSize="9" fontFamily="monospace">{idx + 1}</text>
                        </g>
                      ))}
                      <text x="160" y="96" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="monospace">LM741</text>
                    </g>
                  )}

                  {/* Digital Multimeter Box */}
                  <rect x="285" y="25" width="130" height="140" rx="10" fill="#141624" stroke="#F59E0B" strokeWidth="2" />
                  <rect x="297" y="38" width="106" height="44" rx="4" fill="#064E3B" stroke="#10B981" strokeWidth="1" />
                  <text x="350" y="55" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontFamily="monospace">
                    {probeReversed ? 'PROBES REVERSED (-/+)' : 'NORMAL PROBES (+/-)'}
                  </text>
                  <text x="350" y="72" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                    {activeReadout.slice(0, 18)}
                  </text>
                  <circle cx="350" cy="116" r="22" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
                  <line x1="350" y1="116" x2={probeReversed ? 335 : 365} y2="100" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
                  <text x="350" y="154" textAnchor="middle" fill="#FBBF24" fontSize="9" fontFamily="monospace">MULTIMETER</text>
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono-num">
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Terminals / Packaging</div>
                  <div className="text-xs font-bold text-sky-400">{info.legs}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#141624] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Multimeter Reading</div>
                  <div className="text-xs font-bold text-emerald-400">{activeReadout}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{info.label}</div>
                  <div className="text-[11px] text-slate-400">{info.diagnosis}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setProbeReversed((p) => !p)}
                className={`w-full py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                  probeReversed
                    ? 'bg-red-600/20 border-red-500 text-red-300'
                    : 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                }`}
              >
                {probeReversed ? 'Polarity: Reversed (Black + / Red −) — Click to Flip' : 'Polarity: Forward (Red + / Black −) — Click to Reverse'}
              </button>

              {compType === 'resistor' && (
                <div className="p-3.5 rounded-xl bg-[#08090D] border border-slate-800 space-y-2.5">
                  <div className="text-xs font-bold text-amber-300">4-Band Resistor Color Decoder</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <label className="space-y-1">
                      <span className="text-[10px] text-slate-400 block">Band 1</span>
                      <select
                        value={band1Idx}
                        onChange={(e) => setBand1Idx(Number(e.target.value))}
                        className="w-full bg-[#141624] border border-slate-700 rounded-lg px-2 py-1 text-white"
                      >
                        {colorBands.slice(1).map((c) => (
                          <option key={c.name} value={c.val}>{c.name} ({c.val})</option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-[10px] text-slate-400 block">Band 2</span>
                      <select
                        value={band2Idx}
                        onChange={(e) => setBand2Idx(Number(e.target.value))}
                        className="w-full bg-[#141624] border border-slate-700 rounded-lg px-2 py-1 text-white"
                      >
                        {colorBands.map((c) => (
                          <option key={c.name} value={c.val}>{c.name} ({c.val})</option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1">
                      <span className="text-[10px] text-slate-400 block">Multiplier</span>
                      <select
                        value={multIdx}
                        onChange={(e) => setMultIdx(Number(e.target.value))}
                        className="w-full bg-[#141624] border border-slate-700 rounded-lg px-2 py-1 text-white"
                      >
                        {colorBands.slice(0, 6).map((c) => (
                          <option key={c.name} value={c.val}>{c.name} (×10^{c.val})</option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  addLog([info.label.split(' ')[0], probeReversed ? 'Reversed' : 'Forward', activeReadout])
                }
                className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Log Component Check
              </button>
              {renderLogsTable(['Component', 'Probes', 'Multimeter'])}
            </div>
          </div>
        );
      }
    }
  };

  function renderLogsTable(headers: string[]) {
    return (
      <div className="space-y-2 border-t border-slate-800 pt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-300">Observation Log</span>
          {logs.length > 0 && (
            <button
              type="button"
              onClick={() => setLogs([])}
              className="text-slate-400 hover:text-red-400 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
        {logs.length === 0 ? (
          <div className="p-3 rounded-xl bg-[#08090D] border border-dashed border-slate-800 text-[11px] text-slate-500 text-center">
            No trials recorded yet.
          </div>
        ) : (
          <div className="max-h-36 overflow-y-auto border border-slate-800 rounded-xl">
            <table className="w-full text-[11px] font-mono-num text-left">
              <thead className="bg-[#141624] text-slate-400">
                <tr>
                  {headers.map((h) => (
                    <th key={h} className="px-2 py-1.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {logs.map((row) => (
                  <tr key={row.id} className="text-slate-200">
                    {row.cols.map((c, i) => (
                      <td key={i} className="px-2 py-1.5">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Experiment Title & JEE Formula Bar */}
      <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono-num">
            <span className="text-orange-400 font-bold">{meta.number}</span>
            <span>·</span>
            <span>{meta.category}</span>
            <span>·</span>
            <span className="text-cyan-400">{meta.syllabus}</span>
          </div>
          <h2 className="text-lg font-bold font-ninja text-white">{meta.title}</h2>
          <p className="text-xs text-slate-300">{meta.summary}</p>
        </div>

        <div className="px-3.5 py-2.5 rounded-xl bg-[#08090D] border border-slate-800 font-mono-num text-xs text-amber-300 shrink-0">
          {meta.formula}
        </div>
      </div>

      {/* Live Interactive Apparatus */}
      {renderExperiment()}

      {/* JEE Main / Adv Viva & Error Trap */}
      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-700/40 flex items-start gap-2.5 text-xs text-amber-200">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300">JEE Experimental Trap:</strong> {meta.jeeTip}
        </div>
      </div>
    </div>
  );
};
