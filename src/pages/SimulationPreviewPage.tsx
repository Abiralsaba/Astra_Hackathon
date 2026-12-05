import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Activity, ArrowLeft, CheckCircle2, Info, Layers, ShieldCheck, Sliders } from 'lucide-react';
import { getModuleById, PREVIEW_MODULES } from '../data/catalog';
import { ModulePreview3D } from '../components/three/ModulePreview3D';
import { CosmicStarfieldCanvas } from '../components/landing/CosmicStarfieldCanvas';

/**
 * Aethermind 2026 Round 1 — Clickable Simulation Interface UI Mockup (Mock Data Only).
 * Strictly visual: contains zero webcam access, zero computer vision, zero physics solvers, and zero APIs.
 */
export function SimulationPreviewPage() {
  const { moduleId = 'cardio-cabg-anastomosis' } = useParams();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') ?? 'guided';

  const mod = getModuleById(moduleId) ?? PREVIEW_MODULES[0];
  const stages = mod.mockStages.length
    ? mod.mockStages
    : [
        {
          stage: '01',
          label: 'Interface Overview',
          instrument: mod.instruments[0]?.name ?? 'Surgical Instrument',
          mockAccuracy: '95.0% (Mock)',
          mockStability: '92.4% (Mock)',
          mockMetricLabel: 'Status',
          mockMetricValue: 'Static UI Preview',
          summary: mod.plannedArchitecture,
        },
      ];

  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = stages[Math.min(activeStageIdx, stages.length - 1)];

  return (
    <div className="academy academy-cosmic catalog-page">
      <CosmicStarfieldCanvas />
      <div className="academy-wrap academy-section-inner">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link to={`/briefing/${mod.id}`} className="academy-textlink">
            <ArrowLeft size={16} /> Back to {mod.title} briefing
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-emerald-200">
            <ShieldCheck size={14} aria-hidden="true" /> Round 1 UI Mockup · Static Mock Data
          </span>
        </div>

        {/* Transparent Competition Scope Disclosure Banner */}
        <div className="mb-6 flex flex-wrap items-start gap-3 rounded-2xl border border-sky-400/25 bg-[#0b1622]/90 px-5 py-4 text-sm text-slate-300 backdrop-blur-md">
          <Info size={18} className="mt-0.5 shrink-0 text-sky-400" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-white">Aethermind 2026 Round 1 Interface Prototype:</strong> This screen demonstrates ASTRA&apos;s operating-room HUD layout, visual 3D asset styling, and clickable stage progression using <strong className="text-sky-200">hardcoded mock data</strong>. Live webcam computer vision, hand-tracking algorithms, physics simulation engines, and backend storage are intentionally excluded until Round 2 (after December 11, 2026).
          </p>
        </div>

        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label">Operating Room UI Concept · {mode.toUpperCase()} Layout</p>
            <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', lineHeight: 1.08 }} className="font-bold tracking-tight text-white">
              {mod.title}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {PREVIEW_MODULES.filter((m) => m.status === 'ui_preview')
              .slice(0, 4)
              .map((item) => (
                <Link
                  key={item.id}
                  to={`/preview/${item.id}`}
                  onClick={() => setActiveStageIdx(0)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    item.id === mod.id
                      ? 'border-[#92db67] bg-[#92db67]/15 text-white'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {item.title.split(':')[0]}
                </Link>
              ))}
          </div>
        </header>

        {/* Main 2-Column Clickable UI Mockup */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Static 3D Visual Viewport */}
          <div className="flex flex-col rounded-2xl border border-slate-800/90 bg-[#0b1218]/90 p-4 backdrop-blur-md lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-sky-300">
                Visual 3D Stage · Drag to Orbit
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-900/90 px-2.5 py-0.5 font-mono-tech text-[11px] text-slate-300">
                Active Instrument: {activeStage.instrument}
              </span>
            </div>

            <ModulePreview3D kind={mod.previewAnatomy} heightClass="h-[360px] md:h-[420px]" />

            {/* Clickable Mock Stage Stepper */}
            <div className="mt-4">
              <p className="mb-2 font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                Click any stage to inspect mock HUD state
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {stages.map((st, idx) => {
                  const isActive = idx === activeStageIdx;
                  return (
                    <button
                      key={st.stage}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                        isActive
                          ? 'border-[#92db67] bg-[#92db67]/15 text-white'
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium">
                        <span className="font-mono-tech text-xs text-[#92db67]">{st.stage}</span>
                        {st.label}
                      </span>
                      {idx < activeStageIdx && <CheckCircle2 size={15} className="text-[#92db67]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Static Mock Telemetry HUD & Checklist */}
          <aside className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0b1218]/90 p-5 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#92db67]">
                  <Activity size={14} aria-hidden="true" /> Mock Telemetry HUD
                </span>
                <span className="font-mono-tech text-[11px] text-slate-400">SAMPLE DATA</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                    Mock Accuracy
                  </span>
                  <strong className="mt-1 block text-xl font-semibold text-white">{activeStage.mockAccuracy}</strong>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                    Mock Stability
                  </span>
                  <strong className="mt-1 block text-xl font-semibold text-sky-300">{activeStage.mockStability}</strong>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                    {activeStage.mockMetricLabel}
                  </span>
                  <strong className="mt-1 block text-lg font-semibold text-[#92db67]">
                    {activeStage.mockMetricValue}
                  </strong>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                    Vision / Physics
                  </span>
                  <strong className="mt-1 block text-sm font-semibold text-amber-300">Disabled (Round 1)</strong>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4">
                <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-sky-300">
                  Stage {activeStage.stage} · {activeStage.label}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{activeStage.summary}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#0b1218]/90 p-5 backdrop-blur-md">
              <span className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-sky-300">
                <Layers size={14} aria-hidden="true" /> Planned Instrument Rack
              </span>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {mod.instruments.map((inst) => (
                  <li
                    key={inst.name}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-800/70 bg-slate-950/50 px-3.5 py-2.5"
                  >
                    <div>
                      <strong className="block text-white">{inst.name}</strong>
                      <span className="text-xs text-slate-400">{inst.role}</span>
                    </div>
                    <span className="shrink-0 font-mono-tech text-[10px] text-slate-400">{inst.plannedGesture}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/library" className="academy-ghost-btn flex-1">
                <Sliders size={15} aria-hidden="true" /> Browse All 9 Modules
              </Link>
              <Link to="/roadmap" className="academy-button flex-1">
                Round 1 Scope &amp; Roadmap
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
