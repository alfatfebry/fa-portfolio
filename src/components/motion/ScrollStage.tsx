'use client';

import { createContext, useContext, useRef } from 'react';
import { useScroll, type MotionValue } from 'framer-motion';

const StageContext = createContext<MotionValue<number> | null>(null);

export const useStageProgress = () => useContext(StageContext);

interface ScrollStageProps {
  children: React.ReactNode;
  height?: string;
  className?: string;
}

export default function ScrollStage({
  children,
  height = '250vh',
  className,
}: ScrollStageProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  return (
    <StageContext.Provider value={scrollYProgress}>
      <div ref={ref} className={className} style={{ height }}>
        <div className='sticky top-0 h-dvh overflow-hidden'>{children}</div>
      </div>
    </StageContext.Provider>
  );
}
