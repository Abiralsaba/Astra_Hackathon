import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getModuleById, getSpecialtyById, type TrainingMode } from '../data/catalog';
import { ModulePreview3D } from '../components/three/ModulePreview3D';

const modes = [
  { id: 'guided', name: 'Guided (Mockup)', help: 'Preview layout with highlighted targets and conceptual prompts.' },
  { id: 'practice', name: 'Practice (Mockup)', help: 'Self-paced rehearsal layout concept.' },
  { id: 'examination', name: 'Examination (Mockup)', help: 'Timed rubric layout preview with minimal visual cues.' },
] as const;

export function BriefingPage() {
  const { moduleId = 'cardio-cabg-anastomosis' } = useParams();
  const navigate = useNavigate();
  const mod = getModuleById(moduleId);
  const [selectedMode, setSelectedMode] = useState<TrainingMode>('guided');

  if (!mod) {
    return (
      <div className="academy catalog-page">
        <div className="academy-wrap">
          <Link to="/library" className="academy-textlink">
            <ArrowLeft size={16} /> Simulation library
          </Link>
          <h1 className="briefing-title">Module preview not found.</h1>
        </div>
      </div>
    );
  }

  const specialty = getSpecialtyById(mod.specialtyId);

  return (
    <div className="academy catalog-page">
      <div className="academy-wrap">
        <Link to={`/library/${mod.specialtyId}`} className="academy-textlink">
          <ArrowLeft size={16} /> {specialty?.name ?? 'Library'}
        </Link>
        <header className="briefing-header">
          <p className="section-label">Procedure Briefing · Round 1 UI Mockup</p>
          <h1>{mod.title}</h1>
          <p>{mod.scenario}</p>
          <div className="briefing-meta">
            <span>{mod.difficulty}</span>
            <span>{mod.estimatedMinutes} min</span>
            <span>Static Mockup · Mock Data</span>
          </div>
        </header>

        <div className="briefing-setup">
          <figure className="briefing-preview">
            <ModulePreview3D kind={mod.previewAnatomy} />
            <figcaption>
              <span>Static 3D visual preview</span>
              <span>Drag to orbit</span>
            </figcaption>
          </figure>
          <div className="briefing-mode">
            <fieldset>
              <legend>Training mode layout preview</legend>
              {modes.map((mode) => (
                <label key={mode.id}>
                  <input
                    type="radio"
                    name="training-mode"
                    checked={selectedMode === mode.id}
                    onChange={() => setSelectedMode(mode.id)}
                  />
                  <span>
                    <strong>{mode.name}</strong>
                    <small>{mode.help}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <div className="briefing-actions">
              <button
                className="academy-button"
                type="button"
                onClick={() => navigate(`/preview/${mod.id}?mode=${selectedMode}`)}
              >
                Open Simulation UI Mockup <ArrowRight size={17} />
              </button>
              <Link to="/roadmap" className="academy-textlink">
                Round 1 Scope Notice
              </Link>
            </div>
          </div>
        </div>

        <section className="briefing-read">
          <div>
            <h2>Learning objectives</h2>
            <ul>
              {mod.learningObjectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Planned success criteria</h2>
            <ul>
              {mod.successCriteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="briefing-details">
          <details open>
            <summary>Planned instruments &amp; gesture concepts</summary>
            <dl>
              {mod.instruments.map((instrument) => (
                <div key={instrument.name}>
                  <dt>{instrument.name}</dt>
                  <dd>
                    {instrument.role}. {instrument.plannedGesture}
                  </dd>
                </div>
              ))}
            </dl>
            <dl>
              {mod.gestureConceptNotes.map((gesture) => (
                <div key={gesture.gesture}>
                  <dt>{gesture.gesture}</dt>
                  <dd>{gesture.action}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>Round 1 prototype disclosure &amp; safety notes</summary>
            <p>{mod.plannedArchitecture}</p>
            <ul>
              {mod.safetyNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </div>
  );
}
