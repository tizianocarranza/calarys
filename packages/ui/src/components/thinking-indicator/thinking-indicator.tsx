"use client";

import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  type Point,
  POINT_COUNT,
  createCrystal,
  createKnot,
  createSpark,
  createText,
  parseHexColor,
} from "./figures";
import styles from "./thinking-indicator.module.css";

export type ThinkingIndicatorStatus =
  | "thinking"
  | "searching"
  | "comparing"
  | "done";

export type ThinkingIndicatorVariant = "full" | "inline";

export type ThinkingIndicatorProps = {
  status?: ThinkingIndicatorStatus;
  label?: string;
  answer?: string;
  variant?: ThinkingIndicatorVariant;
  size?: number;
  color?: string;
  accentColor?: string;
  interactive?: boolean;
  showElapsed?: boolean;
  onStop?: () => void;
  stopLabel?: string;
  slowLabel?: string;
  className?: string;
};

const INLINE_SIZE = 28;
const SHOW_ELAPSED_AFTER = 10;
const OFFER_STOP_AFTER = 30;
const TRAVEL_SECONDS = 2.2;

type Particle = {
  x: number;
  y: number;
  z: number;
  fromX: number;
  fromY: number;
  fromZ: number;
  delay: number;
  swirl: number;
  noise: number;
  phase: number;
};

type Pulse = { position: number; speed: number };

type Pair = { a: number; b: number; born: number; life: number };

type Live = {
  status: ThinkingIndicatorStatus;
  answer: string;
  interactive: boolean;
  tint: [number, number, number];
  accent: [number, number, number];
  statusChangedAt: number;
};

const ease = (u: number) =>
  u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

const rgba = (c: [number, number, number], alpha: number) =>
  `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;

/**
 * An indicator for an AI that is working. A thousand identical points draw
 * a figure that rotates as one: a knot while it thinks and searches, a
 * crystal while it compares, and the first words of the answer when it is
 * done. Light runs through the points while there is real activity and
 * fades when the work stalls.
 */
export function ThinkingIndicator({
  status = "thinking",
  label,
  answer = "",
  variant = "full",
  size = 320,
  color = "#ffd6aa",
  accentColor = "#ffaf55",
  interactive = true,
  showElapsed = true,
  onStop,
  stopLabel = "Stop",
  slowLabel = "Taking longer than usual",
  className,
}: ThinkingIndicatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, inside: false });
  const liveRef = useRef<Live>({
    status,
    answer,
    interactive,
    tint: parseHexColor(color, [255, 214, 170]),
    accent: parseHexColor(accentColor, [255, 175, 85]),
    statusChangedAt: -1,
  });
  const [elapsed, setElapsed] = useState(0);

  const done = status === "done";
  const pixelSize = variant === "inline" ? INLINE_SIZE : size;

  useEffect(() => {
    const live = liveRef.current;

    if (live.statusChangedAt < 0 || live.status !== status) {
      live.statusChangedAt = performance.now() / 1000;
    }

    live.status = status;
    live.answer = answer;
    live.interactive = interactive;
    live.tint = parseHexColor(color, [255, 214, 170]);
    live.accent = parseHexColor(accentColor, [255, 175, 85]);
  }, [status, answer, interactive, color, accentColor]);

  useEffect(() => {
    if (done) return;

    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [done]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    let context: CanvasRenderingContext2D | null = null;

    try {
      context = canvas.getContext("2d");
    } catch {
      context = null;
    }

    if (!context) return;

    const g = context;
    const still =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inline = variant === "inline";
    const fontFamily =
      getComputedStyle(canvas).fontFamily || "system-ui, sans-serif";

    const knot = createKnot();
    const crystal = createCrystal();
    const spark = createSpark();
    let textFor = "";
    let text: Point[] | null = null;

    const particles: Particle[] = knot.map((point, i) => ({
      x: point[0],
      y: point[1],
      z: point[2],
      fromX: point[0],
      fromY: point[1],
      fromZ: point[2],
      delay: (i / POINT_COUNT) * 0.9 + Math.random() * 0.25,
      swirl: Math.random() - 0.5,
      noise: Math.random() * 2 - 1,
      phase: Math.random() * Math.PI * 2,
    }));

    const pulses: Pulse[] = [];
    let pairs: Pair[] = [];
    let figure: Point[] = knot;
    let figureChangedAt = -100;
    let rotation = 0;
    let energy = 0.4;
    let flat = 0;
    let spread = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerStrength = 0;
    let frame = 0;

    const pickFigure = (): Point[] => {
      const live = liveRef.current;

      if (live.status === "comparing") return crystal;

      if (live.status !== "done") return knot;

      if (live.answer !== textFor) {
        textFor = live.answer;
        text = createText(live.answer, fontFamily);
      }

      return text ?? spark;
    };

    const draw = (time: number) => {
      const now = time / 1000;
      const live = liveRef.current;
      const width = pixelSize;
      const height = pixelSize;
      const ratio = window.devicePixelRatio || 1;

      if (canvas.width !== width * ratio) {
        canvas.width = width * ratio;
        canvas.height = height * ratio;
      }

      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, width, height);

      const isDone = live.status === "done";
      const searching = live.status === "searching";
      const comparing = live.status === "comparing";
      const sinceChange = now - live.statusChangedAt;
      const stalled = !isDone && sinceChange > OFFER_STOP_AFTER;
      const awake = isDone ? 0 : 1;

      const next = pickFigure();

      if (next !== figure) {
        figure = next;
        figureChangedAt = now;

        for (const particle of particles) {
          particle.fromX = particle.x;
          particle.fromY = particle.y;
          particle.fromZ = particle.z;
        }
      }

      const targetEnergy = isDone
        ? 0
        : sinceChange < 1.8
          ? 1
          : stalled
            ? 0.12
            : searching
              ? 0.9
              : comparing
                ? 0.35
                : 0.45;

      energy += (targetEnergy - energy) * 0.04;
      flat += ((isDone ? 1 : 0) - flat) * 0.04;
      spread +=
        ((searching ? 0.09 : comparing ? -0.01 : 0.02) * awake - spread) *
        0.03;

      if (!still) rotation += (0.002 + energy * 0.008) * (1 - flat);

      const turn = Math.PI * 2;
      const nearest = Math.round(rotation / turn) * turn;
      const angle = rotation + (nearest - rotation) * flat;
      const tilt = 0.3 * (1 - flat);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const centerX = width / 2;
      const centerY = height / 2;
      const scale = width * 0.42;

      // Pulses of light travel along the figure like signals.
      if (!still && awake && Math.random() < 0.02 + energy * 0.05) {
        pulses.push({
          position: Math.random() * POINT_COUNT,
          speed: (2 + Math.random() * 4) * (Math.random() < 0.5 ? -1 : 1),
        });
      }

      if (pulses.length > 7) pulses.shift();

      const glow = new Float32Array(POINT_COUNT);

      for (const pulse of pulses) {
        pulse.position =
          (pulse.position + pulse.speed + POINT_COUNT) % POINT_COUNT;

        const direction = Math.sign(pulse.speed);

        for (let k = -30; k <= 6; k++) {
          const index =
            (((Math.floor(pulse.position) + k * direction) % POINT_COUNT) +
              POINT_COUNT) %
            POINT_COUNT;

          glow[index] +=
            (k > 0 ? Math.exp((-k * k) / 4) : Math.exp((-k * k) / 160)) *
            awake *
            (1 - flat);
        }
      }

      // Two distant points light up together, like ideas connecting.
      const pairRate = (searching ? 0.35 : comparing ? 0.07 : 0.12) * awake;

      if (!still && Math.random() < pairRate) {
        const a = Math.floor(Math.random() * POINT_COUNT);
        const b = comparing
          ? (a + 40 + Math.floor(Math.random() * 120)) % POINT_COUNT
          : Math.floor(Math.random() * POINT_COUNT);

        pairs.push({ a, b, born: now, life: 0.5 + Math.random() * 0.5 });
      }

      pairs = pairs.filter((pair) => now - pair.born < pair.life);

      for (const pair of pairs) {
        const strength = Math.sin(((now - pair.born) / pair.life) * Math.PI);

        glow[pair.a] = Math.max(glow[pair.a], strength);
        glow[pair.b] = Math.max(glow[pair.b], strength);
      }

      const pointer = pointerRef.current;
      const reach = width * 0.18;

      pointerX += (pointer.x - pointerX) * 0.12;
      pointerY += (pointer.y - pointerY) * 0.12;
      pointerStrength +=
        ((pointer.inside && live.interactive ? 1 : 0) - pointerStrength) *
        0.06;

      // Light points add up like light on dark surfaces; dark points on
      // light surfaces are painted normally.
      const [r, gr, b] = live.tint;
      const luminance = (0.2126 * r + 0.7152 * gr + 0.0722 * b) / 255;

      g.globalCompositeOperation = luminance > 0.5 ? "lighter" : "source-over";

      const step = inline ? 3 : 1;

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        const target = figure[i];
        const progress = still
          ? 1
          : Math.min(
              1,
              Math.max(
                0,
                (now - figureChangedAt - particle.delay) / TRAVEL_SECONDS,
              ),
            );
        const u = ease(progress);
        const v = 1 - u;
        const midX = (particle.fromX + target[0]) / 2;
        const midY = (particle.fromY + target[1]) / 2;
        const midZ = (particle.fromZ + target[2]) / 2;
        const controlX = midX * 1.5 - midZ * particle.swirl;
        const controlY = midY * 1.3;
        const controlZ = midZ * 1.5 + midX * particle.swirl;

        particle.x =
          v * v * particle.fromX + 2 * v * u * controlX + u * u * target[0];
        particle.y =
          v * v * particle.fromY + 2 * v * u * controlY + u * u * target[1];
        particle.z =
          v * v * particle.fromZ + 2 * v * u * controlZ + u * u * target[2];

        if (i % step !== 0) continue;

        const k = 1 + particle.noise * spread;
        const px = particle.x * k;
        const py = particle.y * k;
        const pz = particle.z * k;
        const x = px * cosA + pz * sinA;
        const z1 = -px * sinA + pz * cosA;
        const y = py * cosT - z1 * sinT;
        const z = py * sinT + z1 * cosT;
        const perspective = 1 / (2.2 - z * 0.7);
        const depth = Math.min(1, Math.max(0, (z + 1.1) / 2.2));

        let screenX = centerX + x * scale * perspective * 2;
        let screenY = centerY + y * scale * perspective * 2;
        let near = 0;

        if (pointerStrength > 0.01) {
          const dx = screenX - pointerX;
          const dy = screenY - pointerY;
          const distance = Math.hypot(dx, dy) || 1;

          near =
            Math.exp(-(distance * distance) / (2 * reach * reach)) *
            pointerStrength;

          const push =
            near * reach * 0.23 +
            Math.sin(distance * (6 / reach) - now * 7) * near * reach * 0.07;

          screenX += (dx / distance) * push;
          screenY += (dy / distance) * push;
        }

        const flicker =
          Math.max(
            0,
            Math.sin(particle.phase * 5 + now * (0.6 + energy * 2.4)) -
              (0.99 - energy * 0.04),
          ) *
          30 *
          awake;
        const hot = Math.min(1, flicker + near * 0.35 + glow[i] * 0.9);
        const alpha = Math.min(
          1,
          0.12 + depth * depth * 0.85 + hot * 0.5 + flat * 0.55,
        );

        g.fillStyle = rgba(hot > 0.25 ? live.accent : live.tint, alpha);

        if (inline) {
          g.fillRect(screenX - 0.5, screenY - 0.5, 1, 1);
        } else {
          g.beginPath();
          g.arc(
            screenX,
            screenY,
            Math.max(0.5, 0.0067 * scale * perspective * 2),
            0,
            Math.PI * 2,
          );
          g.fill();
        }
      }

      g.globalCompositeOperation = "source-over";

      frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);

    return () => window.cancelAnimationFrame(frame);
  }, [variant, pixelSize]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const pointer = pointerRef.current;

    pointer.x = ((event.clientX - rect.left) / (rect.width || 1)) * pixelSize;
    pointer.y = ((event.clientY - rect.top) / (rect.height || 1)) * pixelSize;
    pointer.inside = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.inside = false;
  };

  const showTime = showElapsed && !done && elapsed >= SHOW_ELAPSED_AFTER;
  const slow = !done && elapsed >= OFFER_STOP_AFTER;

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-status={status}
      data-interactive={interactive}
      aria-busy={!done}
      style={
        {
          "--thinking-size": `${pixelSize}px`,
          "--thinking-color": color,
          "--thinking-accent": accentColor,
        } as CSSProperties
      }
      onPointerMove={variant === "full" ? handlePointerMove : undefined}
      onPointerLeave={variant === "full" ? handlePointerLeave : undefined}
    >
      <canvas
        ref={canvasRef}
        className={styles.figure}
        data-calarys-material="emission"
        aria-hidden="true"
      />

      <div className={styles.status} role="status">
        {label ? <span className={styles.label}>{label}</span> : null}

        {showTime ? (
          <span className={styles.elapsed}>{elapsed} s</span>
        ) : null}

        {slow && variant === "full" ? (
          <span className={styles.slow}>{slowLabel}</span>
        ) : null}

        {slow && onStop ? (
          <button type="button" className={styles.stop} onClick={onStop}>
            {stopLabel}
          </button>
        ) : null}
      </div>
    </div>
  );
}
