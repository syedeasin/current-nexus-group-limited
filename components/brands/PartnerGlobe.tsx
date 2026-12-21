"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import { LAND_BITS, LAND_FIRST_LATITUDE, LAND_STEP } from "@/components/brands/globe-land";
import { usePrefersReducedMotion } from "@/lib/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

export interface GlobeCountry {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

interface PartnerGlobeProps {
  countries: GlobeCountry[];
  /** Accessible name, e.g. "Countries served by CNX". */
  label: string;
  pauseLabel: string;
  playLabel: string;
}

const RAD = Math.PI / 180;
/** Slow turn: one rotation a minute. */
const DEGREES_PER_SECOND = 6;
/** The Americas face the viewer first, as in the Figma frame. */
const START = { longitude: -70, latitude: 12 };
const MAX_TILT = 50;
/** A country names itself while it is this close to the centre during auto-rotation (cosine of the angle). */
const FACING = Math.cos(24 * RAD);
/** Below this a marker is on the edge or the far side. */
const VISIBLE = 0.12;
const GLOBE_SCALE = 0.49;
/** Dots are drawn in a few shades: strong in the middle, faint at the edge. */
const SHADES = 6;

/** Land dots as unit vectors [x, y, z, …]. */
function landDots(): Float32Array {
  const bytes = Uint8Array.from(atob(LAND_BITS), (char) => char.charCodeAt(0));
  const points: number[] = [];
  let bit = 0;
  for (let latitude = LAND_FIRST_LATITUDE; latitude < 90; latitude += LAND_STEP) {
    const count = Math.max(1, Math.round((360 * Math.cos(latitude * RAD)) / LAND_STEP));
    for (let i = 0; i < count; i++, bit++) {
      if (bytes[bit >> 3] & (1 << (bit & 7))) points.push(...unitVector(latitude, -180 + ((i + 0.5) * 360) / count));
    }
  }
  return new Float32Array(points);
}

function unitVector(latitude: number, longitude: number): [number, number, number] {
  const phi = latitude * RAD;
  const lambda = longitude * RAD;
  return [Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)];
}

/** Shortest way round from one longitude to another, in degrees. */
function turn(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

/**
 * Dotted globe (Figma annotation, part 05): turns slowly on its own, can be
 * dragged, and marks the countries CNX has served in gold. Hovering, tapping
 * or tabbing to a marker shows its name; while the globe turns, the country
 * facing the viewer shows its own. No auto-rotation with reduced motion, no
 * work while off screen, and no React render per frame.
 */
export default function PartnerGlobe({ countries, label, pauseLabel, playLabel }: PartnerGlobeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const popupRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  /** Everything the frame loop reads; written by the event handlers. */
  const view = useRef({
    longitude: START.longitude,
    latitude: START.latitude,
    velocity: 0,
    chosen: -1,
    target: null as { longitude: number; latitude: number } | null,
    drag: null as { id: number; x: number; y: number; time: number } | null,
    wake: () => {},
  });

  useEffect(() => {
    pausedRef.current = paused || reducedMotion;
    view.current.wake();
  }, [paused, reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context) return;

    const state = view.current;
    const dots = landDots();
    const markers = countries.map((country) => unitVector(country.latitude, country.longitude));
    const dotColor = getComputedStyle(root).color;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let onScreen = false;

    function draw() {
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * GLOBE_SCALE;
      const sinL = Math.sin(state.longitude * RAD);
      const cosL = Math.cos(state.longitude * RAD);
      const sinP = Math.sin(state.latitude * RAD);
      const cosP = Math.cos(state.latitude * RAD);
      /** Depth towards the viewer, then screen position. */
      const project = (x: number, y: number, z: number): [number, number, number] => {
        const rx = x * cosL - z * sinL;
        const rz = x * sinL + z * cosL;
        return [y * sinP + rz * cosP, cx + rx * radius, cy - (y * cosP - rz * sinP) * radius];
      };

      const shades = Array.from({ length: SHADES }, () => new Path2D());
      const size = Math.max(0.8, radius / 215);
      for (let i = 0; i < dots.length; i += 3) {
        const [depth, x, y] = project(dots[i], dots[i + 1], dots[i + 2]);
        if (depth <= 0.02) continue;
        const shade = shades[Math.min(SHADES - 1, Math.floor(depth * SHADES))];
        shade.moveTo(x + size, y);
        shade.arc(x, y, size, 0, Math.PI * 2);
      }
      context!.clearRect(0, 0, width, height);
      context!.fillStyle = dotColor;
      shades.forEach((shade, index) => {
        context!.globalAlpha = 0.14 + (0.72 * index) / (SHADES - 1);
        context!.fill(shade);
      });

      // The chosen marker keeps its name; otherwise the one facing the viewer shows its own.
      let named = -1;
      let nearest = FACING;
      const depths = markers.map((marker, index) => {
        const [depth, x, y] = project(...marker);
        const node = markerRefs.current[index];
        const popup = popupRefs.current[index];
        if (node) {
          node.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
          node.style.opacity = String(Math.min(1, Math.max(0, (depth - VISIBLE) / 0.15)));
          node.style.pointerEvents = depth > VISIBLE ? "auto" : "none";
        }
        // Names open towards the middle, so they never leave the picture.
        if (popup) popup.style.transform = `translate(${x}px, ${y}px) translate(${x > width * 0.62 ? "calc(-100% - 14px)" : "14px"}, -50%)`;
        if (depth > nearest) {
          nearest = depth;
          named = index;
        }
        return depth;
      });
      if (state.chosen >= 0) named = depths[state.chosen] > VISIBLE ? state.chosen : -1;
      popupRefs.current.forEach((popup, index) => popup?.toggleAttribute("data-open", index === named));
    }

    function tick(now: number) {
      const seconds = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      let moving = false;
      if (state.target) {
        const step = Math.min(1, seconds * 5);
        const dx = turn(state.longitude, state.target.longitude);
        const dy = state.target.latitude - state.latitude;
        state.longitude += dx * step;
        state.latitude += dy * step;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) state.target = null;
        moving = true;
      } else if (!state.drag) {
        if (Math.abs(state.velocity) > 1) {
          state.longitude -= state.velocity * seconds;
          state.velocity *= Math.exp(-3 * seconds);
          moving = true;
        } else if (!pausedRef.current && state.chosen < 0) {
          state.longitude -= DEGREES_PER_SECOND * seconds;
          moving = true;
        }
      }
      draw();
      frame = moving && onScreen ? requestAnimationFrame(tick) : 0;
    }

    /** Runs the loop until nothing moves any more. */
    state.wake = () => {
      if (frame || !onScreen) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      width = root.clientWidth;
      height = root.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      state.wake();
    });
    resize.observe(root);
    visibility.observe(root);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      state.wake = () => {};
    };
  }, [countries]);

  function choose(index: number) {
    view.current.chosen = index;
    view.current.velocity = 0;
    view.current.wake();
  }

  /** Keyboard focus can land on a country behind the globe, so bring it round. */
  function focusCountry(index: number) {
    if (markerRefs.current[index]?.matches(":focus-visible")) {
      view.current.target = { longitude: countries[index].longitude, latitude: Math.max(-MAX_TILT, Math.min(MAX_TILT, countries[index].latitude)) };
    }
    choose(index);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const state = view.current;
    state.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    state.velocity = 0;
    state.target = null;
    state.chosen = -1;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = view.current;
    if (!state.drag || state.drag.id !== event.pointerId) return;
    const degreesPerPixel = 90 / (event.currentTarget.clientHeight * GLOBE_SCALE);
    const dx = (event.clientX - state.drag.x) * degreesPerPixel;
    const dy = (event.clientY - state.drag.y) * degreesPerPixel;
    const seconds = Math.max((event.timeStamp - state.drag.time) / 1000, 0.008);
    state.longitude -= dx;
    state.latitude = Math.max(-MAX_TILT, Math.min(MAX_TILT, state.latitude + dy));
    state.velocity = Math.max(-240, Math.min(240, dx / seconds));
    state.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    state.wake();
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const state = view.current;
    if (!state.drag || state.drag.id !== event.pointerId) return;
    // A pause before letting go means "stop here", not a throw.
    if (reducedMotion || event.timeStamp - state.drag.time > 80) state.velocity = 0;
    state.drag = null;
    state.wake();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") choose(-1);
  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
      className="absolute inset-0 cursor-grab touch-pan-y overflow-hidden text-neutral-3 select-none active:cursor-grabbing"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      {countries.map((country, index) => (
        <button
          key={country.id}
          ref={(node) => {
            markerRefs.current[index] = node;
          }}
          type="button"
          aria-label={country.name}
          onPointerEnter={(event) => event.pointerType === "mouse" && choose(index)}
          onPointerLeave={(event) => event.pointerType === "mouse" && choose(-1)}
          onClick={() => choose(index)}
          onFocus={() => focusCountry(index)}
          onBlur={() => choose(-1)}
          className="group/marker absolute top-0 left-0 flex size-24 cursor-pointer items-center justify-center rounded-full opacity-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        >
          <span className="size-10 rounded-full bg-secondary transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover/marker:scale-140 motion-reduce:transition-none md:size-14" />
        </button>
      ))}
      {countries.map((country, index) => (
        <span
          key={country.id}
          ref={(node) => {
            popupRefs.current[index] = node;
          }}
          aria-hidden="true"
          className="pointer-events-none invisible absolute top-0 left-0 z-1 flex items-center gap-8 rounded-8 border border-neutral-9 bg-white px-12 py-8 text-[14px] leading-[20px] font-semibold tracking-[-0.5px] whitespace-nowrap text-neutral-1 opacity-0 shadow-[0_8px_24px_rgba(10,13,27,0.10)] transition-[opacity,visibility] duration-[var(--dur-base)] ease-[var(--ease-out)] data-open:visible data-open:opacity-100 motion-reduce:transition-none"
        >
          <span className="size-8 rounded-full bg-secondary" />
          {country.name}
        </span>
      ))}
      {reducedMotion ? null : (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? playLabel : pauseLabel}
          className={cn(
            "absolute right-0 bottom-0 flex size-44 cursor-pointer items-center justify-center rounded-full text-neutral-5 transition-colors duration-[var(--dur-fast)]",
            "hover:bg-surface-2 hover:text-neutral-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary"
          )}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
