import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MOOD_PRESETS, PROJECTS } from './data/portfolioData';
import { HotspotMessage, MoodId, ProjectItem, SectionId, StackLayerId } from './types/portfolio';
import { PortfolioCanvas } from './three/scene/PortfolioCanvas';
import { Navbar } from './components/Navbar';
import { SectionOverlay } from './components/SectionOverlay';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { BottomDock } from './components/BottomDock';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { soundEngine } from './utils/soundEngine';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [activeProject, setActiveProject] = useState<ProjectItem>(PROJECTS[0]);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [activeStackLayer, setActiveStackLayer] = useState<StackLayerId | null>(null);
  const [moodId, setMoodId] = useState<MoodId>('twilight');
  const [freeOrbit, setFreeOrbit] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [coffeeBoostUntil, setCoffeeBoostUntil] = useState(0);
  const [hotspot, setHotspot] = useState<HotspotMessage | null>(null);
  const [loading, setLoading] = useState(true);

  const toastTimerRef = useRef<number | null>(null);

  const showHotspot = useCallback((id: string, title: string, detail: string) => {
    soundEngine.playClick(620);
    setHotspot({ id, title, detail, timestamp: Date.now() });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setHotspot(null);
    }, 4400);
  }, []);

  const handleSelectSection = useCallback((section: SectionId) => {
    soundEngine.playClick(540);
    setActiveSection(section);
    setFreeOrbit(false);
    setPanelCollapsed(false);
    if (section !== 'stack') {
      setActiveStackLayer(null);
    }
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    soundEngine.playHologramChime();
    setActiveProject(project);
    setActiveStackLayer(null);
  }, []);

  const handleCycleProject = useCallback(() => {
    soundEngine.playHologramChime();
    setActiveStackLayer(null);
    setActiveProject((prev) => {
      const idx = PROJECTS.findIndex((p) => p.id === prev.id);
      const next = PROJECTS[(idx + 1) % PROJECTS.length];
      showHotspot(
        'hologram',
        `Holographic Forge · ${next.title}`,
        next.tagline
      );
      return next;
    });
  }, [showHotspot]);

  const handleCoffeeBoost = useCallback(() => {
    setCoffeeBoostUntil(Date.now() + 4500);
    showHotspot(
      'coffee',
      'Espresso Boost Activated',
      'Typing velocity +65% — shipping production shaders at peak focus.'
    );
  }, [showHotspot]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleSelectMood = useCallback((id: MoodId) => {
    soundEngine.playClick(480);
    setMoodId(id);
  }, []);

  const handleCycleMood = useCallback(() => {
    soundEngine.playClick(480);
    setMoodId((prev) =>
      prev === 'twilight' ? 'focus' : prev === 'focus' ? 'dawn' : 'twilight'
    );
  }, []);

  // Keyboard shortcuts: 1-5 sections, O orbit, H cycle hologram, Esc close modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === '1') handleSelectSection('hero');
      else if (e.key === '2') handleSelectSection('about');
      else if (e.key === '3') handleSelectSection('projects');
      else if (e.key === '4') handleSelectSection('stack');
      else if (e.key === '5') handleSelectSection('contact');
      else if (e.key.toLowerCase() === 'o') setFreeOrbit((v) => !v);
      else if (e.key.toLowerCase() === 'h') handleCycleProject();
      else if (e.key === 'Escape') setModalProject(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectSection, handleCycleProject]);

  const handleSceneReady = useCallback(() => {
    setTimeout(() => setLoading(false), 520);
  }, []);

  return (
    <ErrorBoundary>
      <main className="studio-shell">
        <LoadingScreen visible={loading} />

        <div className="canvas-layer">
          <PortfolioCanvas
            activeSection={activeSection}
            activeProject={activeProject}
            activeStackLayer={activeStackLayer}
            mood={MOOD_PRESETS[moodId]}
            freeOrbit={freeOrbit}
            panelCollapsed={panelCollapsed}
            coffeeBoostUntil={coffeeBoostUntil}
            onHotspot={showHotspot}
            onCoffeeBoost={handleCoffeeBoost}
            onCycleProject={handleCycleProject}
            onSceneReady={handleSceneReady}
          />
        </div>

        <div className="hud-layer">
          <Navbar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            moodId={moodId}
            onSelectMood={handleSelectMood}
            onCycleMood={handleCycleMood}
            freeOrbit={freeOrbit}
            onToggleFreeOrbit={() => {
              soundEngine.playClick(580);
              setFreeOrbit((v) => !v);
            }}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
          />

          <SectionOverlay
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            activeProject={activeProject}
            onSelectProject={handleSelectProject}
            onInspectProject={(p) => {
              soundEngine.playClick(640);
              setModalProject(p);
            }}
            activeStackLayer={activeStackLayer}
            onHoverStackLayer={setActiveStackLayer}
            panelCollapsed={panelCollapsed}
            onToggleCollapse={() => {
              soundEngine.playClick(500);
              setPanelCollapsed((v) => !v);
            }}
          />

          <BottomDock
            activeSection={activeSection}
            activeProject={activeProject}
            onCycleProject={handleCycleProject}
            hotspot={hotspot}
            freeOrbit={freeOrbit}
            panelCollapsed={panelCollapsed}
            onTogglePanel={() => {
              soundEngine.playClick(520);
              setPanelCollapsed((v) => !v);
            }}
          />
        </div>

        <ProjectDetailModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      </main>
    </ErrorBoundary>
  );
};

export default App;
