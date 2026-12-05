import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { CosmicStarfieldCanvas } from '../components/landing/CosmicStarfieldCanvas';

const ROUND1_INCLUDED = [
  'Responsive ASTRA landing page, branding, typography, and motion choreography',
  'Dr. Astra-Bot animated HTML5 Canvas startup screen with damped 00%–100% reveal',
  'Interactive static 3D HuBMAP visual heart preview (Crystal, Clinical Tissue, X-Ray shaders)',
  'Visual 3D hand-to-instrument UI mockup driven strictly by manual sliders / demo loop',
  'Clickable training catalog (9 specialties), procedure briefings, and mock-data operating room UI previews',
  'Full MIT License, AI tool disclosures, and HuBMAP CC-BY-4.0 & Poly Haven CC0 attributions',
];

const ROUND2_PLANNED = [
  'Real-time local webcam hand tracking and landmark extraction (excluded in Round 1)',
  'Personalized pinch hysteresis calibration and tremor filtering pipelines (excluded in Round 1)',
  'Functional rigid-body, trocar fulcrum, and deformable soft-tissue surgical physics engines (excluded in Round 1)',
  'Backend REST API, user authentication, session scoring persistence, and database integration (excluded in Round 1)',
];

const MOCK_LEARNER_SUMMARY = [
  { label: 'Mock Modules Previewed', value: '4 / 9', note: 'Static sample state' },
  { label: 'Mock CABG Accuracy', value: '94.6%', note: 'Illustrative UI metric' },
  { label: 'Mock Stability Index', value: '92.4%', note: 'Illustrative UI metric' },
  { label: 'Backend / API Calls', value: '0', note: '100% static Round 1 build' },
];

export function PrototypeStatusPage() {
  return (
    <div className="academy academy-cosmic catalog-page">
      <CosmicStarfieldCanvas />
      <div className="academy-wrap academy-section-inner">
        <Link to="/" className="academy-textlink">
          <ArrowLeft size={16} /> Back to Landing Page
        </Link>

        <header className="mt-8 mb-10">
          <p className="section-label">Aethermind 2026 · Transparency &amp; Scope Disclosure</p>
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Round 1 Prototype Status &amp; Roadmap.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            This public repository and Vercel deployment contain strictly ASTRA&apos;s <strong className="text-white">Round 1 static frontend prototype</strong>: landing page, visual 3D previews, responsive layouts, and clickable mockups powered solely by static mock data. All functional computer vision, hand-tracking algorithms, surgical physics simulation, AI/ML, and backend/database services are strictly excluded prior to December 11, 2026 (12:00 PM).
          </p>
        </header>

        {/* Mock Progress Dashboard Preview (Static Mock Data) */}
        <section className="mb-10 rounded-2xl border border-slate-800/90 bg-[#0b1218]/90 p-6 backdrop-blur-md">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 style={{ fontSize: 'clamp(20px, 2vw, 24px)', lineHeight: 1.25 }} className="font-semibold text-white">
              Student &amp; Instructor Dashboard UI Mockup
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] text-emerald-200">
              <ShieldCheck size={13} aria-hidden="true" /> STATIC MOCK DATA · NO AUTH / NO DB
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MOCK_LEARNER_SUMMARY.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <span className="block font-mono-tech text-[10.5px] uppercase tracking-wider text-slate-400">
                  {item.label}
                </span>
                <strong className="mt-2 block text-2xl font-bold text-white">{item.value}</strong>
                <span className="mt-1 block text-xs text-slate-400">{item.note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Round 1 vs Round 2 Compliance Split */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-emerald-500/30 bg-[#0b1514]/85 p-6 backdrop-blur-md">
            <h2 style={{ fontSize: '20px', lineHeight: 1.3 }} className="mb-4 flex items-center gap-2 font-semibold text-emerald-200">
              <CheckCircle2 size={19} aria-hidden="true" /> Included in Round 1 (Active Here)
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
              {ROUND1_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#92db67]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-sky-400/25 bg-[#0b131d]/85 p-6 backdrop-blur-md">
            <h2 style={{ fontSize: '20px', lineHeight: 1.3 }} className="mb-4 flex items-center gap-2 font-semibold text-sky-200">
              <Clock size={19} aria-hidden="true" /> Deferred to Round 2 (Excluded Here)
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
              {ROUND2_PLANNED.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/preview/cardio-cabg-anastomosis" className="academy-button">
            Explore CABG UI Mockup <ArrowUpRight size={17} />
          </Link>
          <Link to="/library" className="academy-ghost-btn">
            Browse Training Catalog
          </Link>
          <a href="/models/cardiac-hero-credit.txt" className="academy-textlink">
            View 3D Asset Credits (CC-BY-4.0 / CC0)
          </a>
        </div>
      </div>
    </div>
  );
}
