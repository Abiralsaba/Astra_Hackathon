import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getModulesBySpecialty, getSpecialtyById } from '../data/catalog';
import { CosmicStarfieldCanvas } from '../components/landing/CosmicStarfieldCanvas';

const availability = {
  ui_preview: 'UI Preview (Mock Data)',
  in_design: 'In Design',
  planned: 'Planned Roadmap',
};

export function SpecialtyPage() {
  const { specialtyId = 'basic-skills' } = useParams();
  const specialty = getSpecialtyById(specialtyId);
  const modules = getModulesBySpecialty(specialtyId);

  return (
    <div className="academy academy-cosmic catalog-page">
      <CosmicStarfieldCanvas />
      <div className="academy-wrap academy-section-inner">
        <Link to="/library" className="academy-textlink">
          <ArrowLeft size={16} /> Simulation library
        </Link>
        <motion.header
          className="specialty-intro"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="section-label">Specialty track · Round 1 Blueprint</p>
            <h1>{specialty?.name ?? 'Specialty not found'}</h1>
          </div>
          {specialty && (
            <div>
              <p>{specialty.description}</p>
              <p className="specialty-difficulty">{specialty.difficultyRange}</p>
            </div>
          )}
        </motion.header>

        {specialty && (
          <section className="catalog-section">
            <div className="catalog-heading">
              <h2>Planned &amp; preview modules</h2>
              <p>{modules.filter((m) => m.status === 'ui_preview').length} clickable UI previews</p>
            </div>
            <div className="module-list">
              {modules.map((module, idx) => (
                <motion.article
                  className="module-card"
                  key={module.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="card-meta">
                    <span className={module.status === 'ui_preview' ? 'availability' : ''}>
                      {availability[module.status]}
                    </span>
                    <span>
                      {module.difficulty} · {module.estimatedMinutes} min
                    </span>
                  </div>
                  <h3>{module.title}</h3>
                  <p>{module.description}</p>
                  <details>
                    <summary>Learning objectives &amp; planned skills</summary>
                    <ul>
                      {module.learningObjectives.map((objective) => (
                        <li key={objective}>{objective}</li>
                      ))}
                    </ul>
                    <p>{module.requiredSkills.join(' · ')}</p>
                  </details>
                  <div className="module-bottom">
                    <div className="card-meta">
                      <span>Round 1 Static Mockup</span>
                      <span>No CV / Physics Active</span>
                    </div>
                    {module.status === 'ui_preview' && (
                      <Link to={`/briefing/${module.id}`} className="academy-button">
                        Open briefing <ArrowUpRight size={16} />
                      </Link>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
