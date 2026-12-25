"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useVelocity,
  useTransform,
} from "framer-motion";

export default function GoldCompassRail() {
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const velocity = useVelocity(scrollY);

  const thumbY = useTransform(progress, [0, 1], [0, 116]);
  const thumbScaleY = useTransform(velocity, [-2500, 0, 2500], [2.1, 1, 2.1]);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY <= 4) {
        setActive(false);
        return;
      }
      setActive(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setActive(false), 260);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: active ? 1 : 0, x: active ? 0 : 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        position: "fixed",
        right: 14,
        top: "50%",
        transform: "translateY(-50%)",
        height: 140,
        width: 2,
        borderRadius: 999,
        background: "rgba(218, 192, 127, 0.16)",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          left: -2,
          top: 0,
          width: 6,
          height: 24,
          borderRadius: 999,
          background: "#f4dc9c",
          boxShadow: "0 0 12px rgba(240, 212, 140, 0.85)",
          y: thumbY,
          scaleY: thumbScaleY,
        }}
      />
    </motion.div>
  );
}