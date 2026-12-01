import React, { useRef, useEffect } from "react";
import {
  m,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";
import {
  Code2,
  Layers,
  Cpu,
  Database,
  Sparkles,
  Zap,
  Globe,
  Terminal,
  Box,
  Gauge,
} from "lucide-react";

const SKILLS = [
  { label: "React 19", icon: Code2 },
  { label: "Next.js 15", icon: Layers },
  { label: "TypeScript", icon: Terminal },
  { label: "WebGL Shaders", icon: Cpu },
  { label: "PostgreSQL", icon: Database },
  { label: "Supabase", icon: Zap },
  { label: "Tailwind v4", icon: Sparkles },
  { label: "Framer Motion", icon: Gauge },
  { label: "Three.js", icon: Box },
  { label: "Edge & SEO", icon: Globe },
];

/**
 * Award-style kinetic velocity skill strip:
 * - Seamless subpixel loop driven by requestAnimationFrame (works regardless of OS MinAnimate setting)
 * - Accelerates and flips direction dynamically with page scroll velocity
 * - Softly slows down on hover + edge-faded mask so chips never clip harshly
 */
export default function VelocityTicker() {
  const trackARef = useRef(null);
  const trackWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const directionRef = useRef(-1);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [-2500, 0, 2500], [-4.5, 0, 4.5], {
    clamp: true,
  });

  useEffect(() => {
    const el = trackARef.current;
    if (!el) return;

    const measure = () => {
      trackWidthRef.current = el.offsetWidth || 0;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const width = trackWidthRef.current;
    if (!width) return;

    const dt = Math.min(delta, 50) / 1000;
    const baseSpeed = isHoveredRef.current ? 18 : 68;
    const vBoost = velocityFactor.get();

    if (vBoost < -0.15) {
      directionRef.current = 1;
    } else if (vBoost > 0.15) {
      directionRef.current = -1;
    }

    let nextX = baseX.get() + directionRef.current * baseSpeed * dt;
    nextX -= vBoost * 42 * dt;

    // Wrap cleanly within (-width, 0] for zero-seam infinite motion in either direction
    const wrapped = -((((-nextX) % width) + width) % width);
    baseX.set(wrapped);
  });

  const renderTrack = (ref = null, ariaHidden = false) => (
    <div
      ref={ref}
      aria-hidden={ariaHidden}
      className="flex items-center gap-3 pr-3 shrink-0"
    >
      {SKILLS.map((skill) => {
        const Icon = skill.icon;
        return (
          <div
            key={skill.label}
            className="group/chip inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill hover:border-accent/45 hover:bg-white/[0.09] transition-colors shrink-0 select-none"
          >
            <Icon className="w-3.5 h-3.5 text-accent/85 group-hover/chip:text-accent transition-colors shrink-0" />
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-300 group-hover/chip:text-white whitespace-nowrap transition-colors">
              {skill.label}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative w-full py-2.5 rounded-2xl glass-panel overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-label="Core Technical Stack"
    >
      <m.div
        style={{ x: baseX }}
        className="flex w-max will-change-transform"
      >
        {renderTrack(trackARef, false)}
        {renderTrack(null, true)}
        {renderTrack(null, true)}
      </m.div>
    </div>
  );
}
