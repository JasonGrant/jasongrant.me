"use client";

import { useReducedMotion, useReveal } from "@/lib/motion";
import { useEffect, useRef } from "react";
import styles from "./BackgroundFX.module.css";

export function BackgroundFX() {
  const haloRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Mount the document-wide reveal observer here so it's attached exactly once.
  useReveal();

  useEffect(() => {
    if (reducedMotion) return;
    const halo = haloRef.current;
    if (!halo) return;

    // The halo follows a mouse. Without one it stays where the stylesheet puts it.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let raf = 0;

    // Runs only while the halo is catching up, so a still page does no work.
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      halo.style.setProperty("--mx", `${x}px`);
      halo.style.setProperty("--my", `${y}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <div className={styles.bgFx} aria-hidden="true">
      {!reducedMotion && <div ref={haloRef} className={styles.halo} />}
      <div className={styles.grain} />
    </div>
  );
}
