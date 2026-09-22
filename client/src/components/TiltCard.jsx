import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function TiltCard({ children, max = 8, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (reduce || matchMedia("(pointer: coarse)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * max * 2);
    rx.set(-y * max * 2);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <div ref={ref} style={{ perspective: 900 }} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      <motion.div style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d", height: "100%" }}>
        {children}
      </motion.div>
    </div>
  );
}