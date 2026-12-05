import React from 'react';
import { Orbit, SunMoon, Volume2, VolumeX } from 'lucide-react';
import { MOOD_PRESETS, SECTION_LABELS } from '../data/portfolioData';
import { MoodId, SectionId } from '../types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  moodId: MoodId;
  onSelectMood: (mood: MoodId) => void;
  onCycleMood: () => void;
  freeOrbit: boolean;
  onToggleFreeOrbit: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
  moodId,
  onSelectMood,
  onCycleMood,
  freeOrbit,
  onToggleFreeOrbit,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <header className="top-nav glass-panel">
      <button
        type="button"
        className="brand-block"
        onClick={() => onSelectSection('hero')}
      >
        <div className="brand-mark">AV</div>
        <div>
          <div className="brand-name">ADAM VASIK</div>
          <div className="brand-status">
            <span className="status-dot" />
            <span>Fullstack Architect</span>
          </div>
        </div>
      </button>

      <nav className="nav-tabs" aria-label="Portfolio sections">
        {SECTION_LABELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-tab ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSelectSection(item.id)}
            aria-current={activeSection === item.id ? 'page' : undefined}
          >
            <span>{item.label}</span>
            <span className="nav-key">{item.keyHint}</span>
          </button>
        ))}
      </nav>

      <div className="nav-controls">
        <div className="mood-group" role="group" aria-label="Studio lighting mood">
          {(Object.keys(MOOD_PRESETS) as MoodId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`mood-btn ${moodId === id ? 'active' : ''}`}
              onClick={() => onSelectMood(id)}
              title={MOOD_PRESETS[id].label}
            >
              {id === 'twilight' ? 'Twilight' : id === 'focus' ? 'Focus' : 'Dawn'}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-pill mood-cycle-btn"
          onClick={onCycleMood}
          title={`Lighting: ${MOOD_PRESETS[moodId].label}`}
          aria-label={`Cycle lighting mood (${MOOD_PRESETS[moodId].label})`}
        >
          <SunMoon size={14} />
        </button>

        <button
          type="button"
          className={`icon-pill ${freeOrbit ? 'active' : ''}`}
          onClick={onToggleFreeOrbit}
          title="Toggle Free 3D Orbit (O)"
        >
          <Orbit size={14} />
          <span className="orbit-label">{freeOrbit ? 'Guided' : 'Orbit'}</span>
        </button>

        <button
          type="button"
          className={`icon-pill ${soundEnabled ? 'active' : ''}`}
          onClick={onToggleSound}
          title="Toggle Studio Audio"
          aria-label="Toggle sound"
        >
          {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
      </div>
    </header>
  );
};
