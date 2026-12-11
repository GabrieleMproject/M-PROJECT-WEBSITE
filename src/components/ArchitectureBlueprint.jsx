import React, { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/engineeringData';

export default function ArchitectureBlueprint({ defaultLayer = 'L0', className = '' }) {
  const [activeId, setActiveId] = useState(defaultLayer);
  const baseId = useId();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeId) || ARCHITECTURE_LAYERS[0];

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % ARCHITECTURE_LAYERS.length;
    if (event.key === 'ArrowLeft')
      nextIndex = (index - 1 + ARCHITECTURE_LAYERS.length) % ARCHITECTURE_LAYERS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = ARCHITECTURE_LAYERS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveId(ARCHITECTURE_LAYERS[nextIndex].id);
    }
  };

  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden ${className}`}
    >
      {/* Top Technical Bar */}
      <div className="bg-[#0B1D33] text-white px-4 py-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 truncate">
          ARCH-SPEC // M-PROJECT-STACK
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#38BDF8] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          EU-CLOUD · GDPR
        </span>
      </div>

      {/* Tab Selector */}
      <div
        role="tablist"
        aria-label="Livelli architettura software M Project"
        className="grid grid-cols-3 gap-1.5 p-3 bg-slate-50 border-b border-slate-200"
      >
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const isSelected = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              id={`${baseId}-tab-${layer.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${layer.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(layer.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-[44px] px-2 py-2 rounded-lg text-left transition-colors border ${
                isSelected
                  ? 'bg-[#16375A] text-white border-[#16375A]'
                  : 'bg-white text-[#475569] border-slate-200 hover:border-slate-300 hover:text-[#0F172A]'
              }`}
            >
              <div
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  isSelected ? 'text-[#38BDF8]' : 'text-[#0284C7]'
                }`}
              >
                {layer.id}
              </div>
              <div className="text-xs font-bold truncate mt-0.5">{layer.shortLabel}</div>
            </button>
          );
        })}
      </div>

      {/* SVG Schematic Diagram */}
      <div className="px-4 pt-4 pb-2 bg-[#F8FAFC] border-b border-slate-200">
        <svg
          viewBox="0 0 440 198"
          width={440}
          height={198}
          className="w-full h-auto"
          aria-hidden="true"
        >
          {/* Orthogonal Bus */}
          <line
            x1="44"
            y1="42"
            x2="44"
            y2="156"
            stroke="#0284C7"
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {/* L0 Block */}
          <g>
            <rect
              x="16"
              y="14"
              width="408"
              height="48"
              rx="8"
              fill={activeLayer.id === 'L0' ? '#EFF6FF' : '#FFFFFF'}
              stroke={activeLayer.id === 'L0' ? '#2563EB' : '#CBD5E1'}
              strokeWidth={activeLayer.id === 'L0' ? '2' : '1.25'}
            />
            <circle
              cx="44"
              cy="38"
              r="7"
              fill={activeLayer.id === 'L0' ? '#2563EB' : '#94A3B8'}
            />
            <text
              x="64"
              y="33"
              fill={activeLayer.id === 'L0' ? '#16375A' : '#475569'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fontWeight="600"
            >
              L0 · CORE DETERMINISTICO (ZERO-TOKEN)
            </text>
            <text
              x="64"
              y="50"
              fill="#475569"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11.5"
              fontWeight="500"
            >
              XML · Parser Email · Calcoli Fiscali · IBAN MOD-97
            </text>
          </g>

          {/* L1 Block */}
          <g>
            <rect
              x="16"
              y="75"
              width="408"
              height="48"
              rx="8"
              fill={activeLayer.id === 'L1' ? '#EFF6FF' : '#FFFFFF'}
              stroke={activeLayer.id === 'L1' ? '#2563EB' : '#CBD5E1'}
              strokeWidth={activeLayer.id === 'L1' ? '2' : '1.25'}
            />
            <circle
              cx="44"
              cy="99"
              r="7"
              fill={activeLayer.id === 'L1' ? '#2563EB' : '#94A3B8'}
            />
            <text
              x="64"
              y="94"
              fill={activeLayer.id === 'L1' ? '#16375A' : '#475569'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fontWeight="600"
            >
              L1 · PROXY AI UNICO + HUMAN-IN-THE-LOOP
            </text>
            <text
              x="64"
              y="111"
              fill="#475569"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11.5"
              fontWeight="500"
            >
              OCR Scansioni &amp; DDT · Bozze con Conferma Umana
            </text>
          </g>

          {/* L2 Block */}
          <g>
            <rect
              x="16"
              y="136"
              width="408"
              height="48"
              rx="8"
              fill={activeLayer.id === 'L2' ? '#EFF6FF' : '#FFFFFF'}
              stroke={activeLayer.id === 'L2' ? '#2563EB' : '#CBD5E1'}
              strokeWidth={activeLayer.id === 'L2' ? '2' : '1.25'}
            />
            <circle
              cx="44"
              cy="160"
              r="7"
              fill={activeLayer.id === 'L2' ? '#2563EB' : '#94A3B8'}
            />
            <text
              x="64"
              y="155"
              fill={activeLayer.id === 'L2' ? '#16375A' : '#475569'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="10.5"
              fontWeight="600"
            >
              L2 · CLOUD UE MULTI-TENANT &amp; APP MOBILE
            </text>
            <text
              x="64"
              y="172"
              fill="#475569"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="11.5"
              fontWeight="500"
            >
              PostgreSQL RLS · Storage Zero-Egress · iOS / Android / PWA
            </text>
          </g>
        </svg>
      </div>

      {/* Spec Details Panel */}
      <div
        id={`${baseId}-panel-${activeLayer.id}`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeLayer.id}`}
        className="p-4 sm:p-5 space-y-3 bg-white"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0369A1]">
          {activeLayer.tag}
        </p>
        <h3 className="text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
          {activeLayer.title}
        </h3>
        <p className="text-sm text-[#475569] leading-relaxed">{activeLayer.description}</p>
        <div className="pt-1 flex flex-wrap gap-2">
          {activeLayer.metrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[#16375A]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" strokeWidth={2} />
              <span>{metric}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
