'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useStageProgress } from './ScrollStage';

type Pair = [number, number];

interface StageParallaxProps {
  children: React.ReactNode;
  x?: Pair;
  y?: Pair;
  scale?: Pair;
  className?: string;
}

// Nilai di antara dua titik, p = 0 sampai 1
const lerp = ([from, to]: Pair, p: number) => from + (to - from) * p;

function Inner({
  children,
  x = [0, 0],
  y = [0, 0],
  scale = [1, 1],
  className,
  progress,
}: StageParallaxProps & { progress: MotionValue<number> }) {
  const xValue = useTransform(progress, (p) => lerp(x, p));
  const yValue = useTransform(progress, (p) => lerp(y, p));
  const scaleValue = useTransform(progress, (p) => lerp(scale, p));

  return (
    <motion.div
      className={className}
      style={{ x: xValue, y: yValue, scale: scaleValue }}
    >
      {children}
    </motion.div>
  );
}

export default function StageParallax(props: StageParallaxProps) {
  const progress = useStageProgress();

  // Di luar ScrollStage: tampilkan saja tanpa gerakan
  if (!progress) {
    return <div className={props.className}>{props.children}</div>;
  }

  return <Inner {...props} progress={progress} />;
}
