import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PREVIEW_MODULES, SURGICAL_SPECIALTIES } from '../data/catalog';
import { CosmicStarfieldCanvas } from '../components/landing/CosmicStarfieldCanvas';

const uiPreviewModules = PREVIEW_MODULES.filter((module) => module.status === 'ui_preview');

const cardReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const } },
};

export function LibraryPage() {
  const [previewsOnly, setPreviewsOnly] = useState(false);
  const specialties = SURGICAL_SPECIALTIES.filter(
    (spec) => !previewsOnly || uiPreviewModules.some((module) => module.specialtyId === spec.id)
  );

  return (
    <div className="academy academy-cosmic catalog-page">
      <CosmicStarfieldCanvas />
      <div className="academy-wrap academy-section-inner">
        <motion.header
          className="library-photo-banner"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="section-label">ASTRA Round 1 · Clickable Catalog Mockup</p>
            <h1>
              Simulation
              <br />
              library.
            </h1>
            <p>
              Explore all 9 planned surgical specialty tracks and clickable UI briefings. Every preview uses static 3D visual assets and mock telemetry data in compliance with Aethermind 2026 Round 1 rules.
            </p>
            <a href="#preview-exercises" className="academy-button">
              View {uiPreviewModules.length} clickable UI previews <ArrowRight size={17} />
            </a>
          </div>
        </motion.header>

        <section className="catalog-section">
          <div className="catalog-heading">
            <h2>Surgical specialties</h2>
            <div className="catalog-filter" aria-label="Filter specialties" role="group">
              <button type="button" aria-pressed={!previewsOnly} onClick={() => setPreviewsOnly(false)}>
                All {SURGICAL_SPECIALTIES.length}
              </button>
              <button type="button" aria-pressed={previewsOnly} onClick={() => setPreviewsOnly(true)}>
                With UI previews
              </button>
            </div>
          </div>

          <motion.div
            className="specialty-index"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          >
            {specialties.map((spec) => {
              const items = uiPreviewModules.filter((module) => module.specialtyId === spec.id);
              return (
                <motion.div key={spec.id} variants={cardReveal} whileHover={{ y: -4 }}>
                  <Link className="index-card" to={`/library/${spec.id}`}>
                    <div className="card-meta">
                      <span className={items.length ? 'availability' : ''}>
                        {items.length
                          ? `${items.length} ${items.length === 1 ? 'UI preview' : 'UI previews'}`
                          : 'Planned'}
                      </span>
                      <ArrowUpRight size={18} />
                    </div>
                    <h3>{spec.name}</h3>
                    <p>{spec.description}</p>
                    <div className="card-meta card-baseline">
                      <span>{spec.difficultyRange}</span>
                      <span>Round 1 Concept</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        <section id="preview-exercises" className="catalog-section">
          <div className="catalog-heading">
            <h2>Clickable module UI previews</h2>
            <p>Static mockups &amp; 3D visual previews (mock data only)</p>
          </div>
          <div className="exercise-index">
            {uiPreviewModules.map((module) => (
              <Link key={module.id} to={`/briefing/${module.id}`}>
                <strong>{module.title}</strong>
                <span>{module.difficulty}</span>
                <span>{module.estimatedMinutes} min</span>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
