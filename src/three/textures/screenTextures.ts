import * as THREE from 'three';
import { ProjectItem } from '../../types/portfolio';

interface CodeToken {
  t: string;
  c: string;
}

interface CodeLine {
  num: string;
  tokens: CodeToken[];
}

interface ProjectTelemetry {
  badge: string;
  metricTitle: string;
  metricValue: string;
  matrixTitle: string;
  logs: string[];
}

const PROJECT_CODE_LINES: Record<string, CodeLine[]> = {
  nexari: [
    { num: '01', tokens: [{ t: '#![forbid(', c: '#c084fc' }, { t: 'unsafe_code', c: '#38e8ff' }, { t: ')] // nexari-consensus', c: '#64748b' }] },
    { num: '02', tokens: [{ t: 'pub fn ', c: '#c084fc' }, { t: 'verify_nexpoc_block', c: '#38e8ff' }, { t: '(hdr: &Header, vdf: &VdfProof) {', c: '#e2e8f0' }] },
    { num: '03', tokens: [{ t: '  let ', c: '#c084fc' }, { t: 'scoop ', c: '#93c5fd' }, { t: '= plot::extract_scoop(hdr.nonce, vdf.output);', c: '#e2e8f0' }] },
    { num: '04', tokens: [{ t: '  ', c: '#e2e8f0' }, { t: 'vdf::verify_wesolowski', c: '#67e8f9' }, { t: '(&hdr.challenge, vdf)?;', c: '#e2e8f0' }] },
    { num: '05', tokens: [{ t: '  vm::execute_taproot_mast(hdr.txs, CU_LIMIT)?;', c: '#86efac' }] },
    { num: '06', tokens: [{ t: '  redb_store.commit_atomic_reorg(hdr)', c: '#e2e8f0' }] },
    { num: '07', tokens: [{ t: '} // ✓ 10 pure-safe Rust crates · NIP-001..005 verified', c: '#64748b' }] },
  ],
  triad: [
    { num: '01', tokens: [{ t: 'import { ', c: '#c084fc' }, { t: 'BindingEngine, PricingEngine', c: '#a78bfa' }, { t: ' } from ', c: '#c084fc' }, { t: '"@triad/config"', c: '#86efac' }, { t: ';', c: '#e2e8f0' }] },
    { num: '02', tokens: [{ t: 'export function ', c: '#c084fc' }, { t: 'evaluateQuote', c: '#a78bfa' }, { t: '(dsl: TriadSchema, state: Fields) {', c: '#e2e8f0' }] },
    { num: '03', tokens: [{ t: '  const ', c: '#c084fc' }, { t: 'meshOps ', c: '#93c5fd' }, { t: '= BindingEngine.resolve(dsl, state);', c: '#e2e8f0' }] },
    { num: '04', tokens: [{ t: '  const ', c: '#c084fc' }, { t: 'total ', c: '#93c5fd' }, { t: '= PricingEngine.computeSafe(dsl, state);', c: '#86efac' }] },
    { num: '05', tokens: [{ t: '  await ', c: '#c084fc' }, { t: 'bullmq.enqueue', c: '#38e8ff' }, { t: '({ usdz: ', c: '#e2e8f0' }, { t: 'true', c: '#ffb36b' }, { t: ', pdf: ', c: '#e2e8f0' }, { t: 'true', c: '#ffb36b' }, { t: ' });', c: '#e2e8f0' }] },
    { num: '06', tokens: [{ t: '  return { meshOps, snapshotHash, total };', c: '#e2e8f0' }] },
    { num: '07', tokens: [{ t: '} // ✓ Server-authoritative · Zero eval() · K8s Helm', c: '#64748b' }] },
  ],
  flowtimer: [
    { num: '01', tokens: [{ t: '// Tauri v2 + Rust zero-drift monotonic clock', c: '#64748b' }] },
    { num: '02', tokens: [{ t: 'pub fn ', c: '#c084fc' }, { t: 'remaining_ms', c: '#34d399' }, { t: '(timer: &TimerState, now_ms: u64) -> u64 {', c: '#e2e8f0' }] },
    { num: '03', tokens: [{ t: '  let ', c: '#c084fc' }, { t: 'active ', c: '#93c5fd' }, { t: '= now_ms.saturating_sub(timer.start_timestamp_ms);', c: '#e2e8f0' }] },
    { num: '04', tokens: [{ t: '  let ', c: '#c084fc' }, { t: 'elapsed ', c: '#93c5fd' }, { t: '= timer.accumulated_elapsed_ms + active;', c: '#e2e8f0' }] },
    { num: '05', tokens: [{ t: '  timer.duration_ms.saturating_sub(elapsed)', c: '#86efac' }] },
    { num: '06', tokens: [{ t: '} // Web Audio chimes + atomic flowtimer_data.json', c: '#64748b' }] },
    { num: '07', tokens: [{ t: '// ✓ Multi-timer routines running in parallel', c: '#34d399' }] },
  ],
  markdown: [
    { num: '01', tokens: [{ t: 'import { ', c: '#c084fc' }, { t: 'MarkdownPreview', c: '#ffb36b' }, { t: ' } from ', c: '#c084fc' }, { t: '"@adamvasik/markdown"', c: '#86efac' }, { t: ';', c: '#e2e8f0' }] },
    { num: '02', tokens: [{ t: 'function ', c: '#c084fc' }, { t: 'parseDocument', c: '#ffb36b' }, { t: '(tokens: Token[]): AstNode {', c: '#e2e8f0' }] },
    { num: '03', tokens: [{ t: '  const ', c: '#c084fc' }, { t: 'blocks ', c: '#93c5fd' }, { t: '= parseBlockList(tokens);', c: '#e2e8f0' }] },
    { num: '04', tokens: [{ t: '  return ', c: '#c084fc' }, { t: 'buildSyntaxTree', c: '#67e8f9' }, { t: '(blocks, parseInline);', c: '#e2e8f0' }] },
    { num: '05', tokens: [{ t: '}', c: '#e2e8f0' }] },
    { num: '06', tokens: [{ t: 'export const ', c: '#c084fc' }, { t: 'View ', c: '#93c5fd' }, { t: '= () => <MarkdownPreview source={md} />;', c: '#86efac' }] },
    { num: '07', tokens: [{ t: '// ✓ Recursive-descent AST parser -> DOM elements', c: '#64748b' }] },
  ],
};

const PROJECT_TELEMETRY: Record<string, ProjectTelemetry> = {
  nexari: {
    badge: '10 RUST CRATES',
    metricTitle: 'NEXPOC VDF / BLOCK',
    metricValue: '20.0 s',
    matrixTitle: 'NEXARI CONSENSUS MESH',
    logs: [
      '[OK] #![forbid(unsafe_code)] active',
      '[OK] NexPlot v1 scoop verify passed',
      '[OK] Wesolowski class-group VDF ok',
      '[OK] redb ACID UTXO state synced',
      '[OK] libp2p GossipSub compact block',
      '[LIVE] github.com/adamvasik/nexari',
    ],
  },
  triad: {
    badge: 'MULTI-TENANT',
    metricTitle: 'SAFE DSL EVAL',
    metricValue: '0 eval()',
    matrixTitle: '3D / AR WORKER PIPELINE',
    logs: [
      '[OK] @triad/config Zod DSL valid',
      '[OK] GLB bindings & AR USDZ ready',
      '[OK] NestJS 11 RS256 + OIDC auth',
      '[OK] BullMQ PDF & webhook queue ok',
      '[OK] Helm + cert-manager TLS active',
      '[LIVE] github.com/adamvasik/triad',
    ],
  },
  flowtimer: {
    badge: 'TAURI V2 · WIN',
    metricTitle: 'CLOCK DRIFT',
    metricValue: '0.0 ms',
    matrixTitle: 'PARALLEL ROUTINE SLOTS',
    logs: [
      '[OK] Monotonic timestamp engine ok',
      '[OK] Parallel timers & checklists',
      '[OK] Routine scheduler armed',
      '[OK] Web Audio chime synth ready',
      '[OK] Atomic flowtimer_data.json ok',
      '[LIVE] github.com/adamvasik/flowtimer',
    ],
  },
  markdown: {
    badge: 'ZERO DEPS AST',
    metricTitle: 'GRAMMAR DEPTH',
    metricValue: 'AST Tree',
    matrixTitle: 'SYNTAX NODE TRAVERSAL',
    logs: [
      '[OK] Recursive-descent lexer ready',
      '[OK] Block & inline grammar parsed',
      '[OK] Code fences & blockquotes ok',
      '[OK] AST -> React DOM tree built',
      '[OK] TypeScript strict types pass',
      '[LIVE] github.com/adamvasik/Markdown',
    ],
  },
};

export class LiveScreenCanvas {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly kind: 'main' | 'vertical';

  constructor(kind: 'main' | 'vertical') {
    this.kind = kind;
    this.canvas = document.createElement('canvas');
    this.canvas.width = kind === 'main' ? 1280 : 640;
    this.canvas.height = kind === 'main' ? 520 : 1024;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
  }

  public draw(time: number, project: ProjectItem, accentHex: string): void {
    if (this.kind === 'main') {
      this.drawMainOLED(time, project, accentHex);
    } else {
      this.drawVerticalTelemetry(time, project, accentHex);
    }
    this.texture.needsUpdate = true;
  }

  private drawMainOLED(time: number, project: ProjectItem, accentHex: string): void {
    const { ctx, canvas } = this;
    const W = canvas.width;
    const H = canvas.height;
    const accent = project.accentColor || accentHex;

    // Deep translucent OLED glass backdrop
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, 'rgba(7, 14, 28, 0.94)');
    bg.addColorStop(0.55, 'rgba(10, 20, 38, 0.92)');
    bg.addColorStop(1, 'rgba(6, 13, 25, 0.95)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle HUD grid lines
    ctx.strokeStyle = 'rgba(56, 232, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Top bar
    ctx.fillStyle = 'rgba(15, 28, 48, 0.9)';
    ctx.fillRect(0, 0, W, 46);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 44, W, 2);

    // Window dots
    ['#ff5f57', '#febc2e', '#28c840'].forEach((dot, i) => {
      ctx.fillStyle = dot;
      ctx.beginPath();
      ctx.arc(28 + i * 20, 23, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText(`adam@studio:~/projects/${project.id}`, 106, 29);

    // Live badge
    ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
    ctx.fillRect(W - 220, 11, 195, 24);
    ctx.fillStyle = '#34d399';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText('● HOLO-FORGE LIVE', W - 205, 28);

    // Left pane: Animated Code Editor (60% width)
    const splitX = 760;
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(24, 68, splitX - 42, H - 94);

    // Typing progress cycles gently across lines
    const codeLines = PROJECT_CODE_LINES[project.id] ?? PROJECT_CODE_LINES.nexari;
    const cycleChars = Math.floor((time * 28) % 360);
    let remainingChars = cycleChars;

    codeLines.forEach((line, idx) => {
      const y = 114 + idx * 42;
      ctx.fillStyle = '#475569';
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(line.num, 42, y);

      let x = 84;
      for (const tok of line.tokens) {
        if (remainingChars <= 0) break;
        const slice = tok.t.slice(0, remainingChars);
        remainingChars -= tok.t.length;
        ctx.fillStyle = tok.c;
        ctx.font = '500 17px "JetBrains Mono", monospace';
        ctx.fillText(slice, x, y);
        x += ctx.measureText(slice).width;
      }

      // Blinking cursor on active line
      if (remainingChars <= 0 && remainingChars > -40 && Math.floor(time * 3) % 2 === 0) {
        ctx.fillStyle = accent;
        ctx.fillRect(x + 2, y - 16, 9, 20);
      }
    });

    // Bottom terminal strip inside left pane
    ctx.fillStyle = 'rgba(4, 9, 18, 0.85)';
    ctx.fillRect(24, H - 96, splitX - 42, 70);
    ctx.fillStyle = accent;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`> TARGET: ${project.title.toUpperCase()}  |  STACK: ${project.techStack.slice(0, 3).join(' · ')}`, 42, H - 64);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 13px "JetBrains Mono", monospace';
    ctx.fillText(`> STATUS: 0 errors · edge bundle hydrated · streaming 3D telemetry`, 42, H - 40);

    // Right pane: Live Active Project Blueprint Preview
    const rx = splitX + 10;
    const rw = W - rx - 24;
    ctx.fillStyle = 'rgba(13, 24, 46, 0.88)';
    ctx.fillRect(rx, 68, rw, H - 94);
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rx, 68, rw, H - 94);
    ctx.globalAlpha = 1;

    ctx.fillStyle = accent;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(`ACTIVE PROJECT // ${project.year}`, rx + 22, 102);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 32px "Space Grotesk", sans-serif';
    ctx.fillText(project.title, rx + 22, 142);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 15px "Inter", sans-serif';
    ctx.fillText(project.category, rx + 22, 170);

    // Animated waveform / blueprint visualization inside right card
    const waveY = 258;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const px = rx + 24 + (i / 40) * (rw - 48);
      const py =
        waveY +
        Math.sin(i * 0.4 + time * 4) * 20 +
        Math.cos(i * 0.22 - time * 2.4) * 12;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Metrics boxes
    project.metrics.forEach((m, idx) => {
      const mx = rx + 22 + idx * ((rw - 44) / 3);
      const my = 344;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fillRect(mx, my, (rw - 60) / 3, 98);
      ctx.fillStyle = accent;
      ctx.font = '700 22px "Space Grotesk", sans-serif';
      ctx.fillText(m.value, mx + 12, my + 44);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 12px "JetBrains Mono", monospace';
      ctx.fillText(m.label.toUpperCase(), mx + 12, my + 74);
    });
  }

  private drawVerticalTelemetry(time: number, project: ProjectItem, accentHex: string): void {
    const { ctx, canvas } = this;
    const W = canvas.width;
    const H = canvas.height;
    const accent = project.accentColor || accentHex;

    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, W, H);

    const telemetry = PROJECT_TELEMETRY[project.id] ?? PROJECT_TELEMETRY.nexari;

    // Header
    ctx.fillStyle = 'rgba(15, 28, 48, 0.95)';
    ctx.fillRect(0, 0, W, 68);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 66, W, 3);

    ctx.fillStyle = '#f1f5f9';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('SYSTEM TELEMETRY', 28, 42);

    ctx.fillStyle = accent;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText(telemetry.badge, W - 185, 42);

    // Latency Waveform Graph
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fillRect(28, 96, W - 56, 240);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(telemetry.metricTitle, 46, 128);
    ctx.fillStyle = '#34d399';
    ctx.font = '700 26px "Space Grotesk", sans-serif';
    ctx.fillText(telemetry.metricValue, W - 175, 134);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const px = 46 + (i / 48) * (W - 92);
      const py = 240 + Math.sin(i * 0.35 + time * 3.8) * 28 + Math.cos(i * 0.7 - time * 2) * 14;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Cluster Node Health Matrix
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fillRect(28, 364, W - 56, 260);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(telemetry.matrixTitle, 46, 398);

    const cols = 8;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const pulse = Math.sin(time * 2.5 + idx * 0.7);
        const nx = 48 + c * 68;
        const ny = 424 + r * 46;
        ctx.fillStyle = pulse > 0.6 ? accent : pulse > -0.4 ? 'rgba(56, 232, 255, 0.28)' : 'rgba(52, 211, 153, 0.45)';
        ctx.fillRect(nx, ny, 54, 32);
      }
    }

    // Live Build & Deploy Stream
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.fillRect(28, 650, W - 56, 344);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('ACTIVE WORKSPACE LOGS', 46, 686);

    const logs = telemetry.logs;

    logs.forEach((entry, i) => {
      const y = 734 + i * 42;
      const active = Math.floor(time * 1.4) % logs.length === i;
      ctx.fillStyle = active ? accent : '#cbd5e1';
      ctx.font = `${active ? '600' : '400'} 17px "JetBrains Mono", monospace`;
      ctx.fillText(entry, 46, y);
    });
  }
}
