"use client";

import { useCallback, useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";

// Same stage as the Voltera hero: two tilted vials behind, one upright in
// front. They fly in, drift slowly, and follow the pointer a little.
const vials = [
  { src: "/prod-pngs/tb-trans.png", name: "TB-500", position: "left" },
  { src: "/prod-pngs/tes-trans.png", name: "Tesamorelin", position: "right" },
  { src: "/prod-pngs/sem-trans.png", name: "Semax", position: "front" },
];

// How far the cluster drifts toward the pointer, in px, and how quickly it
// eases there (fraction of the remaining distance covered per frame).
const MAX_SHIFT_X = 20;
const MAX_SHIFT_Y = 14;
const EASE = 0.08;

export default function HeroProducts() {
  const stageRef = useRef<HTMLDivElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  // One requestAnimationFrame loop eases the cluster toward the pointer and
  // writes a single transform per frame. It stops itself once settled, so
  // nothing runs while the pointer is still or away.
  const tick = useCallback(() => {
    const cluster = clusterRef.current;
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * EASE;
    c.y += (t.y - c.y) * EASE;

    const settled = Math.abs(t.x - c.x) < 0.05 && Math.abs(t.y - c.y) < 0.05;
    if (settled) {
      c.x = t.x;
      c.y = t.y;
    }
    if (cluster) {
      cluster.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0)`;
    }
    frame.current = settled ? 0 : requestAnimationFrame(tick);
  }, []);

  const startLoop = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    // The fly-in starts exactly once: after the researcher gate is accepted,
    // the vial images are decoded, and the stage is on screen in a visible
    // tab. `data-play` is never removed again, so the entrance is never
    // paused or restarted half-way (which is what made it stutter).
    let active = true;
    let visible = false;
    let imagesReady = false;

    const gatePassed = () =>
      document.documentElement.hasAttribute("data-researcher-verified");

    const update = () => {
      if (!active || stage.hasAttribute("data-play")) return;
      if (visible && imagesReady && gatePassed() && !document.hidden) {
        stage.setAttribute("data-play", "");
        cleanup();
      }
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const gateObserver = new MutationObserver(update);

    function cleanup() {
      intersection.disconnect();
      gateObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
    }

    intersection.observe(stage);
    gateObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-researcher-verified"],
    });
    document.addEventListener("visibilitychange", update);

    // Wait for the vial images to load (or fail) so they don't pop in
    // mid-flight. Load events always settle, unlike img.decode().
    const pending = Array.from(stage.querySelectorAll("img")).filter(
      (img) => !img.complete,
    );
    let remaining = pending.length;
    const imageSettled = () => {
      remaining -= 1;
      if (remaining <= 0) {
        imagesReady = true;
        update();
      }
    };
    pending.forEach((img) => {
      img.addEventListener("load", imageSettled, { once: true });
      img.addEventListener("error", imageSettled, { once: true });
    });
    if (remaining === 0) imagesReady = true;

    return () => {
      active = false;
      cleanup();
    };
  }, []);

  function enterStage() {
    // Measure once per hover instead of on every pointer move.
    rectRef.current = stageRef.current?.getBoundingClientRect() ?? null;
  }

  function moveStage(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = rectRef.current ?? stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    rectRef.current = rect;
    target.current = {
      x: ((event.clientX - rect.left) / rect.width - 0.5) * MAX_SHIFT_X,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * MAX_SHIFT_Y,
    };
    startLoop();
  }

  function resetStage() {
    rectRef.current = null;
    target.current = { x: 0, y: 0 };
    startLoop();
  }

  return (
    <div
      ref={stageRef}
      className="hero-vial-stage"
      onPointerEnter={enterStage}
      onPointerMove={moveStage}
      onPointerLeave={resetStage}
    >
      <div ref={clusterRef} className="hero-vial-cluster">
        {vials.map(({ src, name, position }) => (
          <div key={position} className={`hero-vial hero-vial--${position}`}>
            <div className="hero-vial-arrival">
              <Image
                src={src}
                alt={`Ascend Biologics ${name} vial`}
                width={340}
                height={689}
                sizes="(min-width: 1280px) 230px, (min-width: 1024px) 20vw, (min-width: 640px) 220px, 34vw"
                className="hero-vial-image"
                priority
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
