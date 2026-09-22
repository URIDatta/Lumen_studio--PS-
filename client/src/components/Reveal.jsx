import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, delay = 0, className = "", ...rest }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}