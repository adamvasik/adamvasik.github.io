import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { DEVELOPER_PROFILE, PROJECTS, STACK_LAYERS } from '../data/portfolioData';
import { ProjectItem, SectionId, StackLayerId } from '../types/portfolio';

interface SectionOverlayProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  activeProject: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
  onInspectProject: (project: ProjectItem) => void;
  activeStackLayer: StackLayerId | null;
  onHoverStackLayer: (id: StackLayerId | null) => void;
  panelCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const SectionOverlay: React.FC<SectionOverlayProps> = ({
  activeSection,
  onSelectSection,
  activeProject,
  onSelectProject,
  onInspectProject,
  activeStackLayer,
  onHoverStackLayer,
  panelCollapsed,
  onToggleCollapse,
}) => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText(DEVELOPER_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 4500);
  };

  const alignRight = activeSection === 'stack';

  return (
    <div className={`stage-content ${alignRight ? 'align-right' : ''}`}>
      <AnimatePresence mode="wait">
        {!panelCollapsed && activeSection === 'hero' && (
          <motion.section
            key="hero"
            className="editorial-card glass-panel"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <div className="card-top-row">
              <div className="eyebrow">
                <Sparkles size={13} />
                <span>Fullstack Reality Forge</span>
              </div>
              <button
                type="button"
                className="panel-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Hide panel to view 3D studio"
                title="Hide panel to view 3D studio"
              >
                <ChevronDown size={15} />
              </button>
            </div>
            <h1 className="hero-title">
              Bringing <span className="hero-gradient">Ideas to Reality</span>
            </h1>
            <p className="body-copy">{DEVELOPER_PROFILE.subheadline}</p>

            <div className="cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onSelectSection('projects')}
              >
                <span>Explore Works</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectSection('about')}
              >
                <span>Meet Adam</span>
              </button>
            </div>

            <div className="stats-grid">
              {DEVELOPER_PROFILE.stats.map((st) => (
                <div key={st.label} className="stat-box">
                  <div className="stat-value">{st.value}</div>
                  <div className="stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {!panelCollapsed && activeSection === 'about' && (
          <motion.section
            key="about"
            className="editorial-card glass-panel"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <div className="card-top-row">
              <div className="eyebrow">
                <span>01 // The Builder</span>
              </div>
              <button
                type="button"
                className="panel-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Hide panel to view 3D studio"
                title="Hide panel to view 3D studio"
              >
                <ChevronDown size={15} />
              </button>
            </div>
            <h2 className="section-title">Adam Vasik</h2>
            <p className="body-copy" style={{ marginBottom: '14px' }}>
              Based in Bratislava, I build across the entire stack—from WebGL/R3F 3D configurators and local-first Tauri desktop apps to pure-safe Rust Layer-1 blockchains and Kubernetes SaaS platforms.
            </p>

            <div className="list-stack">
              {DEVELOPER_PROFILE.principles.map((p) => (
                <div key={p.title} className="interactive-item" style={{ cursor: 'default' }}>
                  <div className="item-title" style={{ fontSize: '14px' }}>
                    {p.title}
                  </div>
                  <div className="item-sub">{p.body}</div>
                </div>
              ))}
            </div>

            <div className="cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onSelectSection('stack')}
              >
                <span>Inspect Fullstack Pipeline</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </motion.section>
        )}

        {!panelCollapsed && activeSection === 'projects' && (
          <motion.section
            key="projects"
            className="editorial-card wide glass-panel"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <div className="card-top-row">
              <div className="eyebrow">
                <span>02 // Selected Works</span>
              </div>
              <button
                type="button"
                className="panel-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Hide panel to view 3D studio"
                title="Hide panel to view 3D studio"
              >
                <ChevronDown size={15} />
              </button>
            </div>
            <h2 className="section-title">Holographic Showcase</h2>
            <p className="body-copy">
              Select a build to morph the 3D Holographic Forge and live desk telemetry.
            </p>

            <div className="list-stack">
              {PROJECTS.map((project) => {
                const isActive = project.id === activeProject.id;
                return (
                  <div
                    key={project.id}
                    className={`interactive-item ${isActive ? 'active' : ''}`}
                    style={{ '--item-accent': project.accentColor } as React.CSSProperties}
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onSelectProject(project);
                    }}
                  >
                    <div className="item-header">
                      <span className="item-title">{project.title}</span>
                      <span
                        className="item-tag"
                        style={{
                          color: project.accentColor,
                          border: `1px solid ${project.accentColor}44`,
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <div className="item-sub">{project.tagline}</div>
                    {isActive && (
                      <div className="cta-row" style={{ marginTop: '12px' }}>
                        <button
                          type="button"
                          className="btn-primary"
                          style={{ padding: '7px 13px', fontSize: '12px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectProject(project);
                          }}
                        >
                          <span>Case Study</span>
                          <ExternalLink size={13} />
                        </button>
                        <div className="chip-row" style={{ marginTop: 0 }}>
                          {project.metrics.slice(0, 2).map((m) => (
                            <span key={m.label} className="tech-chip">
                              {m.value} {m.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {!panelCollapsed && activeSection === 'stack' && (
          <motion.section
            key="stack"
            className="editorial-card wide glass-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <div className="card-top-row">
              <div className="eyebrow">
                <Layers size={13} />
                <span>03 // End-to-End Architecture</span>
              </div>
              <button
                type="button"
                className="panel-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Hide panel to view 3D studio"
                title="Hide panel to view 3D studio"
              >
                <ChevronDown size={15} />
              </button>
            </div>
            <h2 className="section-title">Fullstack Pipeline</h2>
            <p className="body-copy">
              Hover or focus a layer to illuminate its corresponding tier in the 3D hologram.
            </p>

            <div className="list-stack">
              {STACK_LAYERS.map((layer) => {
                const isActive = activeStackLayer === layer.id;
                return (
                  <div
                    key={layer.id}
                    className={`interactive-item ${isActive ? 'active' : ''}`}
                    style={{ '--item-accent': layer.accentColor } as React.CSSProperties}
                    onMouseEnter={() => onHoverStackLayer(layer.id)}
                    onMouseLeave={() => onHoverStackLayer(null)}
                    onClick={() =>
                      onHoverStackLayer(isActive ? null : layer.id)
                    }
                    role="button"
                    tabIndex={0}
                  >
                    <div className="item-header">
                      <span className="item-title">{layer.title}</span>
                      <span className="item-tag" style={{ color: layer.accentColor }}>
                        {layer.latencyLabel}
                      </span>
                    </div>
                    <div className="item-sub">{layer.description}</div>
                    <div className="chip-row">
                      {layer.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {!panelCollapsed && activeSection === 'contact' && (
          <motion.section
            key="contact"
            className="editorial-card glass-panel"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            <div className="card-top-row">
              <div className="eyebrow">
                <Mail size={13} />
                <span>04 // Let&apos;s Build Together</span>
              </div>
              <button
                type="button"
                className="panel-collapse-btn"
                onClick={onToggleCollapse}
                aria-label="Hide panel to view 3D studio"
                title="Hide panel to view 3D studio"
              >
                <ChevronDown size={15} />
              </button>
            </div>
            <h2 className="section-title">Start a Flagship Project</h2>
            <p className="body-copy">
              {DEVELOPER_PROFILE.availability}. Reach out directly or drop your brief below.
            </p>

            <div className="cta-row" style={{ marginTop: '14px' }}>
              <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                <span>{copied ? `Copied ${DEVELOPER_PROFILE.email}` : DEVELOPER_PROFILE.email}</span>
              </button>
              <a
                href={DEVELOPER_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <Mail size={14} />
                <span>Email Direct</span>
              </a>
            </div>

            <form className="form-stack" onSubmit={handleSend}>
              <input
                type="text"
                className="field-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="email"
                className="field-input"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <textarea
                className="field-textarea"
                placeholder="Tell me what idea we're bringing to reality..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                {sent ? (
                  <>
                    <Check size={15} />
                    <span>Email Draft Opened — Send from Your Mail App</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Compose Email Brief</span>
                  </>
                )}
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
