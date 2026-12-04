'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useStageProgress } from './ScrollStage';

type Pair = [number, number];

interface ParallaxProps {
  children: React.ReactNode;
  x?: Pair;
  y?: Pair;
  scale?: Pair;
  rotate?: Pair;
  opacity?: Pair;
  range?: Pair;
  progress?: MotionValue<number>;
  className?: string;
}

export default function Parallax({
  children,
  x = [0, 0],
  y = [0, 0],
  scale = [1, 1],
  rotate = [0, 0],
  opacity = [1, 1],
  range = [0, 1],
  progress,
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const stageProgress = useStageProgress();

  const { scrollYProgress: ownProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const source = progress ?? stageProgress ?? ownProgress;

  const xValue = useTransform(source, range, x);
  const yValue = useTransform(source, range, y);
  const scaleValue = useTransform(source, range, scale);
  const rotateValue = useTransform(source, range, rotate);
  const opacityValue = useTransform(source, range, opacity);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          x: xValue,
          y: yValue,
          scale: scaleValue,
          rotate: rotateValue,
          opacity: opacityValue,
        }}
        className='dodol'
      >
        {children}
      </motion.div>
    </div>
  );
}
