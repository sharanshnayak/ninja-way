import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  PHYSICS_LAB_TOPICS,
  PHYSICS_SYLLABUS_GROUPS,
  runPhysicsSimulation,
} from '../../utils/physicsEngine';
import {
  JEE_PHYSICS_EXPERIMENTS,
  PhysicsExperimentKey,
} from '../../data/jeeExperiments';
import { PhysicsExperimentStage } from '../PhysicsExperimentStage';
import { LiveGraphPanel } from './LiveGraphPanel';
import { ChallengeModePanel } from './ChallengeModePanel';
import {
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  Gauge,
  Maximize2,
  Minimize2,
  GitCompare,
  Sparkles,
  BookOpen,
  Search,
  Wrench,
} from 'lucide-react';

interface PhysicsLabWorkspaceProps {
  initialTopicId?: string;
  initialParams?: Record<string, number>;
  hideBrowser?: boolean;
  onEarnXP?: (amount: number, reason: string) => void;
}

export const PhysicsLabWorkspace: React.FC<PhysicsLabWorkspaceProps> = ({
  initialTopicId,
  initialParams,
  hideBrowser = false,
  onEarnXP,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<string>(
    initialTopicId ? 'All' : 'Mechanics'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialTopicId || 'inclined_plane'
  );
  const [selectedPracticalId, setSelectedPracticalId] =
    useState<PhysicsExperimentKey>('vernier');

  // Interactive parameter state initialized per topic
  const activeTopic = useMemo(
    () =>
      PHYSICS_LAB_TOPICS.find((t) => t.id === selectedTopicId) ||
      PHYSICS_LAB_TOPICS[0],
    [selectedTopicId]
  );

  const buildTopicBaseline = (topic = activeTopic, overrides?: Record<string, number>) => {
    const base: Record<string, number> = {};
    topic.parameters.forEach((p) => {
      base[p.key] = topic.presetParams?.[p.key] ?? p.defaultValue;
    });
    if (overrides) {
      Object.entries(overrides).forEach(([k, v]) => {
        if (typeof v === 'number' && !Number.isNaN(v)) {
          base[k] = v;
        }
      });
    }
    return base;
  };

  const questionBaselineRef = useRef<Record<string, number> | undefined>(initialParams);

  const [params, setParams] = useState<Record<string, number>>(() =>
    buildTopicBaseline(activeTopic, initialParams)
  );

  // Sync external navigation updates (e.g. from Question-to-Lab)
  useEffect(() => {
    if (initialTopicId) {
      const found = PHYSICS_LAB_TOPICS.find((t) => t.id === initialTopicId);
      if (found) {
        questionBaselineRef.current = initialParams;
        setSelectedTopicId(found.id);
        setSelectedGroup(found.group);
        setParams(buildTopicBaseline(found, initialParams));
        setSimTime(0);
        setIsPlaying(true);
        setHasPausedOnce(false);
      }
    }
  }, [initialTopicId, initialParams]);

  const handleSelectTopic = (topicId: string) => {
    const found = PHYSICS_LAB_TOPICS.find((t) => t.id === topicId);
    if (!found) return;
    questionBaselineRef.current = undefined;
    setSelectedTopicId(found.id);
    setParams(buildTopicBaseline(found));
    setWhatIfBaseline(null);
    setSimTime(0);
    setIsPlaying(true);
    setHasPausedOnce(false);
  };

  // Playback Transport Controls
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [hasPausedOnce, setHasPausedOnce] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [isSlowMotion, setIsSlowMotion] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);

  // Fullscreen Stage Ref
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // What-If Baseline Snapshot
  const [whatIfBaseline, setWhatIfBaseline] = useState<{
    params: Record<string, number>;
    headline: { label: string; value: string; unit: string };
  } | null>(null);

  // Explanation Mode Toggle + Simple/Advanced toggle + Challenge Mode Toggle
  const [rightTab, setRightTab] = useState<'math' | 'theory' | 'challenge'>('math');
  const [whyDepth, setWhyDepth] = useState<'simple' | 'advanced'>('advanced');

  // Physics Output Solver (100% synchronized with params)
  const simOutput = useMemo(
    () => runPhysicsSimulation(activeTopic, params),
    [activeTopic, params]
  );

  // Animation loop driven strictly by isPlaying, speed, slow-mo
  useEffect(() => {
    if (!isPlaying || selectedGroup === 'Apparatus Practicals (P01–P19)') return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const effSpeed = isSlowMotion ? 0.25 : speedMultiplier;
      setSimTime((prev) => {
        const next = prev + dt * effSpeed;
        return next > simOutput.durationSeconds ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speedMultiplier, isSlowMotion, simOutput.durationSeconds, selectedGroup]);

  useEffect(() => {
    const onFsChange = () =>
      setIsFullscreen(Boolean(workspaceRef.current && document.fullscreenElement === workspaceRef.current));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!workspaceRef.current) return;
    if (document.fullscreenElement !== workspaceRef.current) {
      await workspaceRef.current.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHYSICS_LAB_TOPICS.filter((t) => {
      if (selectedGroup !== 'All' && t.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.group.toLowerCase().includes(q)
      );
    });
  }, [selectedGroup, searchQuery]);

  const activePracticalMeta = useMemo(
    () =>
      JEE_PHYSICS_EXPERIMENTS.find((e) => e.id === selectedPracticalId) ||
      JEE_PHYSICS_EXPERIMENTS[0],
    [selectedPracticalId]
  );

  const curState = useMemo(() => simOutput.stateAtTime(simTime), [simOutput, simTime]);

  // ---------------------------------------------------------------------------
  // RENDER INTERACTIVE ANIMATED SVG PHYSICS VISUALIZATION
  // ---------------------------------------------------------------------------
  const renderStageCanvas = () => {
    const mId = activeTopic.modelId;

    if (mId === 'inclined_plane') {
      const deg = Number(curState.deg || 30);
      const rad = (deg * Math.PI) / 180;
      const prog = Number(curState.progress || 0);
      const x1 = 90, y1 = 270;
      const rampLen = 280;
      const x2 = x1 + rampLen * Math.cos(rad);
      const y2 = y1 - rampLen * Math.sin(rad);
      // Block moves from top (x2,y2) down toward bottom (x1,y1)
      const distFromTop = prog * (rampLen - 55);
      const bx = x2 - 28 * Math.cos(rad) - distFromTop * Math.cos(rad);
      const by = y2 + 28 * Math.sin(rad) + distFromTop * Math.sin(rad);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="270" x2="520" y2="270" stroke="#334155" strokeWidth="2" />
          <polygon points={`${x1},${y1} ${x2.toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y1}`} fill="#14182B" stroke="#475569" strokeWidth="2" />
          <text x={x1 + 36} y={y1 - 8} fill="#F97316" fontSize="11" fontFamily="monospace">θ={deg}°</text>
          <g transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${-deg})`}>
            <rect x="-22" y="-28" width="44" height="28" rx="4" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.5" />
            <text x="0" y="-10" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">m={params.mass}kg</text>
            {/* Normal N */}
            <line x1="0" y1="-28" x2="0" y2="-75" stroke="#38BDF8" strokeWidth="2.5" />
            <polygon points="0,-82 -4,-73 4,-73" fill="#38BDF8" />
            <text x="8" y="-68" fill="#38BDF8" fontSize="10" fontWeight="bold">N={Number(curState.N).toFixed(1)}N</text>
            {/* Friction f */}
            <line x1="22" y1="-14" x2="66" y2="-14" stroke="#A855F7" strokeWidth="2.5" />
            <polygon points="73,-14 64,-18 64,-10" fill="#A855F7" />
            <text x="35" y="-22" fill="#C084FC" fontSize="10">f={Number(curState.fActive).toFixed(1)}N</text>
            {/* Driving mg sinθ */}
            <line x1="-22" y1="-14" x2="-72" y2="-14" stroke="#10B981" strokeWidth="2.5" />
            <polygon points="-79,-14 -70,-18 -70,-10" fill="#10B981" />
            <text x="-76" y="-22" fill="#34D399" fontSize="10">mg sinθ</text>
          </g>
          {/* Vertical mg */}
          <line x1={bx} y1={by - 10} x2={bx} y2={by + 45} stroke="#EF4444" strokeWidth="2" strokeDasharray="4,3" />
          <text x={bx + 6} y={by + 44} fill="#F87171" fontSize="10">mg</text>
        </svg>
      );
    }

    if (mId === 'projectile_motion' || mId === 'free_fall_vertical') {
      const pts = simOutput.graphs[0]?.series[0]?.points || [];
      const maxX = mId === 'free_fall_vertical' ? 10 : Math.max(20, ...pts.map((p) => p.x));
      const maxY = Math.max(10, ...pts.map((p) => p.y), Number(curState.hMax || 20));
      const toSx = (x: number) => 60 + (x / maxX) * 440;
      const toSy = (y: number) => 270 - (y / maxY) * 210;

      const ballX = mId === 'free_fall_vertical' ? 280 : toSx(Number(curState.x || 0));
      const ballY = toSy(Number(curState.y || 0));

      const pathStr = mId === 'projectile_motion'
        ? pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`).join(' ')
        : '';

      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="270" x2="520" y2="270" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="270" stroke="#334155" strokeWidth="1.5" />
          {pathStr && <path d={pathStr} fill="none" stroke="#F97316" strokeWidth="2.2" strokeDasharray="5,4" />}
          {mId === 'free_fall_vertical' && (
            <rect x="215" y={toSy(Number(curState.H || 40))} width="32" height={270 - toSy(Number(curState.H || 40))} fill="#1E293B" stroke="#475569" />
          )}
          <circle cx={ballX} cy={ballY} r="10" fill="#F97316" stroke="#FED7AA" strokeWidth="2" />
          {/* Velocity vector arrow */}
          {mId === 'projectile_motion' && (
            <>
              <line x1={ballX} y1={ballY} x2={ballX + 36} y2={ballY} stroke="#06B6D4" strokeWidth="2" />
              <line x1={ballX} y1={ballY} x2={ballX} y2={ballY - Number(curState.vy || 0) * 1.6} stroke="#10B981" strokeWidth="2" />
            </>
          )}
          <text x="72" y="42" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            {mId === 'free_fall_vertical'
              ? `y=${Number(curState.y || 0).toFixed(1)}m · v=${Number(curState.v || 0).toFixed(1)}m/s`
              : `x=${Number(curState.x || 0).toFixed(1)}m · y=${Number(curState.y || 0).toFixed(1)}m · vy=${Number(curState.vy || 0).toFixed(1)}m/s`}
          </text>
        </svg>
      );
    }

    if (mId === 'pendulum_shm') {
      const theta = Number(curState.theta || 0);
      const lenPx = 170;
      const pivX = 280, pivY = 40;
      const bobX = pivX + lenPx * Math.sin(theta);
      const bobY = pivY + lenPx * Math.cos(theta);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="160" y1="40" x2="400" y2="40" stroke="#64748B" strokeWidth="4" />
          <line x1={pivX} y1={pivY} x2={pivX} y2={pivY + lenPx + 30} stroke="#334155" strokeDasharray="4,4" />
          <line x1={pivX} y1={pivY} x2={bobX} y2={bobY} stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx={bobX} cy={bobY} r="18" fill="#EA580C" stroke="#FDBA74" strokeWidth="2" />
          <text x="280" y="285" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            θ(t) = {((theta * 180) / Math.PI).toFixed(1)}° · T = {simOutput.headlineMetric.value} s
          </text>
        </svg>
      );
    }

    if (mId === 'circular_banking' || mId === 'gravitation_kepler') {
      const ang = Number(curState.theta ?? curState.ang ?? simTime * 2);
      const ecc = Number(curState.ecc || 0);
      const rx = 120;
      const ry = rx * Math.sqrt(1 - ecc * ecc);
      const cx = 280, cy = 155;
      const px = cx + rx * Math.cos(ang);
      const py = cy + ry * Math.sin(ang);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="5,4" />
          <circle cx={cx + rx * ecc} cy={cy} r={mId === 'gravitation_kepler' ? 20 : 6} fill={mId === 'gravitation_kepler' ? '#F59E0B' : '#64748B'} />
          <line x1={cx + rx * ecc} y1={cy} x2={px} y2={py} stroke="#06B6D4" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx={px} cy={py} r="11" fill="#F97316" stroke="#FED7AA" strokeWidth="2" />
          <text x="280" y="295" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            {mId === 'gravitation_kepler'
              ? `Kepler Orbit e=${ecc.toFixed(2)} · v_o=${simOutput.headlineMetric.value} km/s`
              : `Centripetal Fc = ${simOutput.headlineMetric.value} N`}
          </text>
        </svg>
      );
    }

    if (mId === 'waves_standing') {
      const n = Number(curState.n || 3);
      const phase = Number(curState.phase || 1);
      const pts: string[] = [];
      for (let i = 0; i <= 80; i++) {
        const frac = i / 80;
        const x = 60 + frac * 440;
        const y = 155 - 75 * phase * Math.sin(n * Math.PI * frac);
        pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="60" y1="155" x2="500" y2="155" stroke="#334155" strokeDasharray="4,4" />
          <path d={pts.join(' ')} fill="none" stroke="#F97316" strokeWidth="3.5" />
          {Array.from({ length: n + 1 }).map((_, k) => (
            <circle key={k} cx={60 + (k / n) * 440} cy="155" r="5" fill="#06B6D4" />
          ))}
          <text x="280" y="285" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            Harmonic n={n} · {n + 1} Nodes · f = {simOutput.headlineMetric.value} Hz
          </text>
        </svg>
      );
    }

    if (mId === 'pulley_atwood_blocks' || mId === 'wedge_block') {
      if (mId === 'pulley_atwood_blocks') {
        const shiftPx = Number(curState.shift || 0) * 35;
        return (
          <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
            <line x1="280" y1="20" x2="280" y2="65" stroke="#64748B" strokeWidth="4" />
            <circle cx="280" cy="65" r="28" fill="#1E293B" stroke="#06B6D4" strokeWidth="3" />
            <line x1="252" y1="65" x2="252" y2={155 + shiftPx} stroke="#CBD5E1" strokeWidth="2.5" />
            <line x1="308" y1="65" x2="308" y2={155 - shiftPx} stroke="#CBD5E1" strokeWidth="2.5" />
            <rect x="232" y={155 + shiftPx} width="40" height="36" rx="4" fill="#EA580C" stroke="#FED7AA" />
            <text x="252" y={177 + shiftPx} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">m₁={params.m1}</text>
            <rect x="288" y={155 - shiftPx} width="40" height="36" rx="4" fill="#0284C7" stroke="#BAE6FD" />
            <text x="308" y={177 - shiftPx} textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">m₂={params.m2}</text>
          </svg>
        );
      }
      const wShift = Number(curState.wedgeShift || 0) * 45;
      const bSlide = Number(curState.relSlide || 0) * 30;
      const deg = Number(curState.deg || 37);
      const rad = (deg * Math.PI) / 180;
      const wx = 210 - wShift;
      const bx = wx + bSlide * Math.cos(rad);
      const by = 135 + bSlide * Math.sin(rad);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="260" x2="520" y2="260" stroke="#475569" strokeWidth="2" />
          <polygon points={`${wx},135 ${wx},260 ${wx + 190},260`} fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <g transform={`translate(${bx}, ${by}) rotate(${deg})`}>
            <rect x="0" y="-26" width="38" height="26" rx="4" fill="#EA580C" stroke="#FED7AA" />
          </g>
          <text x="280" y="290" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            Wedge Recoil ← · Block Slides → · A_wedge = {simOutput.headlineMetric.value} m/s²
          </text>
        </svg>
      );
    }

    if (mId === 'refraction_prism_lens' || mId === 'ydse_diffraction') {
      if (mId === 'ydse_diffraction') {
        const fringes = Array.from({ length: 13 }).map((_, idx) => idx - 6);
        return (
          <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
            <line x1="120" y1="40" x2="120" y2="128" stroke="#64748B" strokeWidth="4" />
            <line x1="120" y1="138" x2="120" y2="172" stroke="#64748B" strokeWidth="4" />
            <line x1="120" y1="182" x2="120" y2="270" stroke="#64748B" strokeWidth="4" />
            <line x1="460" y1="35" x2="460" y2="275" stroke="#CBD5E1" strokeWidth="3" />
            {fringes.map((m) => {
              const py = 155 + m * 16;
              return (
                <g key={m}>
                  <line x1="120" y1="133" x2="460" y2={py} stroke="#F97316" strokeOpacity="0.25" />
                  <line x1="120" y1="177" x2="460" y2={py} stroke="#06B6D4" strokeOpacity="0.25" />
                  <rect x="462" y={py - 6} width="16" height="12" rx="2" fill="#F97316" fillOpacity={Math.max(0.2, 1 - Math.abs(m) * 0.12)} />
                </g>
              );
            })}
            <text x="280" y="295" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
              Fringe Width β = {simOutput.headlineMetric.value} mm (λ={params.lambdaNm} nm)
            </text>
          </svg>
        );
      }
      const inc = Number(curState.inc || 45);
      const refr = Number(curState.refrDeg || 28);
      const isTir = Boolean(curState.isTir);
      const iRad = (inc * Math.PI) / 180;
      const rRad = (refr * Math.PI) / 180;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <rect x="40" y="155" width="480" height="120" fill="#0F172A" />
          <line x1="40" y1="155" x2="520" y2="155" stroke="#38BDF8" strokeWidth="2" />
          <line x1="280" y1="45" x2="280" y2="265" stroke="#475569" strokeDasharray="4,4" />
          <line x1={280 - 110 * Math.sin(iRad)} y1={155 - 110 * Math.cos(iRad)} x2="280" y2="155" stroke="#FACC15" strokeWidth="3" />
          {isTir ? (
            <line x1="280" y1="155" x2={280 + 110 * Math.sin(iRad)} y2={155 - 110 * Math.cos(iRad)} stroke="#EF4444" strokeWidth="3" />
          ) : (
            <line x1="280" y1="155" x2={280 + 110 * Math.sin(rRad)} y2={155 + 110 * Math.cos(rRad)} stroke="#10B981" strokeWidth="3" />
          )}
          <text x="65" y="140" fill="#94A3B8" fontSize="11">Medium 1 (n₁={params.n1})</text>
          <text x="65" y="180" fill="#38BDF8" fontSize="11">Medium 2 (n₂={params.n2})</text>
        </svg>
      );
    }

    if (mId === 'boat_fluid_drag') {
      const prog = Number(curState.progress || 0);
      const isRiver = Boolean(curState.isRiverMode);
      const vNow = Number(curState.vNow || 0);
      const dragForce = Number(curState.dragForce || 0);
      const boatX = isRiver ? 110 + prog * 220 : 85 + prog * 340;
      const boatY = isRiver ? 225 - prog * 135 : 158;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          {/* Water channel */}
          <rect x="40" y="75" width="480" height="165" rx="10" fill="#082032" stroke="#0E7490" strokeWidth="1.5" />
          {[110, 145, 180, 215].map((wy, i) => (
            <path
              key={wy}
              d={`M 60,${wy} Q 180,${wy - (i % 2 === 0 ? 5 : -5)} 300,${wy} T 500,${wy}`}
              fill="none"
              stroke="#0EA5E9"
              strokeOpacity="0.24"
              strokeWidth="1.5"
              strokeDasharray="10,8"
            />
          ))}
          {isRiver ? (
            <>
              <text x="280" y="65" textAnchor="middle" fill="#34D399" fontSize="11" fontFamily="monospace">
                Opposite River Bank (Width d = {params.width ?? 100} m)
              </text>
              <text x="280" y="256" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
                Starting Bank · Drift = {Number(curState.drift || 0).toFixed(1)} m · Flow v_r = {Number(curState.vR || 0).toFixed(1)} m/s
              </text>
              <line x1="110" y1="225" x2={boatX} y2={boatY} stroke="#F97316" strokeWidth="2" strokeDasharray="4,4" />
            </>
          ) : (
            <text x="280" y="62" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">
              Hydrodynamic Drag F_d = −k v · Decaying Speed v(t) = {vNow.toFixed(2)} m/s
            </text>
          )}
          {/* Boat Hull */}
          <g transform={`translate(${boatX.toFixed(1)}, ${boatY.toFixed(1)})`}>
            <polygon points="-24,-10 18,-10 30,0 18,10 -24,10" fill="#EA580C" stroke="#FED7AA" strokeWidth="1.8" />
            <circle cx="-4" cy="0" r="5" fill="#FDE68A" />
            {/* Velocity arrow */}
            <line x1="30" y1="0" x2={30 + Math.min(65, vNow * 4)} y2={isRiver ? -22 : 0} stroke="#10B981" strokeWidth="2.5" />
            <text x="34" y={isRiver ? -25 : -8} fill="#34D399" fontSize="10" fontWeight="bold">
              v={vNow.toFixed(1)}m/s
            </text>
            {/* Drag force arrow */}
            {!isRiver && dragForce > 0.5 && (
              <>
                <line x1="-26" y1="0" x2={-26 - Math.min(55, dragForce * 0.2)} y2="0" stroke="#EF4444" strokeWidth="2.5" />
                <text x="-78" y="-8" fill="#F87171" fontSize="10">
                  Fd={dragForce.toFixed(0)}N
                </text>
              </>
            )}
          </g>
          <text x="280" y="288" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            Distance Travelled: {Number(curState.distNow || 0).toFixed(2)} m · {simOutput.headlineMetric.label}: {simOutput.headlineMetric.value} {simOutput.headlineMetric.unit}
          </text>
        </svg>
      );
    }

    if (mId === 'collisions_com') {
      const rel1 = Number(curState.rel1 || 0);
      const rel2 = Number(curState.rel2 || 0);
      const hit = Boolean(curState.hit);
      const c1 = clampPx(255 + rel1 * 18, 60, 490);
      const c2 = clampPx(305 + rel2 * 18, 60, 490);
      const m1 = Number(curState.m1 || 4);
      const m2 = Number(curState.m2 || 2);
      const comX = (m1 * c1 + m2 * c2) / Math.max(0.1, m1 + m2);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="210" x2="520" y2="210" stroke="#475569" strokeWidth="2.5" />
          {hit && <circle cx="280" cy="180" r="32" fill="#F97316" fillOpacity="0.16" />}
          <circle cx={c1} cy="182" r="24" fill="#EA580C" stroke="#FED7AA" strokeWidth="2" />
          <text x={c1} y="186" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">m₁={m1}</text>
          <circle cx={c2} cy="184" r="22" fill="#0284C7" stroke="#BAE6FD" strokeWidth="2" />
          <text x={c2} y="188" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">m₂={m2}</text>
          {/* COM cross */}
          <line x1={comX} y1="138" x2={comX} y2="225" stroke="#10B981" strokeDasharray="4,3" strokeWidth="2" />
          <circle cx={comX} cy="150" r="5" fill="#10B981" />
          <text x={comX} y="132" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">
            COM (V={Number(curState.vCom || 0).toFixed(1)}m/s)
          </text>
          <text x="280" y="62" textAnchor="middle" fill={hit ? '#34D399' : '#F97316'} fontSize="12" fontWeight="bold" fontFamily="monospace">
            {hit ? 'POST-COLLISION SEPARATION' : 'PRE-COLLISION APPROACH'}
          </text>
          <text x="280" y="268" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            v₁ = {Number(curState.v1 || 0).toFixed(2)} m/s · v₂ = {Number(curState.v2 || 0).toFixed(2)} m/s · e = {params.e ?? 1}
          </text>
        </svg>
      );
    }

    if (mId === 'work_energy_spring') {
      const comp = Number(curState.comp || 0);
      const xMax = Math.max(0.05, Number(curState.xMax || 0.5));
      const frac = Math.min(0.95, comp / xMax);
      const blockX = 320 - frac * 130;
      const coils = 8;
      const springStart = 70;
      const span = blockX - springStart;
      let d = `M ${springStart},195`;
      for (let i = 1; i < coils; i++) {
        const cx = springStart + (i / coils) * span;
        const cy = i % 2 === 1 ? 177 : 213;
        d += ` L ${cx.toFixed(1)},${cy}`;
      }
      d += ` L ${blockX.toFixed(1)},195`;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <rect x="48" y="135" width="22" height="90" fill="#334155" stroke="#64748B" />
          <line x1="48" y1="225" x2="510" y2="225" stroke="#475569" strokeWidth="2.5" />
          <path d={d} fill="none" stroke="#38BDF8" strokeWidth="3" />
          <rect x={blockX} y="169" width="52" height="54" rx="5" fill="#EA580C" stroke="#FED7AA" strokeWidth="2" />
          <text x={blockX + 26} y="200" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">
            m={params.mass ?? 2}kg
          </text>
          <text x="280" y="72" textAnchor="middle" fill="#F97316" fontSize="12" fontFamily="monospace">
            Spring Compression x(t) = {comp.toFixed(3)} m (x_max = {xMax.toFixed(3)} m)
          </text>
          <text x="280" y="272" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            k = {params.k ?? 200} N/m · v₀ = {params.v0 ?? 8} m/s · μ = {params.mu ?? 0}
          </text>
        </svg>
      );
    }

    if (mId === 'newtons_laws_friction') {
      const s = Number(curState.s || 0);
      const moving = Boolean(curState.moving);
      const deg = Number(curState.deg || 0);
      const rad = (deg * Math.PI) / 180;
      const bx = 95 + (s / 12) * 290;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="220" x2="520" y2="220" stroke="#475569" strokeWidth="2.5" />
          <rect x={bx} y="168" width="60" height="50" rx="5" fill="#EA580C" stroke="#FED7AA" strokeWidth="2" />
          <text x={bx + 30} y="197" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">m={params.mass ?? 10}kg</text>
          {/* Pull Force */}
          <line x1={bx + 60} y1="192" x2={bx + 60 + 68 * Math.cos(rad)} y2={192 - 68 * Math.sin(rad)} stroke="#10B981" strokeWidth="3" />
          <text x={bx + 100} y={182 - 42 * Math.sin(rad)} fill="#34D399" fontSize="10" fontWeight="bold">F={Number(curState.F || 60)}N</text>
          {/* Friction */}
          <line x1={bx} y1="210" x2={bx - 52} y2="210" stroke="#A855F7" strokeWidth="2.5" />
          <text x={bx - 55} y="202" fill="#C084FC" fontSize="10">f={Number(curState.fActive || 0).toFixed(1)}N</text>
          {/* Normal & Weight */}
          <line x1={bx + 30} y1="168" x2={bx + 30} y2="112" stroke="#38BDF8" strokeWidth="2.5" />
          <text x={bx + 36} y="122" fill="#38BDF8" fontSize="10">N={Number(curState.N || 0).toFixed(1)}N</text>
          <text x="280" y="64" textAnchor="middle" fill={moving ? '#34D399' : '#FACC15'} fontSize="12" fontWeight="bold" fontFamily="monospace">
            {moving ? `SLIDING · a = ${simOutput.headlineMetric.value} m/s²` : 'STATIC FRICTION EQUILIBRIUM (a = 0)'}
          </text>
        </svg>
      );
    }

    if (mId === 'rotational_rolling') {
      const deg = Number(curState.deg || 30);
      const rad = (deg * Math.PI) / 180;
      const s = Number(curState.s || 0);
      const spinDeg = (Number(curState.angleSpin || 0) * 180) / Math.PI;
      const x1 = 90, y1 = 265;
      const rampLen = 285;
      const x2 = x1 + rampLen * Math.cos(rad);
      const y2 = y1 - rampLen * Math.sin(rad);
      const frac = Math.min(0.88, s / 8);
      const dist = frac * (rampLen - 48);
      const cx = x2 - 26 * Math.cos(rad) - dist * Math.cos(rad) - 22 * Math.sin(rad);
      const cy = y2 + 26 * Math.sin(rad) + dist * Math.sin(rad) - 22 * Math.cos(rad);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <line x1="40" y1="265" x2="520" y2="265" stroke="#334155" strokeWidth="2" />
          <polygon points={`${x1},${y1} ${x2.toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y1}`} fill="#14182B" stroke="#475569" strokeWidth="2" />
          <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${-spinDeg.toFixed(1)})`}>
            <circle cx="0" cy="0" r="22" fill="#0284C7" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="3.5" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#F97316" strokeWidth="2" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke="#F97316" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#F8FAFC" />
          </g>
          <text x="280" y="42" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">
            Pure Rolling (β = {Number(curState.beta || 0.5)}) · a_cm = {simOutput.headlineMetric.value} m/s²
          </text>
        </svg>
      );
    }

    if (mId === 'fluid_pressure_buoyancy' || mId === 'bernoulli_torricelli') {
      if (mId === 'fluid_pressure_buoyancy') {
        const subPct = Number(curState.subPct || 75);
        const floats = Boolean(curState.floats);
        const bob = Number(curState.bob || 0);
        const topY = floats ? 140 - 44 * (1 - subPct / 100) + bob : 195 + bob * 15;
        return (
          <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
            <rect x="160" y="75" width="240" height="190" rx="8" fill="#0B1120" stroke="#94A3B8" strokeWidth="2.5" />
            <rect x="163" y="140" width="234" height="122" fill="#0284C7" fillOpacity="0.32" />
            <rect x="245" y={topY} width="70" height="44" rx="4" fill="#EA580C" stroke="#FED7AA" strokeWidth="2" />
            <line x1="280" y1={topY} x2="280" y2={topY - 38} stroke="#10B981" strokeWidth="2.5" />
            <text x="290" y={topY - 28} fill="#34D399" fontSize="10" fontWeight="bold">F_B</text>
            <text x="280" y="292" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
              {floats ? `Floating: ${subPct.toFixed(1)}% Submerged` : 'Sinking: ρ_obj > ρ_fluid'} · F_B = {simOutput.headlineMetric.value} N
            </text>
          </svg>
        );
      }
      const H = Math.max(2, Number(curState.H || 6));
      const h = Math.max(0.5, Number(curState.h || 2));
      const holeY = 250 - (h / H) * 145;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <rect x="90" y="95" width="120" height="158" fill="#0B1120" stroke="#94A3B8" strokeWidth="2.5" />
          <rect x="93" y="105" width="114" height="145" fill="#0EA5E9" fillOpacity="0.35" />
          <path d={`M 210,${holeY} Q 310,${holeY + 10} 410,253`} fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="8,4" />
          <circle cx="410" cy="253" r="6" fill="#F97316" />
          <line x1="65" y1="253" x2="495" y2="253" stroke="#475569" strokeWidth="2" />
          <text x="280" y="64" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace">
            Torricelli Jet Speed v = {Number(curState.vJet || 0).toFixed(2)} m/s · Range R = {Number(curState.Rjet || 0).toFixed(2)} m
          </text>
        </svg>
      );
    }

    if (mId === 'electrostatics_field' || mId === 'dc_circuits_bridges' || mId === 'capacitor_rc') {
      if (mId === 'electrostatics_field') {
        const q1 = Number(curState.q1 || 4);
        const q2 = Number(curState.q2 || -2);
        const pulse = Number(curState.pulse || 0);
        return (
          <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
            <line x1="140" y1="155" x2="420" y2="155" stroke="#A855F7" strokeWidth="2" strokeDasharray="5,4" />
            <circle cx={140 + pulse * 280} cy="155" r="5" fill="#38BDF8" />
            <circle cx="140" cy="155" r="24" fill={q1 >= 0 ? '#EF4444' : '#3B82F6'} stroke="#FFF" strokeWidth="2" />
            <text x="140" y="159" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">{q1 > 0 ? `+${q1}` : q1} μC</text>
            <circle cx="420" cy="155" r="24" fill={q2 >= 0 ? '#EF4444' : '#3B82F6'} stroke="#FFF" strokeWidth="2" />
            <text x="420" y="159" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">{q2 > 0 ? `+${q2}` : q2} μC</text>
            <text x="280" y="265" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
              r = {Number(curState.r || 1.2)} m · |F| = {simOutput.headlineMetric.value} mN
            </text>
          </svg>
        );
      }
      if (mId === 'dc_circuits_bridges') {
        const flow = Number(curState.flow || 0);
        const balanced = Boolean(curState.balanced);
        const dV = Number(curState.dV || 0);
        return (
          <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
            <polygon points="280,55 430,150 280,245 130,150" fill="#0D111C" stroke="#F97316" strokeWidth="3" />
            <line x1="280" y1="55" x2="280" y2="245" stroke={balanced ? '#10B981' : '#EF4444'} strokeWidth="2.5" />
            <circle cx="280" cy="150" r="22" fill="#1E1B4B" stroke={balanced ? '#10B981' : '#EF4444'} strokeWidth="2.5" />
            <text x="280" y="155" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="bold">G</text>
            <circle cx={130 + flow * 150} cy={150 - flow * 95} r="4.5" fill="#06B6D4" />
            <circle cx={130 + flow * 150} cy={150 + flow * 95} r="4.5" fill="#06B6D4" />
            <text x="280" y="285" textAnchor="middle" fill={balanced ? '#34D399' : '#F87171'} fontSize="11" fontFamily="monospace">
              {balanced ? 'BALANCED BRIDGE (Ig = 0)' : `UNBALANCED (ΔV_AB = ${dV.toFixed(2)} V)`}
            </text>
          </svg>
        );
      }
      const vc = Number(curState.vc || 0);
      const emf = Math.max(1, Number(curState.emf || 12));
      const fillRatio = Math.min(1, vc / emf);
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <rect x="115" y="75" width="330" height="150" rx="10" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="255" y="55" width="50" height="40" rx="4" fill="#1E293B" stroke="#F97316" strokeWidth="2" />
          <text x="280" y="80" textAnchor="middle" fill="#FDBA74" fontSize="11" fontWeight="bold">R</text>
          <line x1="428" y1="125" x2="462" y2="125" stroke="#10B981" strokeWidth="5" />
          <line x1="428" y1="165" x2="462" y2="165" stroke="#EF4444" strokeWidth="5" />
          <rect x="165" y="255" width="230" height="12" rx="6" fill="#1E293B" />
          <rect x="165" y="255" width={230 * fillRatio} height="12" rx="6" fill="#10B981" />
          <text x="280" y="290" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            V_c(t) = {vc.toFixed(2)} V / {emf} V ({Math.round(fillRatio * 100)}%) · τ = {Number(curState.tau || 1).toFixed(2)} s
          </text>
        </svg>
      );
    }

    if (mId === 'photoelectric_bohr_nuclear') {
      const n2 = Number(curState.n2 || 3);
      const n1 = Number(curState.n1 || 2);
      const t = Number(curState.t || 0);
      const phase = (t % 2) / 2;
      const rOuter = 30 + n2 * 26;
      const rInner = 30 + n1 * 26;
      const rCur = rOuter - (rOuter - rInner) * phase;
      return (
        <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
          <circle cx="280" cy="150" r="14" fill="#EF4444" />
          <text x="280" y="154" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold">+Ze</text>
          {[1, 2, 3, 4].map((lvl) => (
            <circle key={lvl} cx="280" cy="150" r={30 + lvl * 26} fill="none" stroke="#334155" strokeDasharray="4,4" />
          ))}
          <circle cx={280 + rCur * Math.cos(t * 3)} cy={150 + rCur * Math.sin(t * 3)} r="7" fill="#38BDF8" />
          <text x="280" y="290" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            {simOutput.headlineMetric.label}: {simOutput.headlineMetric.value} {simOutput.headlineMetric.unit}
          </text>
        </svg>
      );
    }

    // Unified clean animated physics bench visualization for remaining specialized topics (Thermal / Gases)
    const pulsePhase = (simTime / Math.max(1, simOutput.durationSeconds)) % 1;
    return (
      <svg viewBox="0 0 560 310" className="w-full h-72 bg-[#07090F] rounded-xl border border-slate-800">
        <defs>
          <linearGradient id="stageBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <rect x="45" y="45" width="470" height="200" rx="14" fill="#0D111C" stroke="#1E293B" strokeWidth="2" />
        <rect x="65" y="135" width="430" height="12" rx="6" fill="url(#stageBeam)" />
        {/* Animated wave / carrier spheres representing live physics flow */}
        {[0, 0.25, 0.5, 0.75].map((off, idx) => {
          const x = 80 + ((pulsePhase + off) % 1) * 400;
          const y = 141 + Math.sin(((pulsePhase + off) % 1) * Math.PI * 4) * 24;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r="9"
              fill={idx % 2 === 0 ? '#F97316' : '#06B6D4'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          );
        })}
        <text x="280" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="bold" fontFamily="sans-serif">
          {activeTopic.title}
        </text>
        <text x="280" y="212" textAnchor="middle" fill="#F97316" fontSize="22" fontWeight="bold" fontFamily="monospace">
          {simOutput.headlineMetric.label}: {simOutput.headlineMetric.value} {simOutput.headlineMetric.unit}
        </text>
        <text x="280" y="275" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
          {simOutput.secondaryMetrics.map((m) => `${m.label}: ${m.value}${m.unit}`).join(' · ')}
        </text>
      </svg>
    );
  };

  return (
    <div ref={workspaceRef} className="space-y-4 bg-[#08090D]">
      {/* Syllabus Group Filter Bar (hidden when embedded in focused Question-to-Lab mode) */}
      {!hideBrowser && (
      <div className="p-3.5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', ...PHYSICS_SYLLABUS_GROUPS] as const).map((grp) => {
              const active = selectedGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedGroup(grp)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-orange-600/20 border-orange-500 text-orange-300'
                      : 'bg-[#08090D] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {grp}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any JEE physics topic..."
                className="w-56 pl-8 pr-3 py-1.5 rounded-xl bg-[#08090D] border border-slate-800 text-xs text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-[#08090D] border border-slate-800 text-slate-300 hover:text-white hover:border-orange-500"
              title="Toggle Full-Screen Mode"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Topic Pills / Practical Apparatus Switcher */}
        {selectedGroup === 'Apparatus Practicals (P01–P19)' ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-40 overflow-y-auto pr-1">
            {JEE_PHYSICS_EXPERIMENTS.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedPracticalId(exp.id)}
                className={`p-2 rounded-xl border text-left transition-all ${
                  exp.id === selectedPracticalId
                    ? 'bg-orange-600 text-white border-orange-400'
                    : 'bg-[#08090D] border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="text-[10px] font-mono-num opacity-80">{exp.number}</div>
                <div className="text-xs font-semibold truncate">{exp.shortTitle}</div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2 max-h-40 overflow-y-auto pr-1">
            {filteredTopics.map((t) => {
              const active = t.id === activeTopic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTopic(t.id)}
                  className={`p-2 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-orange-600 text-white border-orange-400 shadow-sm'
                      : 'bg-[#08090D] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono-num opacity-80">{t.jeeLevel}</div>
                  <div className="text-xs font-semibold truncate">{t.title}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>
      )}

      {/* Render Existing P01-P19 Apparatus Practicals Directly When Selected */}
      {selectedGroup === 'Apparatus Practicals (P01–P19)' ? (
        <PhysicsExperimentStage
          meta={activePracticalMeta}
          onLogSuccess={(name) =>
            onEarnXP && onEarnXP(25, `Physics Lab Trial Logged: ${name}`)
          }
        />
      ) : (
        /* THREE-PANEL DESKTOP ARCHITECTURE (LEFT: Controls, CENTER: Canvas + Transport + Graphs, RIGHT: Math/Results/Theory) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* LEFT PANEL (3 cols): Controls, Parameters & What-If Snapshot */}
          <aside className="lg:col-span-3 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">
                <Wrench className="w-4 h-4" />
                <span>Parameters & Setup</span>
              </div>
              <span className="text-[11px] font-mono-num text-slate-400">
                {activeTopic.jeeLevel}
              </span>
            </div>

            <div className="space-y-3.5">
              {activeTopic.parameters.map((param) => {
                const val = params[param.key] ?? param.defaultValue;
                return (
                  <div key={param.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 font-medium">{param.label}</span>
                      <span className="font-mono-num font-bold text-orange-400">
                        {val} {param.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={param.min}
                      max={param.max}
                      step={param.step}
                      value={val}
                      onChange={(e) => {
                        const nextV = parseFloat(e.target.value);
                        setParams((prev) => ({ ...prev, [param.key]: nextV }));
                      }}
                      className="w-full accent-orange-500 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>

            {/* What-If Baseline Mode */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <button
                type="button"
                onClick={() =>
                  setWhatIfBaseline({
                    params: { ...params },
                    headline: { ...simOutput.headlineMetric },
                  })
                }
                className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-[#141624] hover:bg-slate-800 border border-slate-700 text-cyan-300 flex items-center justify-center gap-2"
              >
                <GitCompare className="w-3.5 h-3.5" />
                <span>
                  {whatIfBaseline ? 'Update What-If Baseline' : 'Pin What-If Baseline'}
                </span>
              </button>

              {whatIfBaseline && (
                <div className="p-2.5 rounded-xl bg-[#0B0D14] border border-cyan-500/30 text-[11px] space-y-1 font-mono-num">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Original Baseline</span>
                    <span className="text-slate-200">
                      {whatIfBaseline.headline.value} {whatIfBaseline.headline.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-400 font-bold">Modified Now</span>
                    <span className="text-orange-400 font-bold">
                      {simOutput.headlineMetric.value} {simOutput.headlineMetric.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setParams(whatIfBaseline.params);
                      setWhatIfBaseline(null);
                    }}
                    className="text-[10px] text-slate-400 hover:text-white underline"
                  >
                    Restore & Clear Baseline
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* CENTER PANEL (5 cols): Interactive Experiment Canvas + Transport Bar + Dynamic Graphs */}
          <section className="lg:col-span-5 space-y-3">
            <div className="p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-num text-orange-400 font-semibold">
                    {activeTopic.group}
                  </div>
                  <h2 className="text-base font-black font-ninja text-white">
                    {activeTopic.title}
                  </h2>
                </div>
                <span className="text-xs font-mono-num text-slate-400">
                  t = {simTime.toFixed(2)}s / {simOutput.durationSeconds.toFixed(1)}s
                </span>
              </div>

              {renderStageCanvas()}

              {/* Complete Playback Transport Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#08090D] border border-slate-800 rounded-xl">
                <div className="flex flex-wrap items-center gap-1.5">
                  {!isPlaying ? (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{hasPausedOnce ? 'Resume' : 'Play'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setHasPausedOnce(true);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white flex items-center gap-1.5"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSimTime(0);
                      setIsPlaying(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] hover:bg-slate-800 text-slate-200 flex items-center gap-1"
                    title="Replay from t=0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSimTime(0);
                      setIsPlaying(false);
                      setHasPausedOnce(false);
                      setParams(buildTopicBaseline(activeTopic, questionBaselineRef.current));
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#141624] hover:bg-slate-800 text-slate-300 flex items-center gap-1"
                    title="Reset Parameters & Time"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Slow Motion & Speed Selector */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsSlowMotion((s) => !s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                      isSlowMotion
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-300'
                        : 'bg-[#141624] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Slow-Mo 0.25×
                  </button>

                  <div className="flex items-center gap-1 text-[11px] font-mono-num text-slate-300 bg-[#141624] px-2 py-1 rounded-lg border border-slate-800">
                    <Gauge className="w-3.5 h-3.5 text-orange-400" />
                    <select
                      value={speedMultiplier}
                      onChange={(e) => {
                        setIsSlowMotion(false);
                        setSpeedMultiplier(parseFloat(e.target.value));
                      }}
                      className="bg-transparent text-xs font-bold text-white focus:outline-none"
                    >
                      <option value={0.5} className="bg-[#10121A]">0.5×</option>
                      <option value={1} className="bg-[#10121A]">1.0×</option>
                      <option value={2} className="bg-[#10121A]">2.0×</option>
                      <option value={3} className="bg-[#10121A]">3.0×</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Dynamic Curves */}
            <LiveGraphPanel tabs={simOutput.graphs} />
          </section>

          {/* RIGHT PANEL (4 cols): Calculations, Formulas, Results & Dual Explanations */}
          <aside className="lg:col-span-4 p-4 bg-[#10121A] border border-slate-800 rounded-2xl space-y-4">
            {/* Live Readout Hero */}
            <div className="p-3.5 bg-[#0B0D14] border border-orange-500/30 rounded-xl space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-400">
                  {simOutput.headlineMetric.label}
                </span>
                <span className="text-2xl font-black font-mono-num text-orange-400">
                  {simOutput.headlineMetric.value}{' '}
                  <span className="text-sm text-slate-300">{simOutput.headlineMetric.unit}</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-xs font-mono-num">
                {simOutput.secondaryMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[10px] text-slate-400">{m.label}</div>
                    <div className="font-bold text-slate-100">
                      {m.value} {m.unit}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Inspector Tabs: Math / Theory + Why / Challenge */}
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#08090D] border border-slate-800 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setRightTab('math')}
                className={`py-1.5 rounded-lg transition-colors ${
                  rightTab === 'math' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Live Math
              </button>
              <button
                type="button"
                onClick={() => setRightTab('theory')}
                className={`py-1.5 rounded-lg transition-colors ${
                  rightTab === 'theory' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Theory &amp; Why
              </button>
              <button
                type="button"
                onClick={() => setRightTab('challenge')}
                className={`py-1.5 rounded-lg transition-colors ${
                  rightTab === 'challenge' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Challenge
              </button>
            </div>

            {rightTab === 'math' && (
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {simOutput.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-1 text-xs"
                  >
                    <div className="font-bold text-orange-300">
                      {idx + 1}. {st.label}
                    </div>
                    <div className="font-mono-num text-cyan-300">{st.formula}</div>
                    <div className="font-mono-num text-slate-400 text-[11px]">{st.substitution}</div>
                    <div className="font-mono-num font-bold text-emerald-400">
                      ⇒ {st.result}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {rightTab === 'theory' && (
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                <div className="p-3 bg-[#0B0D14] border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-400">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Step-by-Step Theory</span>
                  </div>
                  <ol className="list-decimal pl-4 space-y-1.5 text-xs text-slate-300 leading-relaxed">
                    {activeTopic.theorySteps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>

                <div className="p-3 bg-[#0B0D14] border border-cyan-500/30 rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Why It Happens</span>
                    </div>
                    <div className="flex gap-1 bg-[#12141F] p-0.5 rounded-lg text-[10px]">
                      <button
                        type="button"
                        onClick={() => setWhyDepth('simple')}
                        className={`px-2 py-0.5 rounded font-bold ${
                          whyDepth === 'simple' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                        }`}
                      >
                        Intuitive
                      </button>
                      <button
                        type="button"
                        onClick={() => setWhyDepth('advanced')}
                        className={`px-2 py-0.5 rounded font-bold ${
                          whyDepth === 'advanced' ? 'bg-cyan-600 text-white' : 'text-slate-400'
                        }`}
                      >
                        JEE Adv
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {whyDepth === 'simple'
                      ? activeTopic.whyItHappensSimple
                      : activeTopic.whyItHappensAdvanced}
                  </p>
                </div>
              </div>
            )}

            {rightTab === 'challenge' && (
              <ChallengeModePanel
                prompt={activeTopic.challengeQuestion.prompt}
                targetLabel={activeTopic.challengeQuestion.targetMetricLabel}
                expectedValue={simOutput.headlineMetric.value}
                unit={activeTopic.challengeQuestion.unit}
                hint={activeTopic.challengeQuestion.hint}
                onSuccess={() =>
                  onEarnXP && onEarnXP(15, `Solved Physics Challenge: ${activeTopic.title}`)
                }
              />
            )}
          </aside>
        </div>
      )}
    </div>
  );
};

function clampPx(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
