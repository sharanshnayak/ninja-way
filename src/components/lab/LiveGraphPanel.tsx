import React, { useState } from 'react';
import { GraphTabData } from '../../types/lab';

interface LiveGraphPanelProps {
  tabs: GraphTabData[];
  height?: number;
}

export const LiveGraphPanel: React.FC<LiveGraphPanelProps> = ({ tabs, height = 195 }) => {
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];
  if (!activeTab || activeTab.series.length === 0) return null;

  const allPts = activeTab.series.flatMap((s) => s.points);
  if (allPts.length === 0) return null;

  const minX = Math.min(...allPts.map((p) => p.x));
  const maxX = Math.max(...allPts.map((p) => p.x));
  const rawMinY = Math.min(...allPts.map((p) => p.y));
  const rawMaxY = Math.max(...allPts.map((p) => p.y));

  const ySpan = Math.max(1e-4, rawMaxY - rawMinY);
  const minY = rawMinY > 0 && rawMinY < ySpan * 0.25 ? 0 : rawMinY - ySpan * 0.08;
  const maxY = rawMaxY + ySpan * 0.1;

  const W = 540;
  const H = height;
  const padL = 46;
  const padR = 14;
  const padT = 14;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toSx = (x: number) =>
    padL + ((x - minX) / Math.max(1e-6, maxX - minX)) * plotW;
  const toSy = (y: number) =>
    padT + plotH - ((y - minY) / Math.max(1e-6, maxY - minY)) * plotH;

  const refSeries = activeTab.series[0];
  const hoveredX =
    hoverIdx !== null && refSeries.points[hoverIdx] ? refSeries.points[hoverIdx].x : null;

  return (
    <div className="bg-[#0B0D14] border border-slate-800 rounded-xl p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTabId(tab.id);
                  setHoverIdx(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-orange-600/20 text-orange-300 border border-orange-500/40'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {tab.title}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-num">
          {activeTab.series.map((s) => {
            const valPt =
              hoverIdx !== null && s.points[hoverIdx]
                ? s.points[hoverIdx]
                : s.points[s.points.length - 1];
            return (
              <span key={s.id} className="inline-flex items-center gap-1.5 text-slate-300">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.label}:</span>
                <strong className="text-white">
                  {valPt?.y ?? '—'} {s.unit}
                </strong>
              </span>
            );
          })}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        onMouseLeave={() => setHoverIdx(null)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const relX = ((e.clientX - rect.left) / rect.width) * W;
          const frac = Math.max(0, Math.min(1, (relX - padL) / plotW));
          const idx = Math.round(frac * (refSeries.points.length - 1));
          setHoverIdx(idx);
        }}
      >
        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
          const gy = padT + f * plotH;
          const yVal = maxY - f * (maxY - minY);
          return (
            <g key={i}>
              <line
                x1={padL}
                y1={gy}
                x2={W - padR}
                y2={gy}
                stroke="#1E293B"
                strokeDasharray="3,3"
                strokeWidth="1"
              />
              <text
                x={padL - 6}
                y={gy + 3}
                textAnchor="end"
                fill="#64748B"
                fontSize="9"
                fontFamily="monospace"
              >
                {Math.abs(yVal) >= 100
                  ? yVal.toFixed(0)
                  : Math.abs(yVal) >= 10
                  ? yVal.toFixed(1)
                  : yVal.toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* Zero line if visible */}
        {minY < 0 && maxY > 0 && (
          <line
            x1={padL}
            y1={toSy(0)}
            x2={W - padR}
            y2={toSy(0)}
            stroke="#475569"
            strokeWidth="1"
          />
        )}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="#334155" strokeWidth="1.2" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="#334155" strokeWidth="1.2" />

        {/* X axis ticks */}
        {[0, 0.5, 1].map((f, i) => {
          const xVal = minX + f * (maxX - minX);
          const gx = padL + f * plotW;
          return (
            <text
              key={i}
              x={gx}
              y={H - 10}
              textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}
              fill="#64748B"
              fontSize="9"
              fontFamily="monospace"
            >
              {xVal.toFixed(1)}
            </text>
          );
        })}
        <text
          x={padL + plotW / 2}
          y={H - 2}
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="9"
          fontWeight="600"
        >
          {activeTab.xLabel} {hoveredX !== null ? `(Cursor: ${hoveredX})` : ''}
        </text>

        {/* Data Paths */}
        {activeTab.series.map((s) => {
          const d = s.points
            .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSx(p.x).toFixed(1)},${toSy(p.y).toFixed(1)}`)
            .join(' ');
          return (
            <path
              key={s.id}
              d={d}
              fill="none"
              stroke={s.color}
              strokeWidth="2.3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}

        {/* Hover vertical bar + dots */}
        {hoverIdx !== null && hoveredX !== null && (
          <g>
            <line
              x1={toSx(hoveredX)}
              y1={padT}
              x2={toSx(hoveredX)}
              y2={H - padB}
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="3,2"
            />
            {activeTab.series.map((s) => {
              const pt = s.points[hoverIdx];
              if (!pt) return null;
              return (
                <circle
                  key={s.id}
                  cx={toSx(pt.x)}
                  cy={toSy(pt.y)}
                  r="4"
                  fill={s.color}
                  stroke="#0B0D14"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};
