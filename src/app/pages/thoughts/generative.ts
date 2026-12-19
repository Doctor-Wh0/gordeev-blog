/**
 * Generative closed-curve (superformula) background rendered on a 2D canvas.
 * Pure Canvas 2D + requestAnimationFrame — no third-party deps.
 *
 * The component owns this object: construct with the host element, call
 * start() once the view is ready, and destroy() on component destroy.
 */

export interface GenerativeCurveCanvasOptions {
  /** Respect prefers-reduced-motion. Default: read from matchMedia. */
  reducedMotion?: boolean;
  /** Fired once, on the first user interaction (move/down/wheel). */
  onInteraction?: () => void;
}

interface SuperFormulaParams {
  m: number;
  n1: number;
  n2: number;
  n3: number;
}

const TAU = Math.PI * 2;
const BG_R = 4;
const BG_G = 6;
const BG_B = 12;
const STEPS = 420;

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Polar superformula (canonical form from the task):
 *   r(θ) = ( |cos(mθ/4)/a|^n1 + |cos(mθ/4)/b|^n2 )^(1/n3)
 * with a = b = 1 so each term is bounded in [0,1] and r stays in a safe range.
 */
function superFormulaR(
  theta: number,
  m: number,
  n1: number,
  n2: number,
  n3: number,
): number {
  const c = Math.abs(Math.cos((m * theta) / 4));
  const v = Math.pow(c, n1) + Math.pow(c, n2);
  if (v <= 0) return 0;
  return Math.pow(v, 1 / n3);
}

export class GenerativeCurveCanvas {
  private readonly host: HTMLElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly reduced: boolean;
  private readonly onInteraction?: () => void;

  private dpr = 1;
  private cssW = 0;
  private cssH = 0;

  private raf = 0;
  private running = false;
  private lastTime = 0;
  /** Time accumulator in seconds (drives the slow drift). */
  private t = Math.random() * 100;

  // smoothed interaction state
  private pointerU = 0.5;
  private pointerV = 0.5;
  private pointerSpeed = 0; // smoothed pointer speed (px/frame)
  private zoom = 0; // accumulated wheel zoom (clamped)
  private impulse = 0; // click spring value
  private impulseVel = 0;
  private lastPX = NaN;
  private lastPY = NaN;
  private interacted = false;

  // current (smoothed) parameters
  private p: SuperFormulaParams = { m: 4, n1: 2.5, n2: 2.5, n3: 3.5 };
  private scale = 0.3;
  private phase = 0;
  private hue = 210;

  private ro: ResizeObserver;
  private visibilityHandler = () => this.onVisibilityChange();
  private pointerMoveHandler = (e: PointerEvent) => this.onPointerMove(e);
  private pointerDownHandler = (e: PointerEvent) => this.onPointerDown(e);
  private wheelHandler = (e: WheelEvent) => this.onWheel(e);

  constructor(host: HTMLElement, options: GenerativeCurveCanvasOptions = {}) {
    this.host = host;

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'gen-curve-canvas';
    this.canvas.style.position = 'absolute';
    this.canvas.style.inset = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.canvas.style.backgroundColor = `rgb(${BG_R}, ${BG_G}, ${BG_B})`;
    this.canvas.style.touchAction = 'none';
    host.appendChild(this.canvas);

    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is not available');
    }
    this.ctx = ctx;

    this.reduced =
      options.reducedMotion ??
      (typeof window !== 'undefined' &&
        !!window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    this.onInteraction = options.onInteraction;

    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);

    this.canvas.addEventListener('pointermove', this.pointerMoveHandler);
    this.canvas.addEventListener('pointerdown', this.pointerDownHandler);
    this.host.addEventListener('wheel', this.wheelHandler, { passive: true });
    document.addEventListener('visibilitychange', this.visibilityHandler);
  }

  /** Begin the animation loop. Safe to call once; no-op if already running. */
  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now() / 1000;
    this.raf = requestAnimationFrame(this.loop);
  }

  /** Stop the loop and tear down every listener/observer/DOM node. */
  destroy(): void {
    this.pause();
    this.ro.disconnect();
    this.canvas.removeEventListener('pointermove', this.pointerMoveHandler);
    this.canvas.removeEventListener('pointerdown', this.pointerDownHandler);
    this.host.removeEventListener('wheel', this.wheelHandler);
    document.removeEventListener('visibilitychange', this.visibilityHandler);
    this.canvas.remove();
  }

  private pause(): void {
    if (!this.running) return;
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private resume(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now() / 1000;
    this.raf = requestAnimationFrame(this.loop);
  }

  private onVisibilityChange(): void {
    if (document.hidden) this.pause();
    else this.resume();
  }

  private resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.host.clientWidth || window.innerWidth;
    const h = this.host.clientHeight || window.innerHeight;
    this.cssW = w;
    this.cssH = h;
    this.canvas.width = Math.max(1, Math.round(w * this.dpr));
    this.canvas.height = Math.max(1, Math.round(h * this.dpr));
    // Draw in CSS pixels; scale the backing store by dpr (capped at 2).
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.clearRect(0, 0, w, h);
  }

  private onPointerMove(e: PointerEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      this.pointerU = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      this.pointerV = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    }
    if (Number.isNaN(this.lastPX)) {
      this.lastPX = e.clientX;
      this.lastPY = e.clientY;
    } else {
      const dist = Math.hypot(e.clientX - this.lastPX, e.clientY - this.lastPY);
      // Exponential smoothing of speed.
      this.pointerSpeed = this.pointerSpeed * 0.78 + dist * 0.22;
      this.lastPX = e.clientX;
      this.lastPY = e.clientY;
    }
    this.firstInteract();
  }

  private onPointerDown(e: PointerEvent): void {
    // Random "kick" to the spring — it oscillates and settles back.
    this.impulseVel += (Math.random() - 0.5) * 7 + 3;
    this.onPointerMove(e);
  }

  private onWheel(e: WheelEvent): void {
    this.zoom = clamp(this.zoom + e.deltaY * -0.0006, -0.25, 0.4);
    this.firstInteract();
  }

  private firstInteract(): void {
    if (!this.interacted) {
      this.interacted = true;
      this.onInteraction?.();
    }
  }

  private loop = (nowMs: number): void => {
    const now = nowMs / 1000;
    let dt = now - this.lastTime;
    this.lastTime = now;
    if (dt < 0) dt = 0;
    if (dt > 0.05) dt = 0.05; // clamp big gaps (e.g. tab switch)
    this.update(dt);
    this.render();
    if (this.running) this.raf = requestAnimationFrame(this.loop);
  };

  private update(dt: number): void {
    const timeScale = this.reduced ? 0.15 : 1;
    this.t += dt * timeScale;
    const t = this.t;
    const u = this.pointerU;
    const v = this.pointerV;

    // Decay pointer speed exponentially.
    this.pointerSpeed *= Math.pow(0.001, dt);

    // Targets with slow drift (sum of slow sines) so the idle figure morphs.
    const tm = 4 + 2.6 * Math.sin(t * 0.11) + 3.0 * u; // petal count
    const tn1 = 2.5 + 1.8 * Math.sin(t * 0.13 + 1.7) + 3.0 * u;
    const tn2 = 2.5 + 1.8 * Math.cos(t * 0.09 + 0.4) + 3.0 * v;
    const tn3 = 4 + 1.6 * Math.sin(t * 0.07 + 2.2); // kept in [2,6]
    const tScale = clamp(0.3 + 0.1 * Math.sin(t * 0.05) + this.zoom, 0.15, 0.45);

    // Pointer speed -> phase rotation speed (rev/s) and (via render) trail.
    const speedFactor = clamp(this.pointerSpeed / 40, 0, 1);
    const basePhaseSpeed = this.reduced ? 0.01 : 0.05;
    const phaseSpeed = basePhaseSpeed + speedFactor * 0.6;

    // Click spring (damped) — perturbed params return to the drifting target.
    const stiffness = 8;
    const damping = 2.2;
    this.impulseVel += (-this.impulse * stiffness - this.impulseVel * damping) * dt;
    this.impulse += this.impulseVel * dt;

    const target = {
      m: clamp(tm + this.impulse * 0.6, 1.5, 10),
      n1: clamp(tn1 + this.impulse * 1.2, 0.5, 9),
      n2: clamp(tn2, 0.5, 9),
      n3: clamp(tn3, 2, 6),
    };

    // Frame-rate-independent smoothing toward the targets.
    const ease = 1 - Math.exp(-dt * 3);
    this.p.m += (target.m - this.p.m) * ease;
    this.p.n1 += (target.n1 - this.p.n1) * ease;
    this.p.n2 += (target.n2 - this.p.n2) * ease;
    this.p.n3 += (target.n3 - this.p.n3) * ease;
    this.scale += (tScale - this.scale) * ease;

    this.phase += phaseSpeed * dt * TAU;
    this.hue = (this.hue + dt * (18 + speedFactor * 60)) % 360;
  }

  private render(): void {
    const w = this.cssW;
    const h = this.cssH;
    if (w <= 0 || h <= 0) return;
    const ctx = this.ctx;
    const minDim = Math.min(w, h);

    // Trail: paint a translucent bg over the previous frame (skip when reduced).
    if (this.reduced) {
      ctx.clearRect(0, 0, w, h);
    } else {
      const speedFactor = clamp(this.pointerSpeed / 40, 0, 1);
      const alpha = 0.14 - speedFactor * 0.09; // faster -> longer trail
      ctx.fillStyle = `rgba(${BG_R}, ${BG_G}, ${BG_B}, ${alpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Centre gently follows the pointer.
    const off = minDim * 0.12;
    const cx = w / 2 + (this.pointerU - 0.5) * off;
    const cy = h / 2 + (this.pointerV - 0.5) * off;
    const R = this.scale * minDim;
    const { m, n1, n2, n3 } = this.p;

    const hue = this.hue.toFixed(0);
    const stroke = `hsl(${hue} 85% 62%)`;
    const glow = `hsl(${hue} 90% 60%)`;

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= STEPS; i++) {
      const th = (i / STEPS) * TAU;
      const r = superFormulaR(th, m, n1, n2, n3);
      const a = th + this.phase;
      const x = cx + R * r * Math.cos(a);
      const y = cy + R * r * Math.sin(a);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    // Outer soft glow pass.
    ctx.shadowBlur = 22;
    ctx.shadowColor = glow;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Bright thin core over the glow (same path).
    ctx.shadowBlur = 6;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }
}
