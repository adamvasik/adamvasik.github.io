import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="item-header" style={{ marginBottom: '14px' }}>
              <span
                className="eyebrow"
                style={{ marginBottom: 0, color: project.accentColor }}
              >
                {project.category} · {project.year}
              </span>
              <button
                type="button"
                className="icon-pill"
                onClick={onClose}
                aria-label="Close case study"
              >
                <X size={15} />
              </button>
            </div>

            <h2 id="modal-project-title" className="section-title modal-title">
              {project.title}
            </h2>
            <p className="body-copy" style={{ marginBottom: '18px' }}>
              {project.summary}
            </p>

            <div className="stats-grid" style={{ marginTop: '0', marginBottom: '20px', borderTop: 'none', paddingTop: 0 }}>
              {project.metrics.map((m) => (
                <div key={m.label} className="stat-box">
                  <div className="stat-value" style={{ color: project.accentColor }}>
                    {m.value}
                  </div>
                  <div className="stat-label">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="list-stack" style={{ marginTop: 0 }}>
              <div className="interactive-item" style={{ cursor: 'default' }}>
                <div className="item-title" style={{ fontSize: '14px' }}>
                  Engineering Challenge
                </div>
                <div className="item-sub">{project.challenge}</div>
              </div>
              <div className="interactive-item" style={{ cursor: 'default' }}>
                <div className="item-title" style={{ fontSize: '14px' }}>
                  Architecture &amp; Execution
                </div>
                <div className="item-sub">{project.solution}</div>
              </div>
            </div>

            <div style={{ marginTop: '18px' }}>
              <div className="stat-label" style={{ marginBottom: '8px' }}>
                CORE TECHNOLOGIES
              </div>
              <div className="chip-row" style={{ marginTop: 0 }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="cta-row modal-cta-row">
              {project.liveUrl ? (
                <>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>{project.liveLabel ?? 'Live System'}</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ textDecoration: 'none' }}
                  >
                    <Github size={14} />
                    <span>Repository</span>
                  </a>
                </>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  <Github size={14} />
                  <span>View on GitHub</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
