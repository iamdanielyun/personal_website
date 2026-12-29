import { motion, useReducedMotion } from "framer-motion";

/*
 * One shared page transition, so every route animates identically.
 * The original scale(0.7) -> scale(1) over one second was heavy on phones;
 * this is a short fade and rise, and it is skipped entirely for anyone who
 * has asked their system to reduce motion.
 */
function PageTransition({ children, className }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;
