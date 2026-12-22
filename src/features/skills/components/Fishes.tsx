'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

interface FishData {
  id: string;
  top: number;
  size: number;
  duration: number;
  delay: number;
  bob: number;
  direction: 'left' | 'right';
  opacity: number;
  parallax: number;
  color: string;
}

const fishes: FishData[] = [
  {
    id: 'near-1',
    top: 22,
    size: 90,
    duration: 30,
    delay: -8,
    bob: 4,
    direction: 'right',
    opacity: 0.9,
    parallax: 90,
    color: 'text-accent',
  },
  {
    id: 'near-2',
    top: 62,
    size: 80,
    duration: 34,
    delay: -22,
    bob: 5,
    direction: 'left',
    opacity: 0.9,
    parallax: 80,
    color: 'text-yellow-300',
  },
  {
    id: 'mid-1',
    top: 40,
    size: 56,
    duration: 46,
    delay: -30,
    bob: 6,
    direction: 'left',
    opacity: 0.6,
    parallax: 45,
    color: 'text-sky-200',
  },
  {
    id: 'far-1',
    top: 12,
    size: 36,
    duration: 64,
    delay: -14,
    bob: 7,
    direction: 'right',
    opacity: 0.4,
    parallax: 20,
    color: 'text-white',
  },
  {
    id: 'far-2',
    top: 52,
    size: 32,
    duration: 70,
    delay: -50,
    bob: 7,
    direction: 'right',
    opacity: 0.35,
    parallax: 15,
    color: 'text-white',
  },
];

function FishItem({
  fish,
  progress,
}: {
  fish: FishData;
  progress: MotionValue<number>;
}) {
  const y = useTransform(progress, (p) => (p - 0.5) * 2 * fish.parallax);
  const isLeft = fish.direction === 'left';

  return (
    <motion.div
      className='absolute left-0'
      style={{ top: `${fish.top}%`, y, opacity: fish.opacity }}
    >
      <div
        className={isLeft ? 'fish-swim fish-swim-left' : 'fish-swim'}
        style={{
          animationDuration: `${fish.duration}s`,
          animationDelay: `${fish.delay}s`,
        }}
      >
        <div className='fish-bob' style={{ animationDuration: `${fish.bob}s` }}>
          <svg
            viewBox='0 0 64 32'
            className={`h-auto ${fish.color}`}
            style={{
              width: fish.size,
              transform: isLeft ? undefined : 'scaleX(-1)',
            }}
          >
            <ellipse cx='26' cy='16' rx='22' ry='11' fill='currentColor' />
            <polygon points='46,16 62,4 62,28' fill='currentColor' />
            <circle cx='14' cy='13' r='2' fill='#1D1D1B' />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Fishes() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  return (
    <div
      ref={ref}
      className='absolute inset-0'
      style={{ containerType: 'inline-size' }}
    >
      {fishes.map((fish) => (
        <FishItem key={fish.id} fish={fish} progress={scrollYProgress} />
      ))}
    </div>
  );
}
