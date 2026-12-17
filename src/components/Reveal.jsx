import { motion as Motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, className, delay = 0, immediate = false }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  const show = { opacity: 1, y: 0 };
  return (
    <Motion.div className={className} initial={{ opacity: 1, y: 12 }}
      animate={immediate ? show : undefined} whileInView={immediate ? undefined : show}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.43, delay, ease: 'easeOut' }}>
      {children}
    </Motion.div>
  );
}
