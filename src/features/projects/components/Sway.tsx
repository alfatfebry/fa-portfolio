'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface SwayProps {
  children: React.ReactNode;
  angle?: number;
  duration: number;
  delay: number;
}

export default function Sway({
  children,
  angle = 1.5,
  duration = 5,
  delay = 0,
}: SwayProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      style={{ transformOrigin: '50% 100%' }}
      animate={reduceMotion ? undefined : { rotate: [-angle, angle, -angle] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
}
