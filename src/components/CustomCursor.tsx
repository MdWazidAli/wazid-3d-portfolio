"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "portrait" | "project" | "magnetic";

const INTERACTIVE_SELECTOR =
  "a, button, [role=\"button\"], input, textarea, select, label, summary";

function resolveMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return "default";
  if (target.closest(INTERACTIVE_SELECTOR)) return "magnetic";
  const tagged = target.closest<HTMLElement>("[data-cursor]");
  const value = tagged?.dataset.cursor;
  if (value === "portrait" || value === "project" || value === "magnetic") {
    return value;
  }
  return "default";
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  // Fast, lag-free core plus a looser trailing ring.
  const dotX = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.18 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.18 });
  const ringX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    const sync = () => {
      const on = fine.matches && !reduce.matches;
      setEnabled(on);
      root.classList.toggle("has-custom-cursor", on);
    };

    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);

    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      setMode(resolveMode(event.target));
    };
    const onOver = (event: PointerEvent) => setMode(resolveMode(event.target));
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isProject = mode === "project";
  const isPortrait = mode === "portrait";
  const isMagnetic = mode === "magnetic";

  const ringSize = isProject ? 6 : isPortrait ? 108 : isMagnetic ? 60 : 38;
  const coreSize = isProject ? 128 : isPortrait ? 82 : isMagnetic ? 30 : 8;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing ring */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <div className="absolute -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="rounded-full border"
            animate={{
              width: ringSize,
              height: isProject ? 38 : ringSize,
              borderRadius: isProject ? 999 : 999,
              opacity: visible ? (isProject ? 0 : 1) : 0,
              borderColor: isPortrait
                ? "rgba(0, 245, 212, 0.85)"
                : isMagnetic
                  ? "rgba(168, 85, 247, 0.8)"
                  : "rgba(0, 245, 212, 0.45)",
              boxShadow: isPortrait
                ? "0 0 34px rgba(0, 245, 212, 0.4), inset 0 0 26px rgba(123, 44, 191, 0.35)"
                : isMagnetic
                  ? "0 0 28px rgba(168, 85, 247, 0.45)"
                  : "0 0 18px rgba(0, 245, 212, 0.25)",
              scale: pressed ? 0.82 : 1,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.6 }}
          />
        </div>
      </motion.div>

      {/* Core: dot → spotlight lens → EXPLORE pill → magnetic glow */}
      <motion.div style={{ x: dotX, y: dotY }} className="absolute left-0 top-0">
        <div className="absolute -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="flex items-center justify-center overflow-hidden rounded-full"
            animate={{
              width: coreSize,
              height: isProject ? 38 : coreSize,
              opacity: visible ? 1 : 0,
              scale: pressed ? 0.9 : 1,
              background: isProject
                ? "linear-gradient(120deg, rgba(0,245,212,0.98), rgba(123,44,191,0.98) 55%, rgba(245,158,11,0.98))"
                : isPortrait
                  ? "radial-gradient(circle at 50% 50%, rgba(0,245,212,0.22), rgba(123,44,191,0.3) 62%, rgba(18,17,16,0.35) 100%)"
                  : isMagnetic
                    ? "linear-gradient(135deg, rgba(0,245,212,0.95), rgba(123,44,191,0.95))"
                    : "radial-gradient(circle at 50% 50%, #00f5d4 0%, rgba(0,245,212,0.5) 55%, rgba(0,245,212,0) 100%)",
              boxShadow: isProject
                ? "0 0 26px rgba(123, 44, 191, 0.5)"
                : isPortrait
                  ? "0 0 30px rgba(0, 245, 212, 0.35)"
                  : isMagnetic
                    ? "0 0 22px rgba(0, 245, 212, 0.55)"
                    : "0 0 14px rgba(0, 245, 212, 0.75)",
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.5 }}
          >
            <AnimatePresence>
              {isPortrait && (
                <motion.div
                  key="lens"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="absolute h-px w-4 bg-[#00F5D4]/80" />
                  <span className="absolute h-4 w-px bg-[#00F5D4]/80" />
                </motion.div>
              )}
              {isProject && (
                <motion.span
                  key="label"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0d0c0b]"
                >
                  EXPLORE ↗
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
