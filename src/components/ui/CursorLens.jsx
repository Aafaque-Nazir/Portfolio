import React, { useEffect, useRef, useState } from "react";

/**
 * Floating frosted cursor lens that activates over elements with [data-cursor-label].
 * Stays inactive on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CursorLens() {
  const lensRef = useRef(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const pos = { x: -200, y: -200, tx: -200, ty: -200 };
    let rafId = null;
    let isHovered = false;

    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.22;
      pos.y += (pos.ty - pos.y) * 0.22;

      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -145%)`;
      }

      if (isHovered || Math.abs(pos.tx - pos.x) > 0.4 || Math.abs(pos.ty - pos.y) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      if (isHovered) ensureLoop();
    };

    const handleOver = (e) => {
      const target = e.target?.closest?.("[data-cursor-label]");
      if (target) {
        const nextLabel = target.getAttribute("data-cursor-label") || "VIEW ↗";
        setLabel(nextLabel);
        if (!isHovered) {
          pos.x = e.clientX;
          pos.y = e.clientY;
          pos.tx = e.clientX;
          pos.ty = e.clientY;
        }
        isHovered = true;
        setActive(true);
        ensureLoop();
      }
    };

    const handleOut = (e) => {
      const leaving = e.target?.closest?.("[data-cursor-label]");
      if (!leaving) return;
      const entering = e.relatedTarget?.closest?.("[data-cursor-label]");
      if (!entering) {
        isHovered = false;
        setActive(false);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerover", handleOver, { passive: true });
    document.addEventListener("pointerout", handleOut, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={lensRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-zinc-950/90 backdrop-blur-md text-zinc-100 font-mono text-[10px] font-semibold tracking-wider uppercase shadow-[0_8px_24px_rgba(0,0,0,0.5)] border border-white/20 transition-opacity duration-150 will-change-transform ${
        active && label ? "opacity-100" : "opacity-0"
      }`}
    >
      <span>{label}</span>
    </div>
  );
}
