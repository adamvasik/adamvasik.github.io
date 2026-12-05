import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp, Sparkles } from 'lucide-react';
import { SECTION_LABELS } from '../data/portfolioData';
import { HotspotMessage, ProjectItem, SectionId } from '../types/portfolio';

interface BottomDockProps {
  activeSection: SectionId;
  activeProject: ProjectItem;
  onCycleProject: () => void;
  hotspot: HotspotMessage | null;
  freeOrbit: boolean;
  panelCollapsed: boolean;
  onTogglePanel: () => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeSection,
  activeProject,
  onCycleProject,
  hotspot,
  freeOrbit,
  panelCollapsed,
  onTogglePanel,
}) => {
  const sectionLabel =
    SECTION_LABELS.find((s) => s.id === activeSection)?.label ?? 'Panel';

  return (
    <div className="bottom-bar">
      <div className="dock-pill glass-panel">
        <button type="button" className="dock-action" onClick={onCycleProject}>
          <Sparkles size={13} />
          <span className="dock-project-label">Hologram: {activeProject.title}</span>
        </button>

        {panelCollapsed && (
          <button type="button" className="dock-action" onClick={onTogglePanel}>
            <ChevronUp size={13} />
            <span>Show {sectionLabel}</span>
          </button>
        )}

        <span className="dock-hints" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}>
          {freeOrbit
            ? 'Drag to orbit · Scroll to zoom · Press O to return'
            : 'Click mug, OLED, or hologram · Keys 1-5 views · H morph'}
        </span>
      </div>

      <AnimatePresence>
        {hotspot && (
          <motion.div
            key={hotspot.timestamp}
            className="toast-card glass-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
          >
            <div className="toast-title">{hotspot.title}</div>
            <div className="toast-detail">{hotspot.detail}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
