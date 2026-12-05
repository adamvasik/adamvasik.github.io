export type SectionId = 'hero' | 'about' | 'projects' | 'stack' | 'contact';

export type MoodId = 'twilight' | 'focus' | 'dawn';

export type HologramType = 'blockchain' | 'configurator' | 'timer' | 'ast';

export type StackLayerId = 'frontend' | 'api' | 'systems' | 'cloud';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  accentColor: string;
  hologramType: HologramType;
  summary: string;
  challenge: string;
  solution: string;
  techStack: string[];
  metrics: ProjectMetric[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl: string;
}

export interface StackLayer {
  id: StackLayerId;
  tierIndex: number;
  title: string;
  subtitle: string;
  accentColor: string;
  description: string;
  technologies: string[];
  latencyLabel: string;
}

export interface MoodPreset {
  id: MoodId;
  label: string;
  skyTop: string;
  skyHorizon: string;
  skyGlow: string;
  fogColor: string;
  keyColor: string;
  keyIntensity: number;
  fillColor: string;
  fillIntensity: number;
  rimColor: string;
  rimIntensity: number;
  accentColor: string;
  ambientIntensity: number;
}

export interface HotspotMessage {
  id: string;
  title: string;
  detail: string;
  timestamp: number;
}
