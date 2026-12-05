import { MoodId, MoodPreset, ProjectItem, SectionId, StackLayer } from '../types/portfolio';

export const DEVELOPER_PROFILE = {
  name: 'Adam Vasik',
  handle: '@adamvasik',
  role: 'Fullstack Developer & Spatial Product Architect',
  headline: 'Bringing Ideas to Reality',
  subheadline:
    'I engineer end-to-end software—from 3D React & Three.js configurators and local-first Tauri desktop apps down to pure-safe Rust Layer-1 blockchains and multi-tenant Kubernetes platforms.',
  location: 'Bratislava / Remote Worldwide',
  availability: 'Open to flagship builds, technical collaborations & commercial licensing',
  email: 'adamvsk.b@gmail.com',
  github: 'https://github.com/adamvasik',
  stats: [
    { label: 'Core Stack', value: 'Rust · TS' },
    { label: 'Scope', value: 'WebGL → L1' },
    { label: 'Focus', value: 'End-to-End' },
  ],
  principles: [
    {
      title: 'Deterministic Safe Systems',
      body: 'From #![forbid(unsafe_code)] Rust consensus and zero-eval() pricing DSLs to custom recursive-descent AST parsers built for correctness.',
    },
    {
      title: 'Interactive 3D & Fluid UI',
      body: 'Browser-native WebGL/R3F configurators, custom GLSL shaders, and responsive TypeScript interfaces engineered for immediate feedback.',
    },
    {
      title: 'Local-First & Cloud-Native Scale',
      body: 'Equally at home shipping zero-drift local Tauri desktop apps or multi-tenant NestJS, Prisma, BullMQ, and Helm/Kubernetes platforms.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexari',
    title: 'Nexari',
    tagline: 'Proof-of-Capacity (NexPoC) Layer-1 blockchain written in pure safe Rust',
    category: 'Layer-1 Blockchain',
    year: '2026',
    accentColor: '#38e8ff',
    hologramType: 'blockchain',
    summary:
      'A from-scratch Layer-1 blockchain in pure safe Rust (#![forbid(unsafe_code)]) featuring Wesolowski class-group VDF anti-grinding consensus, eUTXO native assets, Taproot/MAST covenants (NexScript & NexLang), libp2p compact blocks, HD wallet, and TypeScript SDK.',
    challenge:
      'Preventing block-grinding in disk-based Proof-of-Capacity while enforcing deterministic eUTXO script metering, atomic reorgs, and zero unsafe Rust across consensus, crypto, storage, and networking.',
    solution:
      'Built a 10-crate pure-safe Rust workspace with NexPlot v1 disk plots (256 KiB/nonce, 4,096 scoops), Wesolowski VDF challenge infusion, ACID redb storage, CPFP/RBF mempool, a typed NexLang compiler & CU-metered NexScript VM, libp2p GossipSub/Kademlia, BIP-39/SLIP-10 HD wallet + ratatui TUI, and 5 formal NIP specs.',
    techStack: ['Rust (Safe)', 'libp2p', 'redb', 'BLAKE3 / Ed25519', 'eUTXO / Taproot', 'axum RPC', 'TypeScript SDK'],
    metrics: [
      { label: 'Unsafe Code', value: '0 lines' },
      { label: 'Core Crates', value: '10' },
      { label: 'Formal NIPs', value: '5 Specs' },
    ],
    liveUrl: 'https://github.com/adamvasik/nexari/tree/main/specs',
    liveLabel: 'Protocol Specs',
    repoUrl: 'https://github.com/adamvasik/nexari',
  },
  {
    id: 'triad',
    title: 'Triad',
    tagline: 'Multi-tenant 3D & AR product configurator SaaS with visual no-code studio',
    category: '3D / AR SaaS Platform',
    year: '2026',
    accentColor: '#a78bfa',
    hologramType: 'configurator',
    summary:
      'Turnkey, config-driven 3D and AR product configurator platform where tenants upload .glb models, visually wire dimensions, materials, and pricing formulas, and publish via 1-line embeds or custom domains with automated TLS.',
    challenge:
      'Keeping browser 3D previews and server-authoritative quote pricing 100% deterministic without eval(), while isolating multi-tenant assets, custom domains, and async glTF/USDZ/PDF pipelines.',
    solution:
      'Engineered a shared Zod-validated JSON DSL & safe expression evaluator (@triad/config) powering a React 19 / R3F Studio, embeddable AR storefront (iOS Quick Look USDZ + WebXR), NestJS 11 API with RS256 JWT/MFA/OIDC SSO, BullMQ headless workers, and Docker/Helm Kubernetes charts.',
    techStack: ['React 19', 'Three.js / R3F', 'TypeScript', 'NestJS 11', 'Prisma + Postgres', 'Redis + BullMQ', 'Docker & Helm'],
    metrics: [
      { label: '3D & AR', value: 'GLB + USDZ' },
      { label: 'Pricing Eval', value: 'Zero eval()' },
      { label: 'Infra', value: 'K8s / Helm' },
    ],
    repoUrl: 'https://github.com/adamvasik/triad',
  },
  {
    id: 'flowtimer',
    title: 'FlowTimer',
    tagline: 'Concurrent desktop timer & parallel routine manager built with Tauri v2 and Rust',
    category: 'Desktop Productivity App',
    year: '2026',
    accentColor: '#34d399',
    hologramType: 'timer',
    summary:
      'Local-first desktop productivity app built for real-world parallel workflows—running multiple independent countdown timers, untimed checklist items, and scheduled routines simultaneously with zero accounts or telemetry.',
    challenge:
      'Eliminating countdown drift caused by UI throttling or OS sleep while delivering reliable automated routine schedules, custom audio alerts, and crash-safe local storage.',
    solution:
      'Built a timestamp-based monotonic clock engine (start_timestamp_ms + accumulated_elapsed_ms) on Tauri v2 + Rust with atomic JSON persistence, Daily/Weekday/Weekend/Custom routine scheduling, synthesized Web Audio API chimes (zero external audio files), and native desktop notifications.',
    techStack: ['Tauri v2', 'Rust', 'React 18', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Vite'],
    metrics: [
      { label: 'Clock Engine', value: 'Zero-Drift' },
      { label: 'Storage', value: '100% Local' },
      { label: 'Release', value: 'v1.0.0 Win' },
    ],
    liveUrl: 'https://github.com/adamvasik/flowtimer/releases/tag/v1.0.0',
    liveLabel: 'Windows Release',
    repoUrl: 'https://github.com/adamvasik/flowtimer',
  },
  {
    id: 'markdown',
    title: '@adamvasik/markdown',
    tagline: 'Custom recursive-descent Markdown parser & AST-driven React renderer',
    category: 'Parser & React Library',
    year: '2026',
    accentColor: '#ffb36b',
    hologramType: 'ast',
    summary:
      'A TypeScript React component that parses Markdown from first principles—constructing an internal Abstract Syntax Tree via a hand-written recursive-descent grammar and traversing it to dynamically render DOM elements.',
    challenge:
      'Parsing nested block and inline Markdown grammar (headers, blockquotes, lists, fenced code blocks, emphasis, links, and images) cleanly without regex fragility or third-party parser dependencies.',
    solution:
      'Implemented a deterministic recursive-descent parser and AST traversal pipeline in strict TypeScript exposing a lightweight <MarkdownPreview /> React component.',
    techStack: ['TypeScript', 'React', 'Recursive-Descent Parser', 'AST', 'DOM Renderer'],
    metrics: [
      { label: 'Engine', value: 'Custom AST' },
      { label: 'Parser', value: 'Zero Deps' },
      { label: 'Language', value: 'TypeScript' },
    ],
    repoUrl: 'https://github.com/adamvasik/Markdown',
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'frontend',
    tierIndex: 2,
    title: 'Frontend, 3D & Desktop UI',
    subtitle: 'Interactive Surfaces, WebGL & Native Shells',
    accentColor: '#38e8ff',
    description:
      'Responsive React & TypeScript interfaces paired with Three.js / R3F configurators, custom GLSL shaders, and local-first Tauri v2 desktop apps.',
    technologies: ['React 18/19', 'TypeScript', 'Three.js / R3F', 'GLSL', 'Tailwind CSS', 'Tauri v2', 'Framer Motion'],
    latencyLabel: '60–120 FPS UI',
  },
  {
    id: 'api',
    tierIndex: 1,
    title: 'Backend & Multi-Tenant APIs',
    subtitle: 'Authoritative Logic & Async Pipelines',
    accentColor: '#a78bfa',
    description:
      'Multi-tenant NestJS & axum services, Prisma/PostgreSQL schemas, BullMQ worker queues, RS256 JWT/MFA/OIDC auth, and WebSocket streams.',
    technologies: ['NestJS 11', 'Node.js', 'PostgreSQL + Prisma', 'Redis / BullMQ', 'axum RPC', 'WebSockets', 'OIDC / RS256'],
    latencyLabel: 'Server-Authoritative',
  },
  {
    id: 'systems',
    tierIndex: 1,
    title: 'Systems, Crypto & Parsers',
    subtitle: 'Pure-Safe Rust & Language Tooling',
    accentColor: '#ffb36b',
    description:
      'Pure safe Rust (#![forbid(unsafe_code)]) consensus & P2P networking, ACID embedded storage, VDFs, eUTXO VMs, and custom AST parsers.',
    technologies: ['Safe Rust', 'libp2p', 'redb', 'BLAKE3 / Ed25519', 'eUTXO / VDF', 'Custom AST Parsers', 'Web Audio API'],
    latencyLabel: 'Zero Unsafe Rust',
  },
  {
    id: 'cloud',
    tierIndex: 0,
    title: 'Cloud, K8s & Packaging',
    subtitle: 'Production Infrastructure & Release Pipelines',
    accentColor: '#34d399',
    description:
      'Multi-stage Docker containers, Kubernetes Helm charts with cert-manager TLS, S3/MinIO object storage, Prometheus metrics, and native installers.',
    technologies: ['Docker', 'Kubernetes / Helm', 'cert-manager TLS', 'S3 / MinIO', 'Prometheus', 'GitHub Actions', 'Tauri Bundles'],
    latencyLabel: 'Production Ready',
  },
];

export const MOOD_PRESETS: Record<MoodId, MoodPreset> = {
  twilight: {
    id: 'twilight',
    label: 'Cyber Twilight',
    skyTop: '#050816',
    skyHorizon: '#102447',
    skyGlow: '#296b9e',
    fogColor: '#070e1d',
    keyColor: '#ffcca0',
    keyIntensity: 2.35,
    fillColor: '#c9ecff',
    fillIntensity: 0.95,
    rimColor: '#58b8ff',
    rimIntensity: 2.1,
    accentColor: '#38e8ff',
    ambientIntensity: 0.45,
  },
  focus: {
    id: 'focus',
    label: 'Deep Focus',
    skyTop: '#03050b',
    skyHorizon: '#091124',
    skyGlow: '#17345b',
    fogColor: '#040710',
    keyColor: '#ffd9b3',
    keyIntensity: 2.0,
    fillColor: '#bde8ff',
    fillIntensity: 1.0,
    rimColor: '#8b5cf6',
    rimIntensity: 1.95,
    accentColor: '#a78bfa',
    ambientIntensity: 0.38,
  },
  dawn: {
    id: 'dawn',
    label: 'Warm Dawn',
    skyTop: '#0e1326',
    skyHorizon: '#3c2b4f',
    skyGlow: '#d97a54',
    fogColor: '#171324',
    keyColor: '#ffc98b',
    keyIntensity: 2.65,
    fillColor: '#67e8f9',
    fillIntensity: 1.15,
    rimColor: '#ff9666',
    rimIntensity: 2.3,
    accentColor: '#ffb36b',
    ambientIntensity: 0.5,
  },
};

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const CAMERA_PRESETS: Record<SectionId, CameraPreset> = {
  hero: {
    position: [1.18, 1.44, 2.52],
    target: [-0.46, 1.04, -0.22],
    fov: 39,
  },
  about: {
    position: [0.36, 1.33, 1.02],
    target: [-0.26, 1.22, -0.52],
    fov: 34,
  },
  projects: {
    position: [1.46, 1.42, 2.02],
    target: [-0.14, 1.08, -0.06],
    fov: 38,
  },
  stack: {
    position: [-0.88, 1.42, 2.08],
    target: [0.88, 1.10, -0.06],
    fov: 38,
  },
  contact: {
    position: [0.88, 1.40, 1.76],
    target: [-0.38, 1.18, -0.34],
    fov: 37,
  },
};

export const SECTION_LABELS: { id: SectionId; label: string; keyHint: string }[] = [
  { id: 'hero', label: 'Studio', keyHint: '1' },
  { id: 'about', label: 'About', keyHint: '2' },
  { id: 'projects', label: 'Works', keyHint: '3' },
  { id: 'stack', label: 'Stack', keyHint: '4' },
  { id: 'contact', label: 'Contact', keyHint: '5' },
];
