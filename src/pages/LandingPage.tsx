import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Cpu,
  Hand,
  HeartPulse,
  Layers,
  Pill,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PREVIEW_MODULES, SURGICAL_SPECIALTIES } from '../data/catalog';
import { LandingHero } from '../components/landing/LandingHero';
import { AnatomyShowcase3D } from '../components/landing/AnatomyShowcase3D';
import { GestureVisualizer } from '../components/landing/GestureVisualizer';
import { CosmicStarfieldCanvas } from '../components/landing/CosmicStarfieldCanvas';
import { KineticTelemetryStrip } from '../components/landing/KineticMarqueeBand';
import { SmoothScrollProvider } from '../components/landing/SmoothScrollProvider';
import '../components/landing/academy.css';

const disciplines = [
  {
    name: 'ASTRA Sim',
    badge: '9 UI Previews',
    icon: Hand,
    description:
      'Clickable surgical training interface mockups designed for future touchless bare-hand control and 3D procedural drills.',
    href: '/library',
  },
  {
    name: 'ASTRA Anatomy',
    badge: 'HuBMAP 3D',
    icon: Box,
    description:
      'Rotate 43,450-vertex HuBMAP anatomical reference meshes, toggle X-Ray valve shaders, and inspect epicardial vessels in 3D.',
    href: '/briefing/cardio-anatomy-lab',
  },
  {
    name: 'ASTRA Rx',
    badge: 'Roadmap',
    icon: Pill,
    description:
      'Planned perioperative pharmacology, dosing choices, and contraindications inside structured educational case studies.',
  },
  {
    name: 'ASTRA Clinical',
    badge: 'Roadmap',
    icon: BookOpen,
    description:
      'Planned virtual patient histories, hemodynamic telemetry interpretation, and surgical decision pathways.',
  },
];

const METRICS_RIBBON = [
  { value: '43,450', label: 'HuBMAP Cardiac Vertices', icon: HeartPulse },
  { value: '9 Tracks', label: 'Surgical Specialty Blueprints', icon: Layers },
  { value: 'UI Mockup', label: 'Round 1 Static 3D Prototype', icon: Hand },
  { value: '0 APIs', label: 'Pure Frontend · Mock Data', icon: ShieldCheck },
];

const FLAGSHIP_IDS = [
  { id: 'cardio-cabg-anastomosis', tag: 'UI Mockup · 4 Planned Stages', accent: '#fb7185' },
  { id: 'cardio-vessel-id', tag: '3D Visual Preview · X-Ray Valves', accent: '#38bdf8' },
  { id: 'lap-peg-transfer', tag: 'UI Mockup · Bimanual Concept', accent: '#92db67' },
  { id: 'neuro-deformable-tissue', tag: 'UI Mockup · Soft-Tissue HUD', accent: '#c084fc' },
];

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: LUXURY_EASE } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075 } },
};

const TELEMETRY_MARQUEE_A = [
  'AETHERMIND 2026 ROUND 1 PROTOTYPE',
  '43,450 HUBMAP CARDIAC VERTICES (CC-BY-4.0)',
  'STATIC 3D ANATOMY & UI MOCKUPS',
  'CLICKABLE INTERFACE WITH MOCK DATA',
  'PLANNED ROUND 2: BARE-HAND VISION ENGINE',
  'PLANNED ROUND 2: REAL-TIME SURGICAL PHYSICS',
  'ZERO BACKEND · ZERO CV IN ROUND 1',
];

const TELEMETRY_MARQUEE_B = [
  'CARDIOVASCULAR UI PREVIEW',
  'LAPAROSCOPIC PEG TRANSFER CONCEPT',
  'NEUROSURGERY SOFT-TISSUE MOCKUP',
  'GENERAL MICRO-INCISION CONCEPT',
  'EMERGENCY TRAUMA UI PREVIEW',
  'CURVED NEEDLE SUTURING CONCEPT',
  'INTERACTIVE 3D WEBGL SHOWCASE',
];

export function LandingPage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 95, damping: 24, mass: 0.35, restDelta: 0.0005 });

  const flagshipModules = FLAGSHIP_IDS.map((item) => ({
    ...item,
    mod: PREVIEW_MODULES.find((m) => m.id === item.id),
  })).filter((x) => Boolean(x.mod));

  return (
    <>
      <SmoothScrollProvider />

      <motion.div className="scroll-progress-beam" style={{ scaleX: smoothProgress }} aria-hidden="true" />

      <CosmicStarfieldCanvas />

      <LandingHero />

      <div className="academy academy-cosmic">
        {/* Technical Overview Ribbon */}
        <div className="metrics-ribbon">
          <div className="academy-wrap metrics-grid">
            {METRICS_RIBBON.map(({ value, label, icon: Icon }, idx) => (
              <motion.div
                key={label}
                className="metric-pill"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.72, delay: idx * 0.06, ease: LUXURY_EASE }}
              >
                <Icon size={18} aria-hidden="true" />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Seamless Rolling Capability Ribbon */}
        <KineticTelemetryStrip items={TELEMETRY_MARQUEE_A} speedSec={42} />

        {/* Platform Disciplines */}
        <section id="about" className="academy-section academy-kinetic-section">
          <div className="academy-wrap academy-section-inner">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={fadeUp}
            >
              <div>
                <p className="section-label">The platform · Round 1 Prototype</p>
                <h2>Medicine in practice.</h2>
              </div>
              <p>
                Explore ASTRA&apos;s Round 1 frontend prototype uniting 3D HuBMAP visual anatomy, responsive procedure briefings, and clickable mock surgical interfaces.
              </p>
            </motion.div>

            <motion.div
              className="discipline-list"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={staggerContainer}
            >
              {disciplines.map(({ name, badge, icon: Icon, description, href }) => (
                <motion.article key={name} variants={fadeUp} className="discipline-card">
                  <div className="discipline-top">
                    <span className="discipline-icon-box">
                      <Icon aria-hidden="true" />
                    </span>
                    <small className={href ? 'is-live' : ''}>{badge}</small>
                  </div>
                  <h3>
                    {href ? (
                      <Link to={href}>
                        {name}
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </Link>
                    ) : (
                      name
                    )}
                  </h3>
                  <p>{description}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Interactive Static 3D HuBMAP Cardiac Visual Preview */}
        <section id="anatomy" className="anatomy-feature">
          <div className="academy-wrap anatomy-layout">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: LUXURY_EASE }}
            >
              <AnatomyShowcase3D />
            </motion.div>

            <motion.div
              className="anatomy-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={fadeUp}
            >
              <p className="section-label">ASTRA Anatomy · Static 3D Visual Preview</p>
              <h2>
                Inside <br />
                the beating heart.
              </h2>
              <p>
                Drag to orbit the 43,450-vertex HuBMAP Human Reference Atlas heart (CC-BY-4.0). Switch visually between wet clinical myocardium, translucent X-Ray valve overlays, and crystal glass shaders—or select any vessel landmark to read its surgical corridor note.
              </p>
              <div className="anatomy-cta-row">
                <Link to="/preview/cardio-cabg-anastomosis" className="academy-button">
                  Open CABG UI Mockup <ArrowUpRight size={18} />
                </Link>
                <Link to="/briefing/cardio-vessel-id" className="academy-ghost-btn">
                  Vessel Mapping Preview <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Visual Hand-to-Instrument UI Concept Preview */}
        <section id="training-demo" className="academy-wrap academy-section">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={fadeUp}
          >
            <div>
              <p className="section-label">ASTRA Interaction Concept · Visual UI Mockup</p>
              <h2>From bare hand to micro-instrument.</h2>
            </div>
            <p>
              This Round 1 visual mockup illustrates how future Round 2 webcam hand tracking will map thumb-index pinch closure and axial wrist roll onto 3D surgical instruments. Use the sliders below to inspect the visual choreography (no webcam or CV runs in Round 1).
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
          >
            <GestureVisualizer />
          </motion.div>

          <motion.div
            className="practice-steps"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={staggerContainer}
          >
            {[
              {
                num: '01',
                title: 'Calibrate (Planned R2)',
                desc: 'Future Round 2 onboarding will establish an ergonomic hand span and pinch baseline locally in the browser.',
              },
              {
                num: '02',
                title: 'Operate in 3D (UI Preview)',
                desc: 'Explore clickable Round 1 operating-room UI mockups with static 3D visual previews and illustrative mock telemetry.',
              },
              {
                num: '03',
                title: 'Assess & Replay (Planned R2)',
                desc: 'Future Round 2 assessment pipelines will score motion stability, accuracy, and trajectory economy.',
              },
            ].map((step) => (
              <motion.div key={step.num} variants={fadeUp} className="practice-step-card">
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="vision-footer-links">
            <Link to="/preview/cardio-cabg-anastomosis" className="academy-button">
              Explore Simulation UI Mockup <ArrowRight size={17} />
            </Link>
            <Link to="/roadmap" className="academy-textlink">
              <Cpu size={16} aria-hidden="true" /> View Round 1 Compliance &amp; Roadmap
            </Link>
          </div>
        </section>

        {/* Flagship Surgical Operation UI Previews */}
        <section className="flagship-ops-band academy-kinetic-section">
          <div className="academy-wrap academy-section-inner">
            <motion.div
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={fadeUp}
            >
              <div>
                <p className="section-label">Clickable Operating Room Mockups</p>
                <h2>Flagship 3D previews.</h2>
              </div>
              <p>
                Every featured module opens a clickable Round 1 procedure briefing and mock telemetry interface preview using static mock data.
              </p>
            </motion.div>

            <motion.div
              className="flagship-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={staggerContainer}
            >
              {flagshipModules.map(({ mod, tag, accent }) => {
                if (!mod) return null;
                return (
                  <motion.article
                    key={mod.id}
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="flagship-card"
                  >
                    <div
                      className="flagship-card-glow"
                      style={{ background: `radial-gradient(circle at 20% 0%, ${accent}33, transparent 62%)` }}
                    />
                    <div className="flagship-card-top">
                      <span className="flagship-tag" style={{ borderColor: `${accent}55`, color: accent }}>
                        <Sparkles size={11} aria-hidden="true" /> {tag}
                      </span>
                      <span className="flagship-meta">
                        {mod.difficulty} · {mod.estimatedMinutes} min
                      </span>
                    </div>
                    <h3>{mod.title}</h3>
                    <p>{mod.description}</p>
                    <div className="flagship-card-actions">
                      <Link to={`/briefing/${mod.id}`} className="flagship-primary-link">
                        Open Briefing <ArrowUpRight size={15} />
                      </Link>
                      <Link to={`/preview/${mod.id}`} className="flagship-secondary-link">
                        <Activity size={14} aria-hidden="true" /> Open UI Mockup
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Counter-Scrolling Specialty Kinetic Divider */}
        <KineticTelemetryStrip items={TELEMETRY_MARQUEE_B} reverse speedSec={46} />

        {/* Full Surgical Specialties Catalog */}
        <section className="training-library">
          <div className="academy-wrap">
            <motion.div
              className="library-photo-banner"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
            >
              <div>
                <p className="section-label">Curriculum Blueprint · 9 Specialties</p>
                <h2>
                  Choose your
                  <br />
                  specialty.
                </h2>
                <p>
                  Browse ASTRA&apos;s nine planned surgical training tracks, from foundational instrument ergonomics to cardiovascular and neurosurgical interface previews.
                </p>
                <Link to="/library" className="academy-button">
                  Browse catalog previews <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="home-specialties"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={staggerContainer}
            >
              {SURGICAL_SPECIALTIES.map((spec) => {
                const count = PREVIEW_MODULES.filter(
                  (mod) => mod.specialtyId === spec.id && mod.status === 'ui_preview'
                ).length;
                return (
                  <motion.div key={spec.id} variants={fadeUp}>
                    <Link to={`/library/${spec.id}`}>
                      <span>{spec.shortName}</span>
                      <small className={count ? 'has-live' : ''}>
                        {count ? `${count} ${count === 1 ? 'UI preview' : 'UI previews'}` : 'Planned'}
                      </small>
                      <ArrowUpRight size={17} />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
