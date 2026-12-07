"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { brandsData } from "@/lib/data";
import { HERO_CARDS } from "@/lib/intro";
import { goTo } from "./section-heading";

const BASE_SPEED = 0.045; // degrees per frame of automatic rotation
const DEG = Math.PI / 180;
const CURVE_DURATION = 2400; // ms the flat strip takes to bend into a cylinder

// The ring looks right with ~20 cards; shorter lists are repeated to fill it.
const MIN_CARDS = 20;
const ringItems = Array.from(
  { length: Math.ceil(MIN_CARDS / brandsData.length) },
  () => brandsData,
).flat();

const easeInOutExpo = (t: number) =>
  t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 ** (20 * t - 10) / 2 : (2 - 2 ** (-20 * t + 10)) / 2;

// The hero's curved 3D carousel. The camera sits inside the cylinder, so side
// cards look larger and bend toward the viewer. It starts as a flat strip and
// curls up once the preloader is gone. Drag, scroll or click a card to jump to it.
export default function BrandRing() {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = ringItems.length;
    const cards = cardRefs.current.map((el, i) => ({ el: el!, base: (360 / count) * i }));

    let radius = 0;
    let shift = 0;
    const layout = () => {
      const perspective = parseFloat(getComputedStyle(stage).perspective) || 1000;
      radius = Math.min(1000, Math.max(420, window.innerWidth * 0.56));
      const frontScale = 0.78; // apparent size of the front card
      shift = radius - (perspective - perspective / frontScale);
      const cardW = ((2 * Math.PI * radius) / count) * 0.82;
      const cardH = cardW * 1.02;
      ring.style.setProperty("--card-w", `${cardW}px`);
      for (const { el } of cards) {
        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
        el.style.marginLeft = `${-cardW / 2}px`;
        el.style.marginTop = `${-cardH / 2}px`;
      }
    };
    layout();
    window.addEventListener("resize", layout);

    const state = { rot: 0, vel: 0, curve: reduceMotion ? 1 : 0, tiltX: 0, tiltY: 0 };
    const target = { tiltX: 0, tiltY: 0 };
    const start = performance.now() + (reduceMotion ? 0 : HERO_CARDS * 1000);

    // Cards fade in from the outside toward the center.
    const fadeTimer = window.setTimeout(
      () => {
        [...cards]
          .sort(
            (a, b) =>
              Math.abs(((b.base + 540) % 360) - 180) - Math.abs(((a.base + 540) % 360) - 180),
          )
          .forEach(({ el }, i) => {
            el.style.transitionDelay = `${i * 40}ms`;
            el.style.opacity = "1";
          });
      },
      reduceMotion ? 0 : HERO_CARDS * 1000 - 200,
    );

    let frame = 0;
    let kicked = false;
    const render = (now: number) => {
      if (!reduceMotion && now > start) {
        state.curve = easeInOutExpo(Math.min(1, (now - start) / CURVE_DURATION));
        if (!kicked) {
          state.vel = 1.4;
          kicked = true;
        }
      }
      state.rot += (reduceMotion ? BASE_SPEED * 0.3 : BASE_SPEED) + state.vel;
      state.vel *= 0.94;
      state.tiltX += (target.tiltX - state.tiltX) * 0.05;
      state.tiltY += (target.tiltY - state.tiltY) * 0.05;

      const k = state.curve;
      for (const { el, base } of cards) {
        const a = ((((base + state.rot) % 360) + 540) % 360) - 180; // -180..180
        if (Math.abs(a) > 100) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        const cx = radius * Math.sin(a * DEG);
        const cz = shift - radius * Math.cos(a * DEG);
        const fx = a * DEG * radius;
        const fz = shift - radius - 140;
        const x = fx + (cx - fx) * k;
        const z = fz + (cz - fz) * k;
        el.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${-a * k}deg)`;
      }
      ring.style.transform = `rotateX(${state.tiltX}deg) rotateY(${state.tiltY}deg)`;
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    // Drag to spin; a click without movement jumps to the card's section.
    let dragging = false;
    let lastX = 0;
    let downX = 0;
    let downY = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = downX = e.clientX;
      downY = e.clientY;
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      state.vel = (e.clientX - lastX) * 0.08;
      lastX = e.clientX;
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      stage.classList.remove("is-dragging");
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const card = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest<HTMLElement>(
        "[data-to]",
      );
      if (card?.dataset.to) goTo(card.dataset.to);
    };
    const onCancel = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onCancel);

    // Scrolling also nudges the ring, and the mouse tilts it slightly.
    let lastScroll = window.scrollY;
    const onScroll = () => {
      state.vel += (window.scrollY - lastScroll) * 0.01;
      lastScroll = window.scrollY;
    };
    const onPointer = (e: PointerEvent) => {
      if (reduceMotion) return;
      target.tiltX = (e.clientY / window.innerHeight - 0.5) * -3;
      target.tiltY = (e.clientX / window.innerWidth - 0.5) * 4;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  return (
    <div className="stage" ref={stageRef}>
      <div className="ring" ref={ringRef}>
        {ringItems.map((brand, i) => (
          <div
            key={`${brand.id}-${i}`}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="ring-card"
            data-to={brand.to}
            style={{ opacity: 0 }}
          >
            <span
              className="ring-card-plate plate"
              style={{ background: brand.plate, color: brand.ink ?? "#14100c" }}
            >
              <span className="ring-card-num" style={{ color: brand.image ? "#14100c" : undefined }}>
                {String((i % brandsData.length) + 1).padStart(2, "0")}
              </span>
              {brand.image ? (
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  sizes="220px"
                  // Lazy loading never fires inside the 3D-transformed ring.
                  loading="eager"
                  draggable={false}
                  className={`pointer-events-none ${brand.fit === "contain" ? "object-contain p-[12%]" : "object-cover"}`}
                />
              ) : (
                <span className="ring-card-mark">{brand.name}</span>
              )}
            </span>
            <span className="ring-card-meta">
              <span className="ring-card-role">{brand.role}</span>
              <span className="ring-card-tag">({brand.tag})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
